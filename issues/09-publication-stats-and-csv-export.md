# 09: Publication stats in popup + CSV export for the selected account (#13)

**What to build:** Restore publication/collection stats for the signed-in writer and make CSV export follow the selected account: selecting a publication downloads that publication's stories (with its name in the filename), selecting the personal account downloads personal stories.

**Blocked by:** 03 (Verify PR #20 and close popup-breakage issue)

**Status:** in-review (PR #28)

- [ ] Research current Medium API/GraphQL for publication story stats and identify the logged-in user's publications
- [ ] Popup account selector lists the user's publication(s) next to the personal account and switches totals/chart when selected
- [ ] CSV export uses the selected account's stories and filename
- [ ] Pagination and empty/failed publication stats are handled gracefully
- [ ] Automated tests cover export account selection; verified live on medium.com
