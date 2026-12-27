# 08: Per-type notification indicators on the 2025 Medium UI (#4)

**What to build:** Show separate notification indicators for notification types that matter (responses, fans/claps, followers, mentions/highlights) in Medium's current 2025+ header, using per-type unread counts, and degrade silently when Medium's header DOM changes or is absent.

**Blocked by:** None (can start immediately)

**Status:** in-review (PR #26)

- [ ] Notification counts are grouped by type (responses, fans, followers, mentions/highlights, other) from the notifications data
- [ ] Each type with unread items is visible as its own indicator in the current Medium header (or an accessible equivalent) and disappears when its count is 0
- [ ] Clicking/activating an indicator leads to the notifications view or behaves sensibly
- [ ] Missing/renamed header DOM produces no console errors and no layout breakage
- [ ] Covered by automated tests where feasible and verified live on medium.com
