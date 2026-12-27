# 11: Firefox and Safari support (#2)

**What to build:** Ship the extension on Firefox and document the Safari path. Firefox: MV3 manifest with `background.scripts` alongside `service_worker` plus `browser_specific_settings`, authenticated GraphQL requests working (cookie credentials/origin), alarms/sync, popup, content scripts and dashboard working. Safari: convert with Apple's tooling if available; otherwise document the exact conversion and Apple Developer/signing requirements.

**Blocked by:** 03 (Verify PR #20 and close popup-breakage issue), 04 (Verify PR #22 and close unsubscribe issue), 05 (Verify PR #24 and close querySelector issue), 06 (Verify PR #23 and close innerHTML issue), 07 (Verify PR #25 and close timezone issue)

**Status:** in-review (PR #29)

- [ ] Firefox build loads without manifest warnings/errors
- [ ] Popup stats load with a signed-in Medium session in Firefox (no 401/origin issue)
- [ ] Dashboard opens and syncs in Firefox; alarms and content scripts run without errors
- [ ] Safari conversion/packaging steps documented (and tested if Apple tooling/account is available)
- [ ] Issue #2 updated/closed with what shipped
