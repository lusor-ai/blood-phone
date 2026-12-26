#!/usr/bin/env node
"use strict";

const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const pkg = require("../package.json");
const VERSION = process.env.BLOOD_PHONE_VERSION || pkg.version || "0.1.0";
const REPO_BASE =
  process.env.BLOOD_PHONE_BASE_URL ||
  "https://github.com/lusor-ai/blood-phone/releases";

const TARGET_MAP = {
  "darwin-arm64": {
    archive: "blood-phone-darwin-arm64.tar.gz",
    bin: "blood-phone",
  },
  "darwin-x64": {
    archive: "blood-phone-darwin-x64.tar.gz",
    bin: "blood-phone",
  },
  "linux-x64": {
    archive: "blood-phone-linux-x64.tar.gz",
    bin: "blood-phone",
  },
  "linux-arm64": {
    archive: "blood-phone-linux-arm64.tar.gz",
    bin: "blood-phone",
  },
};

function fileExists(p) {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

function resolvePlatformTarget() {
  const key = `${process.platform}-${process.arch}`;
  const target = TARGET_MAP[key];
  if (!target) {
    throw new Error(
      `Unsupported platform ${key}. Supported prebuilt targets: ${Object.keys(TARGET_MAP).join(", ")}.`,
    );
  }
  return { key, ...target };
}

function findLocalBinary(binName) {
  const override = process.env.BLOOD_PHONE_BIN && process.env.BLOOD_PHONE_BIN.trim();
  if (override) {
    if (!fileExists(override)) {
      throw new Error(`BLOOD_PHONE_BIN does not point to an existing file: ${override}`);
    }
    return override;
  }

  const pkgDir = path.resolve(__dirname, "..");
  const candidates = [
    path.join(pkgDir, "bin", binName),
    path.join(pkgDir, binName),
    path.join(pkgDir, "phone-cli-blood"),
  ];

  for (const candidate of candidates) {
    if (fileExists(candidate)) {
      return candidate;
    }
  }
  return null;
}

async function fetchBuffer(url) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) {
    throw new Error(`Download failed (${res.status} ${res.statusText}): ${url}`);
  }
  const ab = await res.arrayBuffer();
  return Buffer.from(ab);
}

function parseExpectedSha256(checksumsText, archiveName) {
  for (const rawLine of checksumsText.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = /^([0-9a-fA-F]{64})\s+\*?(.+)$/.exec(line);
    if (!match) continue;
    const [, hash, file] = match;
    if (file === archiveName || path.basename(file) === archiveName) {
      return hash.toLowerCase();
    }
  }
  throw new Error(`Missing SHA-256 entry for ${archiveName} in SHA256SUMS.txt`);
}

function extractTarGz(archivePath, destDir) {
  const res = spawnSync("tar", ["-xzf", archivePath, "-C", destDir], {
    stdio: "pipe",
    encoding: "utf8",
  });
  if (res.status !== 0) {
    throw new Error(`tar extraction failed: ${res.stderr || res.stdout || res.status}`);
  }
}

function resolveDownloadDir() {
  const cleanBase = REPO_BASE.replace(/\/+$/, "");
  if (VERSION === "latest") {
    return cleanBase.endsWith("/latest/download")
      ? cleanBase
      : `${cleanBase}/latest/download`;
  }
  const tag = VERSION.startsWith("v") ? VERSION : `v${VERSION}`;
  return cleanBase.endsWith("/download")
    ? `${cleanBase}/${tag}`
    : `${cleanBase}/download/${tag}`;
}

async function ensureDownloadedBinary(target) {
  const cacheRoot =
    process.env.BLOOD_PHONE_CACHE_DIR ||
    path.join(os.homedir(), ".blood-phone", "bin", VERSION, target.key);
  const cachedBin = path.join(cacheRoot, target.bin);
  if (fileExists(cachedBin)) {
    return cachedBin;
  }

  const downloadDir = resolveDownloadDir();
  const archiveUrl = `${downloadDir}/${target.archive}`;
  const checksumsUrl = `${downloadDir}/SHA256SUMS.txt`;

  const [archiveBuf, checksumsBuf] = await Promise.all([
    fetchBuffer(archiveUrl),
    fetchBuffer(checksumsUrl),
  ]);

  const expected = parseExpectedSha256(checksumsBuf.toString("utf8"), target.archive);
  const actual = createHash("sha256").update(archiveBuf).digest("hex");
  if (actual !== expected) {
    throw new Error(
      `SHA-256 mismatch for ${target.archive}: expected ${expected}, got ${actual}`,
    );
  }

  fs.mkdirSync(cacheRoot, { recursive: true, mode: 0o700 });
  const tmpDir = fs.mkdtempSync(path.join(cacheRoot, ".extract-"));
  const archivePath = path.join(tmpDir, target.archive);

  try {
    fs.writeFileSync(archivePath, archiveBuf);
    extractTarGz(archivePath, tmpDir);

    const extractedBin = path.join(tmpDir, target.bin);
    if (!fileExists(extractedBin)) {
      throw new Error(`Archive ${target.archive} did not contain ${target.bin}`);
    }
    fs.renameSync(extractedBin, cachedBin);
    fs.chmodSync(cachedBin, 0o755);
    return cachedBin;
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function main() {
  const target = resolvePlatformTarget();
  const binPath = findLocalBinary(target.bin) || (await ensureDownloadedBinary(target));

  const res = spawnSync(binPath, process.argv.slice(2), {
    stdio: "inherit",
    env: process.env,
  });

  if (res.error) {
    console.error(`blood-phone: failed to launch ${binPath}: ${res.error.message}`);
    process.exit(1);
  }
  if (res.signal) {
    process.kill(process.pid, res.signal);
  }
  process.exit(res.status === null ? 1 : res.status);
}

main().catch((err) => {
  console.error(`blood-phone: ${err && err.message ? err.message : String(err)}`);
  process.exit(1);
});
