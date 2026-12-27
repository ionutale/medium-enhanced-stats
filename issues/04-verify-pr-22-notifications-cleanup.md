# 04: Verify PR #22 and close unsubscribe issue (#15)

**What to build:** Confirm the notifications content script disconnects previous MutationObservers, removes old button listeners/extras on URL changes, and no longer throws on Medium's 2025 layout (no legacy notification holder); then close "Shouldn't there be unsubscriptions?" (#15).

**Blocked by:** None (can start immediately)

**Status:** verify (covered by PR #22)

- [ ] PR #22 is merged into upstream master
- [ ] Repeated navigation keeps exactly one active observer; previous observer is disconnected
- [ ] Pages without the legacy notification holder load without errors from the notifications script (including resize)
- [ ] Issue #15 is closed
