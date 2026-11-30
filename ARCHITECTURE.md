# Current architecture and ownership map

Scope: three independent public repositories under G:/有钱收官网优化. This checkout is the isolated reconciliation worktree, not the production/main checkout. No monorepo or shared runtime package is assumed: each tool is separately clonable, licensed and deployable.

This file describes the current isolated candidates. Historical baselines and finding chronology are in PROGRESS.md. Verified code heads, test totals and CI evidence have one maintained home in [the acceptance ledger](docs/governance-acceptance.md).

## Current runtime map and dependency direction

| Repository | Domain authority | Entry points | External boundary | Dependency direction |
| --- | --- | --- | --- | --- |
| yqspay-reconcile | src/core.js: CSV parsing, integer-cent normalization, grouping, mappingFields, status labels and report export | src/app.js (browser), bin/reconcile.mjs (CLI) | Browser reads user-selected files and fetches only bundled example CSVs; CLI reads/writes local files | app -> core <- CLI |
| yqspay-split-calculator | src/core.js: splitRules, exact-cent allocation, fee modes, largest-remainder rounding and result schema | src/app.js, bin/split.mjs | Browser file input/download; CLI local files | app -> core <- CLI |
| yqspay-qrcode-print | src/core.js: immutable print specification, validation, geometry and pure PNG density transformation | src/app.js | qr-image.js owns image decoding/reconstruction (jsqr/qrcode); render.js owns composition; document.js owns PDF/PNG bytes (pdf-lib) | app -> core / qr-image / render / document; qr-image -> core; render -> core / qr-image; document -> core |

QR render.js additionally retains original image/document export names as identity-preserving re-exports. The poster-to-document edge is permitted only for this public compatibility contract; poster logic cannot import document I/O. Old implementation bodies are deleted. Runtime ownership maps and current-source AST tests enforce these directions, declared ownership and absence of cycles. Domain functions return plain values without platform I/O. Build/test infrastructure is Node-only; CLI runtime dependencies use literal ES imports rather than hidden CommonJS loader factories.

## State ownership

- Reconciliation app owns the two loaded tables, current result, page/filter and generation tokens. core is stateless; derived DOM is not an independent persisted store.
- Split app owns current DOM form inputs, last validated result and import generation. core validates/normalizes into deterministic output; JSON config is the public interchange contract.
- QR app owns uploaded real slots, explicit real/demo preview mode, preview version, per-slot requests and the export lock. render owns transient composition canvases; qr-image owns transient image bitmaps/QR canvases; document owns PDF instances and encoded output. Each upload owns its slot notice; it owns the shared preview error only in real mode when the current layout needs that slot. Browser refresh discards session data.
- No database, authenticated API, account roles, shared remote cache, automatic retries or persistent browser storage were found in runtime source. These categories are currently not applicable, not missing subsystems to introduce.

Async completion policy: browser input owners check request identity on both success and failure. Reconciliation uses per-side read counters, a shared encoding/dataset generation and a demo request counter for distinct cancellation scopes. An obsolete demo error can no longer replace a newer real result message. See ADR 0004 and scripts/browser-state.mjs for deterministic race coverage; no runtime state abstraction was added.

## Baseline findings and completed disposition

1. Duplicate static-asset/MIME/default-port definitions are replaced by one site-config.mjs authority per repository, consumed by build and serve. Clean output/private-path HTTP contracts guard distribution.
2. QR paper/theme/layout/label/text/DPI definitions belong to core; controls and rendering consume them. Image recognition, poster composition and document export have complete separate implementations with migrated callers. Paper/theme records are immutable; returned geometry is caller-owned.
3. Split has one active style.css; copied reconciliation components and shadowed declarations are deleted. split.css is a comment-only compatibility URL. Selector/context checks include overlapping selector lists; strict visual evidence is in the acceptance ledger.
4. Reconciliation mapping/status metadata and split choices/limits are canonical domain definitions. UI presentation order may remain local, but labels and supported rule definitions are not maintained in parallel markup.
5. Similar money helpers retain their different accepted domains (signed refunds vs nonnegative payouts). Independent deployment strategies are intentional: two buildless tools and one bundled tool with an offline edition. No framework/shared package is justified by a real consumer/deployment need.
6. Readability work targeted actual responsibility/logic hotspots, including explicit reconciliation status precedence and meaningful group names. No blanket formatting or forwarding services/stores were introduced.

## Build and delivery boundaries

scripts/build.mjs -> scripts/site-config.mjs
scripts/serve.mjs -> scripts/site-config.mjs
src/app.js -> src/core.js <- bin/reconcile.mjs

Public contracts preserved: package exports ./src/core.js, CLI flags/output schema, example paths, root URL, port 4318 by default, MIME/security headers and source asset URLs. The site manifest governs exposure; it is not a second business model.

QR uses the same infrastructure dependency direction, with its own manifest for the bundled application, license notices and standalone offline artifact. Its local server preserves the four original served paths; the offline edition is opened as a file. No bundler is introduced into the two buildless tools.

Independent review, counterexamples and confirmed repairs are in [the review ledger](docs/governance-review.md). The user authorized isolated code and read-only review, excluding merging/publication. Source main checkouts therefore remain at their original baselines; unmerged delivery is intentional.
