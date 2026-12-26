#!/bin/sh
set -eu

VERSION="${BLOOD_PHONE_VERSION:-latest}"
INSTALL_DIR="${BLOOD_PHONE_INSTALL_DIR:-$HOME/.local/bin}"
BASE_URL="${BLOOD_PHONE_BASE_URL:-https://github.com/lusor-ai/blood-phone/releases}"

die() {
  printf 'blood-phone installer: %s\n' "$*" >&2
  exit 1
}

detect_target() {
  os=$(uname -s)
  arch=$(uname -m)
  case "$os" in
    Darwin)
      case "$arch" in
        arm64|aarch64) printf 'darwin-arm64' ;;
        x86_64|amd64) printf 'darwin-x64' ;;
        *) die "unsupported macOS architecture: $arch" ;;
      esac
      ;;
    Linux)
      case "$arch" in
        x86_64|amd64) printf 'linux-x64' ;;
        arm64|aarch64) printf 'linux-arm64' ;;
        *) die "unsupported Linux architecture: $arch" ;;
      esac
      ;;
    *)
      die "unsupported operating system: $os (build from source with Blood 0.0.22)"
      ;;
  esac
}

sha256_file() {
  if command -v sha256sum >/dev/null 2>&1; then
    sha256sum "$1" | awk '{print $1}'
  elif command -v shasum >/dev/null 2>&1; then
    shasum -a 256 "$1" | awk '{print $1}'
  else
    die "sha256sum or shasum is required to verify downloads"
  fi
}

download() {
  url=$1
  dest=$2
  if command -v curl >/dev/null 2>&1; then
    curl -fsSL "$url" -o "$dest"
  elif command -v wget >/dev/null 2>&1; then
    wget -qO "$dest" "$url"
  else
    die "curl or wget is required"
  fi
}

TARGET=$(detect_target)
ARCHIVE="blood-phone-${TARGET}.tar.gz"
CLEAN_BASE=$(printf '%s' "$BASE_URL" | sed 's#/*$##')

if [ "$VERSION" = "latest" ]; then
  case "$CLEAN_BASE" in
    */latest/download) DOWNLOAD_DIR="$CLEAN_BASE" ;;
    *) DOWNLOAD_DIR="${CLEAN_BASE}/latest/download" ;;
  esac
else
  case "$VERSION" in
    v*) TAG="$VERSION" ;;
    *) TAG="v$VERSION" ;;
  esac
  case "$CLEAN_BASE" in
    */download) DOWNLOAD_DIR="${CLEAN_BASE}/${TAG}" ;;
    *) DOWNLOAD_DIR="${CLEAN_BASE}/download/${TAG}" ;;
  esac
fi

ARCHIVE_URL="${DOWNLOAD_DIR}/${ARCHIVE}"
CHECKSUMS_URL="${DOWNLOAD_DIR}/SHA256SUMS.txt"

TMPDIR=$(mktemp -d)
trap 'rm -rf "$TMPDIR"' EXIT INT TERM

printf 'Downloading %s...\n' "$ARCHIVE"
download "$ARCHIVE_URL" "$TMPDIR/$ARCHIVE"
download "$CHECKSUMS_URL" "$TMPDIR/SHA256SUMS.txt"

EXPECTED=$(awk -v f="$ARCHIVE" '
  {
    name = $2
    sub(/^\*/, "", name)
    n = split(name, parts, "/")
    base = parts[n]
    if (name == f || base == f) {
      print tolower($1)
      exit
    }
  }
' "$TMPDIR/SHA256SUMS.txt")
[ -n "$EXPECTED" ] || die "SHA256SUMS.txt did not contain $ARCHIVE"

ACTUAL=$(sha256_file "$TMPDIR/$ARCHIVE" | tr '[:upper:]' '[:lower:]')
[ "$ACTUAL" = "$EXPECTED" ] || die "SHA-256 mismatch for $ARCHIVE (expected $EXPECTED, got $ACTUAL)"

tar -xzf "$TMPDIR/$ARCHIVE" -C "$TMPDIR"
[ -f "$TMPDIR/blood-phone" ] || die "archive did not contain blood-phone binary"

mkdir -p "$INSTALL_DIR"
cp "$TMPDIR/blood-phone" "$INSTALL_DIR/blood-phone"
chmod 755 "$INSTALL_DIR/blood-phone"

printf 'Installed blood-phone to %s/blood-phone\n' "$INSTALL_DIR"
case ":${PATH:-}:" in
  *":$INSTALL_DIR:"*) ;;
  *) printf 'Add %s to your PATH: export PATH="%s:$PATH"\n' "$INSTALL_DIR" "$INSTALL_DIR" ;;
esac
