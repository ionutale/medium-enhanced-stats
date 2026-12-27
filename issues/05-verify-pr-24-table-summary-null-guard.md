# 05: Verify PR #24 and close querySelector issue (#6)

**What to build:** Confirm the stats table summary update skips gracefully when no stats table exists (no `querySelector` of null error) and still renders the summary row when the legacy table is present; then close #6.

**Blocked by:** None (can start immediately)

**Status:** verify (covered by PR #24)

- [ ] PR #24 is merged into upstream master
- [ ] A missing stats table no longer throws during table summary update
- [ ] With the legacy stats table present, the summary row still renders as before
- [ ] Issue #6 is closed
