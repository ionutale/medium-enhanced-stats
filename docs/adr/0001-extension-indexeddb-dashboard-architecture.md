# Store daily traffic history in extension IndexedDB with a bundled SvelteKit dashboard

Medium only exposes per-story daily stats through its logged-in GraphQL API, so data can only be synced from inside the browser extension. We store articles, daily buckets and sync metadata in the extension's IndexedDB instead of a local SQLite server or browser SQLite/WASM: it needs no extra process or permission, keeps data in the Chrome profile with zero setup, and is easily large enough for ~62 stories × daily rows. The dashboard is a SvelteKit 3 + Svelte 5 client-only page built into the extension; because Manifest V3 forbids inline scripts, the build post-processes the SPA fallback into an external module bootstrap with relative asset URLs.

## Considered Options

- **Local SvelteKit + SQLite server**: rejected — requires a running local server and the Medium session still lives in the browser.
- **SQLite WASM + OPFS inside the extension**: rejected — real SQL without a server, but adds WASM/CSP complexity and the database is still tied to the browser profile.

## Consequences

- Data lives per Chrome profile; exporting to CSV/SQLite/JSON is future work.
- `dashboard/build/` is generated locally and must be rebuilt (`pnpm build:dashboard`) before loading the unpacked extension.
- Firefox/Safari ports must reproduce the CSP-safe extension-page build and IndexedDB access.
