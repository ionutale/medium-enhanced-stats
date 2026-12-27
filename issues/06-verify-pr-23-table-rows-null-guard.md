# 06: Verify PR #23 and close innerHTML issue (#5)

**What to build:** Confirm table row rendering no longer throws on missing legacy DOM elements (header button, header row, row cells, title actions, tfoot today cell) and still behaves as before when the full legacy stats table is present; then close #5.

**Blocked by:** None (can start immediately)

**Status:** verify (covered by PR #23)

- [ ] PR #23 is merged into upstream master
- [ ] Missing header/row/tfoot elements no longer throw during table row updates
- [ ] With the full legacy DOM present, claps and today cells still render as before
- [ ] Issue #5 is closed
