# Contributor guide for coding agents

Follow these rules when contributing to `github.com/lusor-ai/blood-phone`. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for full details.

## Repository layout

- `src/`: Pure-Blood CLI, platform drivers (`adb.blood`, `adb_socket.blood`, `ios_native.blood`, `vphone.blood`, `wda.blood`, `apple_wire.blood`, `apple_services.blood`), screen formatter (`format.blood`), session store (`session.blood`), stdio MCP server (`mcp.blood`), and unit tests (`src/*_tests.blood`).
- `bin/` and `install.sh`: npm wrapper (`bin/blood-phone.js`) and prebuilt binary installer.
- `bench/`: XML fixtures and benchmark runner (`bench/run.sh`).
- `package.blood`, `package.json`, and `server.json`: Blood package manifest, npm wrapper metadata, and MCP Registry manifest.

## Design invariants

Preserve these boundaries across all code under `src/`:

- Zero third-party Blood packages or external crates.
- Zero `std.Unsafe` and zero C FFI.
- Zero Blood TLS or cryptographic code (`wda.blood` accepts loopback `http://` URLs only).
- Fixed-argv `adb` and companion helper execution through `std.sys.Process`.
- Confined `0700`/`0600` session storage with symlink rejection.

## Local phone control accuracy

Local phone control supports multiple connection methods beyond wired USB:

- Android over Wi-Fi (`adb connect` and Wireless Debugging), USB `adb`, and Android Emulators (phones, tablets, Android TV, Fire TV, and Wear OS).
- iPhone (iOS 27+) over USB, Wi-Fi, and Tailscale via the zero-Xcode companion `phone` helper, plus local `vphone` 3.x / `vphone-blood` Unix sockets (`vphone.sock`).
- iPhone (pre-iOS 27 and Simulators) via loopback WebDriverAgent (`--wda-url` over an isolated tunnel, USB `iproxy`, or iOS Simulators).

Never describe local phone control as limited to wired USB.

## Pull request rules

- **Small, focused PRs.** Keep each pull request to one clear change. Avoid mixing unrelated refactors, formatting churn, or multiple fixes in one PR.
- **Run checks first.** Verify the Blood build, lint, tests, and wrapper scripts before pushing:
  - `blood --all-errors check`
  - `blood lint`
  - `blood test`
  - `blood build --release -o ./blood-phone`
  - `bash -n install.sh bench/run.sh`
  - `node --check bin/blood-phone.js`
- **DCO sign-off.** Sign off every commit with `git commit -s` (`Signed-off-by:`).
- **CLA v1.0.** Sign the Lusor Contributor License Agreement at `https://lusor.ai/cla` before a PR can be merged or adopted.
- **Plain punctuation.** Never use em dashes or en dashes in docs, PR descriptions, changelogs, or user-facing copy.
- **Honest AI disclosure.** AI coding tools are welcome when you understand, review, and test every line you submit. Disclose AI assistance honestly in the pull request description.
- **Safety and privacy.** Never commit secrets, device tokens, raw private screen dumps, personal data, or security bypasses.
