# Contributor guide for Claude Code

Read [`AGENTS.md`](AGENTS.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md) before making changes in `github.com/lusor-ai/blood-phone`.

## Core rules

- **Repository layout:** `src/` (pure-Blood CLI, drivers, formatter, MCP server, and `*_tests.blood` unit tests), `bin/`, `bench/`, `install.sh`, `package.blood`, `package.json`, and `server.json`.
- **Pure-Blood invariants:** Keep zero third-party Blood packages, zero `std.Unsafe`, zero C FFI, zero Blood TLS/crypto, fixed-argv `std.sys.Process` execution, and confined `0700`/`0600` session storage.
- **Local phone control:** Covers Android over Wi-Fi (`adb connect` and Wireless Debugging), USB `adb`, and Android Emulators; zero-Xcode iOS 27+ over USB, Wi-Fi, and Tailscale via the companion `phone` helper; local `vphone.sock` sockets; and loopback WebDriverAgent (`--wda-url` over an isolated tunnel, USB `iproxy`, or iOS Simulators). Never describe local control as limited to wired USB.
- **Small PRs and checks:** Keep each PR to one clear change and run `blood --all-errors check`, `blood lint`, `blood test`, `blood build --release -o ./blood-phone`, `bash -n install.sh bench/run.sh`, and `node --check bin/blood-phone.js` before pushing.
- **Legal and sign-off:** Sign off every commit with `git commit -s` (DCO) and sign the Lusor CLA v1.0 at `https://lusor.ai/cla`.
- **Clean prose:** Never use em dashes or en dashes in docs, changelogs, or user-facing copy.
- **Honest AI disclosure:** Disclose AI tool usage in the pull request description and confirm you reviewed and tested every line.
- **Safety and privacy:** Never commit secrets, device tokens, raw private screen dumps, personal data, or security bypasses.
