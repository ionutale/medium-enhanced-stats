# 03: Verify PR #20 and close popup-breakage issue (#16)

**What to build:** Confirm the popup loads the signed-in user's Medium stats through the current GraphQL API and that errors show an error state instead of spinning forever; then close "Medium Enhanced Stats Chrome Extension does not work" (#16).

**Blocked by:** None (can start immediately)

**Status:** verify (covered by PR #20)

- [ ] PR #20 is merged into upstream master
- [ ] With a logged-in Medium session, the popup loads user stats (no endless loading spinner)
- [ ] Logged-out or failing API responses show an error state instead of hanging
- [ ] Issue #16 is closed
