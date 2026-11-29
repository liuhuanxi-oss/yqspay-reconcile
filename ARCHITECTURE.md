# Architecture map and governance baseline

Scope: three independent public repositories under G:/有钱收官网优化. This checkout is the isolated reconciliation worktree, not the production/main checkout. No monorepo or shared runtime package is assumed: each tool is separately clonable, licensed and deployable.

## Runtime map and dependency direction

| Repository | Domain authority | Entry points | External boundary | Current baseline |
| --- | --- | --- | --- | --- |
| yqspay-reconcile | src/core.js: CSV parsing, integer-cent normalization, grouping, result labels and report export | src/app.js (browser), bin/reconcile.mjs (CLI) | Browser reads user-selected files and fetches only bundled example CSVs; CLI reads/writes local files | 12 tests pass, HEAD 3115801 |
| yqspay-split-calculator | src/core.js: exact-cent allocation, fee modes, largest-remainder rounding, result schema | src/app.js, bin/split.mjs | Browser file input/download; CLI local files | 15 tests pass, HEAD 8c1cd51 |
| yqspay-qrcode-print | src/core.js: print specification and PNG density; src/render.js: recognition, drawing and PDF | src/app.js | Local image decoding, canvas, PNG and PDF downloads; bundled jsqr/qrcode/pdf-lib | 4 tests pass, HEAD c69a2a9 |

Reconciliation imports: app -> core, CLI -> core. Split imports: app -> core, CLI -> core. QR imports: app -> render -> core, app -> core. No source import cycle found in these observed graphs. Browser/CLI entry points own platform I/O. Domain functions return plain values, with no server or authentication dependency. Build/test infrastructure is Node-only.

## State ownership

- Reconciliation app owns the two loaded tables, current result, page/filter and generation tokens. core is stateless; derived DOM is not an independent persisted store.
- Split app owns current DOM form inputs, last validated result and import generation. core validates/normalizes into deterministic output; JSON config is the public interchange contract.
- QR app owns uploaded slots and explicit real/demo preview mode, render version, upload requests and export lifecycle. render owns transient canvases/PDF instances. Browser refresh discards session data.
- No database, authenticated API, account roles, shared remote cache, automatic retries or persistent browser storage were found in runtime source. These categories are currently not applicable, not missing subsystems to introduce.

Async completion policy: browser input owners check request identity on both success and failure. Reconciliation uses per-side read counters, a shared encoding/dataset generation and a demo request counter for distinct cancellation scopes. An obsolete demo error can no longer replace a newer real result message. See ADR 0004 and scripts/browser-state.mjs for deterministic race coverage; no runtime state abstraction was added.

## Duplication / deviation inventory

1. Reconcile and split each repeat static asset lists across build and serve, and MIME/port details are spread across scripts.
2. QR paper names, dimensions, channel labels, text limits and DPI occur in both markup/app code and core; render.js mixes image recognition, QR reconstruction, poster layout and PDF/PNG export.
3. Split style.css contains styles copied from reconciliation alongside split.css overrides. Similar money helpers have different accepted domains (signed refunds vs nonnegative payouts), so they must not be merged merely by name.
4. Existing independent build strategies are intentional: two buildless tools and one bundled tool with an offline edition. Do not introduce a framework or shared package without a real consumer/deployment need.
5. Most source/CSS is densely formatted; readability work should accompany responsibility changes rather than generate unrelated formatting diffs.

## Current batch dependency map

scripts/build.mjs -> scripts/site-config.mjs
scripts/serve.mjs -> scripts/site-config.mjs
src/app.js -> src/core.js <- bin/reconcile.mjs

Public contracts preserved: package exports ./src/core.js, CLI flags/output schema, example paths, root URL, port 4318 by default, MIME/security headers and source asset URLs. The site manifest governs exposure; it is not a second business model.

## QR candidate after B02/B03

In its isolated governance branch: app -> core / qr-image / render / document; qr-image -> core + qrcode/jsqr; document -> core + pdf-lib; render -> core + qr-image. Existing render named exports re-export the same canonical image/document functions for source-module compatibility. The poster-to-document edge is restricted to re-exports, not document-I/O imports. Domain owns print specification; app owns session and DOM lifecycle. Source main remains at the baseline until independent review/integration.
