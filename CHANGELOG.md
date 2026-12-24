# Changelog

## v1.3.0 — 2026-12-24

- A–D standards rollout:
  - Removed tap-Ctrl burger menu shortcut and bare-modifier shortcut bindings; V opens the burger menu right below the mouse pointer (clamped to viewport); added capture-phase 1s post-Alt plain-key cooldown.
  - Removed Verbose mode, How to use dialog, and system theme fallback (Light / Dark only).
  - Removed in-app Code History / Changelog links, pages, and build scripts; kept a small v1.3.0 label in the burger menu.
  - Replaced native title attributes with unified 0.2s custom tooltips above and slightly right of the pointer (always instant for truncated text and Shortcuts key list, hidden on click/key/scroll, no touch hover).

## Unreleased

- Auto-deploy: a GitHub Actions workflow (.github/workflows/deploy.yml) now deploys this repo to the musestatus Pages project on every push to main, using the repo's CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID secrets — the same setup hub-sites uses.

## v1.2.1 — 2026-10-31

- Code-history entries now have #c-<sha> anchors so the hub's History window can link straight to them. `scripts/build-code-history.mjs` (with the new `scripts/code-history-anchors.mjs`) puts `id="c-<7-char sha>"` on each commit entry — the pending entry has none — and the page scrolls to and highlights the entry named by `#c-<sha>` (7–40 hex characters, matched by prefix) on load and on hashchange.

## v1.2.0 — 2026-10-28

- Burger menu: the separate Changelog and Code history entries combine into one "Code History / CL" button (model: /artifacts) that opens the code-history page. The code-history page carries a Changelog button in its docs bar, and the changelog page keeps its Brief/Full presentation and links back — the pair stays cross-linked from one entry point. The shortcut tasks collapse to match: one "Code History / CL" task on stock H opens the combined page, and L is unassigned by default. Saved maps migrate once (`historyStockMigrated` in the synced state): an L/H pair still at the old stock values drops the L entry; a key customized on either task is left untouched.
- New burger item "How to use": a popup on the Shortcuts pattern with a succinct guide to the page (what it is, Starred and the file browser, edit mode, refreshes, the green v1.1.0 panes), editable in place — Edit → textarea → Save / Revert to stock — persisted as `howToUseText` in the synced view state ("" = stock), mirroring /artifacts. Its Shortcuts task ("How to use") starts unassigned.
- New shortcut task "Burger menu (at cursor)" on stock V: V opens the burger menu at the last known mouse position (tracked on mousemove; the normal burger anchor when none is known) and V again closes it; Esc closes it as usual. Bare Ctrl still toggles the menu at its normal anchor. All other stock keys are unchanged, and there is still no autofit task — A remains expand/collapse all only.
- Code-history generator fix: the version-body regex in `scripts/build-code-history.mjs` ended its lazy capture at the first `\s*$` lookahead, so every version's changelog bullets silently rendered empty in code-history.html since v1.1.0. The capture now ends at the next version header or end of file, and the bullets appear above each release's commits as the generator always intended.

## v1.1.1 — 2026-10-28

- Shortcuts: the Shortcuts popup's stock key moves from K to S (mirroring /artifacts) and becomes a toggle — S opens the popup, S again closes it; Esc still closes it as before, and a key capture in progress still wins over the toggle. K is freed. Saved view state migrates once on load: an override still pinning the old stock "k" is dropped so the task lands on the new stock S, while any customized key is left untouched (marked via `shortcutStockMigrated` in the synced state).
- New burger-menu toggle "Instant tooltips" (off by default, persisted in the synced view state): off, the page's custom tooltips — the Shortcuts button's assignment list and the clipped-text cell tip — appear after a 0.2s hover; on, they appear instantly as before. Both go through one shared timer-based show path in app.js (leaving the hover target before the timer fires cancels the show); the .btn-tip helper is now shown via a `.tip-open` class instead of a CSS `:hover` rule.

## v1.1.0 — 2026-10-28

- Ten new panes, tinted green with a NEW chip for this release: Plugins (adapted) — Muse's connector/skill bundles; Claude Code versions per machine (SSH probes on deep runs, highest found = latest); Local setup (this VM's MCP servers, Claude Code config, instruction files); Recent activity (latest question per chat); GitHub repos (latest commit + author, via gh); Cloudflare Pages (all projects, hub path + slot, latest deploy); Disk usage (largest home folders from the walk, share rendered as a bar); CLI versions; Workflows & playbooks (saved workflows honestly none on disk, plus the custom-skill playbooks); Collector error log (hook-log failures + the publisher's own new run log). The publisher (`~/workspace/muse-status-app/publish.py`, not in this repo) gained the ten collectors — three light, seven deep — and the file walk now tracks per-directory byte sizes.
- Burger menu gains a History section in the finviz/crypto fashion: a rebuilt changelog page (Brief/Full tabs, shared docs styling) and a code-history page generated from git history by the checked-in `scripts/build-code-history.mjs` + `scripts/code-history.config.json`, regenerated each release.
- Claudestatus-style columns completed on every generic table: double-click a header to rename it, double-click the header's right edge to clear that column's saved width (drag rename/reorder/resize and the width-cycle button already existed; column state persists in the synced view state).
- Shortcuts system (artifacts/hubv2 model): a Shortcuts button in the burger menu with an instant tooltip of the current assignments, opening a popup to reassign keys per task — conflicts flagged in red, never stolen; per-task revert and Reset all; assignments persist in the view state and sync. Stock keys: E edit mode, bare Ctrl menu (armed on keydown, fired on keyup), A expand/collapse all, B left task pane, W wrap, T theme, P Panes panel, L changelog, H code history, K shortcuts. The old Ctrl+E/M/A/B bindings are replaced by this system.

## v1.0.0 — 2026-10-23

- Publish route dispatched before the hub gate (it carries its own Bearer key; the VM publisher never has the hub proxy key).
- Data layer migrated KV → D1 the same night: the first KV publish wrote ~958 keys and nearly exhausted the account's daily free-tier KV write cap (961 of 1,000 account-wide). Sections, fs rows, preference bodies and view state now live in `musestatus_*` tables (D1 database anvari-hub — the VM API token cannot create D1 databases, 401 code 10000; worker creates its tables on first use). The publisher contract is unchanged; rows are written only on change. The musestatus-data KV namespace is retired in place (no further writes; binding removed).
- Write discipline hardened (owner's fix spec): every D1 row carries a sha256 hash; the publisher sends hashes with all items and the worker writes only rows whose hash differs — a no-change publish writes zero rows. The fs tree ships as hash-bucket chunk blobs (bucket = sha256(path) mod 48; 48 rows for the full 22.6k-folder tree), never per-folder rows — bucket membership is stable, so a typical run rewrites only the buckets that changed (an earlier sorted-chunk design cascaded on insertions and was replaced the same night). Chunk hashes cover folder content only (publish stamps excluded), and the publisher's own state files are excluded from the published tree so runs don't churn themselves.

- First release of musestatus at armanai.pages.dev/musestatus/: 12 data-driven panes (Starred & pinned, File system, Preferences, Machines, Connectors, Usage & billing, Automations, Skills, Tools, Assistants & chats, Artifacts & hub, Memory), hub-gated worker with KV view-state sync and a publish endpoint for the VM publisher, claudestatus-style chrome with movable panes, editable tables, edit mode and spacing sliders.
- 2026-11-15 — Tooltips (table cell tips and the burger .btn-tip) now open up and to the right of their element by default — the hub-wide tooltip default (Arman)
