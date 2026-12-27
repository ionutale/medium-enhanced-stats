# 10: Investigate hourly or minute statistics (#17)

**What to build:** Determine whether Medium exposes per-article views/reads at sub-day granularity. If it does, store hourly/minute buckets and show an hour-of-day breakdown per story in the dashboard; if it does not, document the limitation with evidence and propose closing #17.

**Blocked by:** 03 (Verify PR #20 and close popup-breakage issue)

**Status:** in-review (PR #27)

- [ ] Research current Medium endpoints for sub-day granularity (daily bundle and legacy per-post stats) and write down the findings
- [ ] If sub-day data exists: sync stores hourly/minutely buckets and dashboard shows an hour-of-day breakdown per story
- [ ] If sub-day data does not exist: limitation documented with evidence and #17 proposed for closure
