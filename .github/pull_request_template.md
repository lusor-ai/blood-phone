## Summary

- What changed and why.

## Device and verification

- Device / emulator and OS version tested (Android over Wi-Fi, USB `adb`, or Emulator; or iPhone WebDriverAgent over loopback tunnel, USB `iproxy`, or Simulator):
- Checks run (`blood --all-errors check`, `blood lint`, `blood test`, `bash -n install.sh`, `node --check bin/blood-phone.js`):

## Checklist

- [ ] Zero third-party dependencies, zero `std.Unsafe`, zero C FFI, and zero Blood TLS/crypto introduced
- [ ] No secrets or personal data included
- [ ] Lusor CLA v1.0 signed at https://lusor.ai/cla
