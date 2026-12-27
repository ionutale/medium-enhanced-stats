# Medium Enhanced Stats

Chrome extension that augments Medium's stats for writers: legacy stats-page enhancements plus a local daily-traffic dashboard.

## Language

**Legacy stats layout**:
The pre-2025 Medium `/me/stats` DOM: a sortable `table` with header buttons, `.bargraph` chart bars and `.chartPage`/`.chartTabs` controls. The extension's on-page table and chart enhancements only run when this layout is present.
_Avoid_: old UI, v1 stats page

**Current stats layout**:
Medium's 2025+ stats page (`Stories`, `Audience`, `Partner Program earnings` tabs) backed by `/_/graphql` queries, with a table whose header is already sticky.
_Avoid_: new UI, React stats

**Traffic dashboard**:
Full-page extension tab showing per-article traffic over time: ranked stories with sparklines and expandable daily tables, plus a story × day heatmap.
_Avoid_: popup dashboard, stats page

**Daily bucket**:
One row of per-article stats for one UTC calendar day (`YYYY-MM-DD`) and one membership segment (`MEMBER`, `NONMEMBER`, or legacy `UNKNOWN`), holding counts of readers who viewed, read, clapped, replied, highlighted, followed or reposted.
_Avoid_: daily stat, data point

**Watermark (`lastDailyDay`)**:
The latest UTC day actually received in a daily bundle for a story; the next incremental sync starts two days before it.
_Avoid_: cursor, last sync day

**Viewer**:
The currently logged-in Medium account, resolved from the `viewer` GraphQL field.
_Avoid_: unqualified "user", account

**Viewer mismatch**:
State where the logged-in Medium viewer differs from the stored `meta.viewer`; sync refuses to run and stored data is untouched until the user explicitly replaces it.
_Avoid_: account conflict, login error

**Reconciliation mismatch**:
Per-story flag set when stored daily sums remain below the story's lifetime views/reads after a full-history refetch.
_Avoid_: drift, data mismatch

**Sync**:
The background job that fetches the viewer, story list and per-story daily buckets and writes them to IndexedDB.
_Avoid_: scrape, import

**Publication**:
A Medium publication (API type `Collection`) whose story stats a writer can view separately from their personal account; currently unsupported by the new data layer and handled by ticket 09.
_Avoid_: collection (in prose), publication account
