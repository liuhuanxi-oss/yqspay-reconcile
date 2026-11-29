# Three-tool governance acceptance ledger

Scope remains all three independently clonable repositories. The current high-value governance task pool is implemented, independently reviewed, remediated and verified in the isolated candidate branches. Main checkouts, published versions and existing user data were not migrated. The user authorized independent read-only sub-agent review and explicitly excluded merging/publication. The accepted delivery is committed worktrees and unmerged draft PRs; merging/releasing is not an unfinished action to perform under this authorization.

## Verified code heads

| Repository | Candidate code head | Automated evidence |
| --- | --- | --- |
| reconcile | b5135d8 | [Linux CI 46263094325](https://github.com/liuhuanxi-oss/yqspay-reconcile/actions/runs/46263094325): 23 Node tests including actual offline-installed command execution, build, business browser acceptance (status completeness/order included) and seven controlled async scenarios |
| QR print | 3773e4e | [Linux CI 46263152997](https://github.com/liuhuanxi-oss/yqspay-qrcode-print/actions/runs/46263152997): 17 Node tests including immutable nested specs and image-API negatives, clean/repeatable build and HTTP contracts, served/offline business and nine-state-scenario browser suites |
| split | 7eef6e1 | [Linux CI 46263114612](https://github.com/liuhuanxi-oss/yqspay-split-calculator/actions/runs/46263114612): 30 Node tests including actual installed command execution, loader/selector-list negatives, build, business/five-state-scenario browser suites and all 56 strict style comparisons |

These are verified code heads, not a claim that later documentation-only heads have already run CI. Local Edge also passed business/state checks; its strict screenshot capture stability is not proven.

## Required engineering properties

| Requirement | Current implementation/evidence | Remaining limit |
| --- | --- | --- |
| Single source of truth | Domain mappingFields/labels, QR print specification, splitRules; each repository's site-config owns public outputs/MIME/default port. App/build/server consumers migrated and old lists removed. | Independent review findings are closed; retained compatibility is documented. |
| Canonical implementation | QR image/poster/document bodies moved completely; old names reference the same functions, tested by identity. Split has one active stylesheet; old URL is comments only. | Public compatibility names intentionally retained; no second implementation. |
| Deep modules | Existing core functions retain complete algorithms. QR boundaries encapsulate recognition/reconstruction, composition and document bytes. ADRs record rejected forwarding stores/services and cross-repository package. Targeted review replaced the reconciliation status ternary with explicit priority branches and business/payment names. | Follow-up independent review found no further concrete issue in the reviewed changes. No blanket formatting or additional wrappers are justified merely by line length. |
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
| State/dataflow | Browser is the session owner; forms/uploads are authoritative and results/canvases are disposable derived snapshots. Distinct per-input/global cancellation scopes retained. Obsolete demo errors, import cleanup, export errors and unrelated upload-status errors were reproduced before fixes. |
| Access/cache | User-selected files and explicit downloads; reconcile alone fetches bundled example CSVs. No runtime database, persistent browser store, account service or remote cache in the audited source. These are not systems to invent. |
| Configuration/environment | site-config per repository owns server defaults; PORT is development-only. TEST_URL/BROWSER_CHANNEL are test harness inputs. No browser runtime secret or environment loader was found. |
| Errors/retries | Core validates explicitly; adapters show current errors and reject stale completions. CLI exits nonzero on failure and uses exclusive output writes. QR M-to-L QR encoding fallback remains local algorithm behavior; no network retry layer is required. |
| Logging/observability | CLI intentionally outputs local results/summary and failures; dev server reports readiness/errors. Browser suites check page/console errors and external requests. No remote telemetry client in runtime source. |
| Permission/identity | No authenticated backend/roles are present. Local file selection/download and loopback static servers define boundaries. Do not add account/permission infrastructure to these tools. |
| Naming/boundaries/utilities | Explicit ownership maps and source dependency audits. No cyclic runtime graphs. Keep separate domain semantics, independent builds and documented public compatibility names; no arbitrary directory migration. |
| Test/build/tooling | Fixed dependency lockfiles and npm ci in CI. Clean output and independent public HTTP baselines in all repositories; QR also checks repeated build bytes and offline inlining. B10 packs/installs actual archives offline in isolated consumers, asserts nine reconcile/seven split files, omits development dependencies and runs public imports and the actual installed commands via offline npm exec. All 70 Node tests pass locally and in the Linux CI linked above. |

## Final acceptance criteria

| Original criterion | Authoritative evidence and conclusion |
| --- | --- |
| Each core business concept has an authority | Field/status metadata, print specification, splitRules, canonical algorithms and per-repository site-config are in the owning source modules; migrated callers and negative/contract tests verify their use. |
| Each core module has clear responsibility/interface | ARCHITECTURE.md in reconcile/split, QR boundary ADRs, explicit runtime ownership maps and canonical named exports describe the complete observed runtime graphs. |
| No unexplained parallel implementation | Old implementations/option maps/asset lists were deleted; existing QR export aliases point to the same functions; split.css is a documented empty compatibility URL. |
| No unapproved core cycle | Current-source AST graph checks pass in all repositories. Image/platform and loader-factory gaps found by independent review are repaired with rejection fixtures. |
| Business logic decoupled from UI/storage/framework/services | Pure domain algorithms are called by browser/CLI/image/document owners in one direction. No backend/account/cache was invented for local-file products. |
| New work has defined boundaries | Runtime ownership maps reject new unowned modules; domain vs platform edits have documented owners and direct interfaces. No forwarding service/store/framework layers added. |
| Key norms have automated regression prevention | npm test/CI includes AST, selector-context, public HTTP/build, actual installed commands, state races and preserved financial/QR contracts. Guard counterexamples from independent review now fail. |
| Existing functionality/data/external contracts retained | Existing baseline tests plus independently reported 100 reconcile and 3,719 split behavior comparisons, QR body/export/pixel checks, Windows browser/CLI and Linux served/offline/visual acceptance support compatibility. Main checkouts remain clean at original base commits; no user data migration occurred. |

Independent first reviews found five actionable items; each was repaired and the same reviewers confirmed closure without further concrete findings. See governance-review.md for exact scopes, limits and follow-up checks. B01-B11 are closed for this observed system; no further high-value safe implementation task remains in the maintained pool. New product/API/monorepo work would be a separate decision rather than an excuse to continue accumulating abstractions.

Verification limits remain explicit: AST policy is not a security sandbox/formal proof; Windows Edge strict screenshot stability is unproven due to original/control capture instability. Linux strict pixel comparisons and Edge functional/state acceptance are distinct evidence. Read-only sub-agent review is not a human GitHub approval. No merge, npm publication or production deployment was performed or authorized.
