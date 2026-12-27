# 07: Verify PR #25 and close timezone issue (#7)

**What to build:** Confirm legacy per-post daily stats bucket by UTC calendar day (including timestamps where local date and UTC date differ), "today" ranges start at UTC midnight, and stats-table date ids are generated from UTC calendar days; then close the timezone bug (#7).

**Blocked by:** None (can start immediately)

**Status:** verify (covered by PR #25)

- [ ] PR #25 is merged into upstream master
- [ ] Per-post daily stats bucket by UTC day and "today" requests start at UTC midnight
- [ ] Stats-table date ids are generated from UTC calendar days
- [ ] Issue #7 is closed
