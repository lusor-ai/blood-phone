# Contributing to `blood-phone`

Thanks for contributing to `blood-phone`. This repository holds the standalone pure-Blood CLI, stdio MCP server, and benchmark suite for local Android (`adb`) and loopback iPhone (WebDriverAgent) control.

For zero-Xcode native iOS 27+ control, browser CDP, or app skills and App Maps, contribute to [lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli).

## Design invariants

All code under `src/` preserves these boundaries:

- Zero external packages or crates
- Zero `std.Unsafe` and zero C FFI
- Zero Blood TLS or cryptographic code (`wda.blood` accepts loopback `http://` URLs only)
- Fixed-argv `adb` execution through `std.sys.Process`
- Confined `0700`/`0600` session storage with symlink rejection

## Development workflow

Requires the Blood `0.0.22` toolchain (`blood` on `PATH`) and Node.js 18+ for wrapper checks.

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
bash -n install.sh bench/run.sh
node --check bin/blood-phone.js
```

Run benchmarks and verify byte-exact parity against the XML fixtures:

```bash
bash bench/run.sh
```

## Pull request guidelines

1. Fork `lusor-ai/blood-phone` and branch from `main`.
2. Keep pull requests focused on one fix or improvement.
3. Add or update unit tests in `src/*_tests.blood` using the typed `DeviceTransport` and `McpExecutor` effects.
4. Remove personal data, device tokens, and raw screen dumps containing private content before committing.
5. Sign the [Lusor CLA v1.0](CLA.md) at [lusor.ai/cla](https://lusor.ai/cla).

## Reporting security issues

Do not open public issues for security vulnerabilities. Follow [.github/SECURITY.md](.github/SECURITY.md).
