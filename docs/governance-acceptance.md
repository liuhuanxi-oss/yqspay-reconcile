# Three-tool governance acceptance ledger

This is a current evidence ledger, not a declaration that the whole goal is complete. Scope remains all three independently clonable repositories. Main checkouts, published versions and existing user data were not migrated by these isolated candidate branches. Draft PRs remain unmerged; deployment is skipped in PR workflows. Independent peer review remains pending.

## Verified code heads

| Repository | Candidate code head | Automated evidence |
| --- | --- | --- |
| reconcile | 36d8839 | [Linux CI 46260072271](https://github.com/liuhuanxi-oss/yqspay-reconcile/actions/runs/46260072271): 20 Node tests, build, business browser acceptance and seven controlled async scenarios |
| QR print | 8ad1ddd | [Linux CI 46260603356](https://github.com/liuhuanxi-oss/yqspay-qrcode-print/actions/runs/46260603356): 15 Node tests, clean/repeatable build and HTTP contracts, served/offline business and seven-state-scenario browser suites |
| split | 64584b5 | [Linux CI 46260837676](https://github.com/liuhuanxi-oss/yqspay-split-calculator/actions/runs/46260837676): 26 Node tests, build, business/five-state-scenario browser suites and all 56 strict style comparisons |

These are verified code heads, not a claim that later documentation-only heads have already run CI. Local Edge also passed business/state checks; its strict screenshot capture stability is not proven.

## Required engineering properties

| Requirement | Current implementation/evidence | Remaining limit |
| --- | --- | --- |
| Single source of truth | Domain mappingFields, QR print specification, splitRules; each repository's site-config owns public outputs/MIME/default port. App/build/server consumers migrated and old lists removed. | Final peer review pending. |
| Canonical implementation | QR image/poster/document bodies moved completely; old names reference the same functions, tested by identity. Split has one active stylesheet; old URL is comments only. | Public compatibility names intentionally retained; no second implementation. |
| Deep modules | Existing core functions retain complete algorithms. QR boundaries encapsulate recognition/reconstruction, composition and document bytes. ADRs record rejected forwarding stores/services and cross-repository package. | Remaining dense source hotspots require targeted readability review (B11). |
| Cohesion/coupling | Explicit owners and directed runtime graphs; domain excludes platform I/O; browser/CLI cannot depend on one another. | AST checks are development policy, not a security sandbox or formal proof of purity. |
| Locality of change | Rule/option/constraint edits originate in the owning domain; UI derives controls/limits. Publish-path edits originate in one manifest per repository. | Independent repositories intentionally keep distinct deployment strategies and money semantics. |
| Deletion over accumulation | Removed parallel option/field/asset/MIME lists, foreign styles and old QR implementation bodies; all existing callers migrated. | Compatibility URLs/exports retained for existing public contracts, with an explicit reason. |
| Enforceable architecture | npm test runs real-source AST/style audits and negative fixtures. CI includes actual browser/state and build/HTTP contracts. | No claim that test coverage proves all future changes safe. |

## Systematic concern audit

| Concern | Current authority and evidence |
| --- | --- |
| UI/design | Existing visual direction preserved. QR controls derive from print spec; split fee/kind choices and limits derive from core. Split responsive/interaction contexts retained under strict Linux baseline checks. |
| Business/domain | core owns deterministic data validation and calculation. Reconcile accepts signed refund amounts; split requires nonnegative payouts. Similar helper names are deliberately not unified across differing semantics. |
| API/data contracts | These are local module/CLI/file contracts, not remote payment APIs. Existing result schemas, CLI flags, public file URLs, QR payload bytes and export identities have behavioral baselines. Additive splitRules metadata changes no original export. |
| State/dataflow | Browser is the session owner; forms/uploads are authoritative and results/canvases are disposable derived snapshots. Distinct per-input/global cancellation scopes retained. Obsolete demo errors, import cleanup and export errors were reproduced before fixes. |
| Access/cache | User-selected files and explicit downloads; reconcile alone fetches bundled example CSVs. No runtime database, persistent browser store, account service or remote cache in the audited source. These are not systems to invent. |
| Configuration/environment | site-config per repository owns server defaults; PORT is development-only. TEST_URL/BROWSER_CHANNEL are test harness inputs. No browser runtime secret or environment loader was found. |
| Errors/retries | Core validates explicitly; adapters show current errors and reject stale completions. CLI exits nonzero on failure and uses exclusive output writes. QR M-to-L QR encoding fallback remains local algorithm behavior; no network retry layer is required. |
| Logging/observability | CLI intentionally outputs local results/summary and failures; dev server reports readiness/errors. Browser suites check page/console errors and external requests. No remote telemetry client in runtime source. |
| Permission/identity | No authenticated backend/roles are present. Local file selection/download and loopback static servers define boundaries. Do not add account/permission infrastructure to these tools. |
| Naming/boundaries/utilities | Explicit ownership maps and source dependency audits. No cyclic runtime graphs. Keep separate domain semantics, independent builds and documented public compatibility names; no arbitrary directory migration. |
| Test/build/tooling | Fixed dependency lockfiles and npm ci in CI. Clean output and independent public HTTP baselines in all repositories; QR also checks repeated build bytes and offline inlining. B10 now packs/installs actual archives offline in isolated consumers, asserts nine reconcile/seven split files, omits development dependencies and runs public imports/installed CLIs. Reconcile 21 and split 27 tests pass locally; these new heads still need CI. |

## Unfinished acceptance

1. B10 is locally verified; verify its new CI heads on Linux before treating the cross-platform package gate as complete.
2. B11: inspect dense source hotspots for warranted readability improvements; passing architecture checks alone does not establish ease of maintenance.
3. Independent peer review for all three PRs; no such review is currently claimed or substituted with CI.
4. Final requirement-by-requirement audit and integration decision after review. Main/release deployment has not occurred.
5. Windows Edge strict pixel baseline remains unproven due to original/control capture instability; Linux strict comparisons and Edge functional checks are distinct evidence.
