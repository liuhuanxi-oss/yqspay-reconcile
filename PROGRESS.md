# Governance progress

Goal remains active. Scope is all three existing repositories, not only the first batch. Last verified inventory: 2026-11-28 (Asia/Shanghai).

## Completed evidence

- Confirmed three clean main checkouts and their actual commit baselines.
- Ran all existing Node tests: reconcile 12, split 15, QR 4; all passed. One search command exited nonzero because QR has no bin directory; that search error is not a test failure.
- Requested managed isolated worktrees for all three repositories. Reconcile is registered at C:/Users/MLTZ/.codex/worktrees/reconcile-architecture/yqspay-reconcile. Other creation requests remain under observation; no duplicate creation attempted.
- Created branch refactor/site-assets in the reconciliation worktree.
- Recorded runtime/dependency/state maps, duplication inventory, decisions and prioritized tasks.

## Current batch B01

Unify reconciliation static asset authority across build and local serving; cover real build/HTTP behavior and exposure boundaries. Status: implementation and verification complete; independent peer review remains pending. No production deployment is part of this batch.

## Remaining acceptance

B01 migration is complete: build and serve now import scripts/site-config.mjs; the two old runtime lists and extension MIME map were removed. The default port, all six public URLs, bytes and headers remain covered by an independent contract baseline.

Validation: npm test 13/13 passed (12 existing + real build/HTTP contract); npm run build passed; browser flow on 127.0.0.1:4338 passed demo, file imports, mapping, mismatch validation, CSV download, invalid CSV, result reset, encoding reset and 390px layout, with no page errors or external requests. A separate diff review traced both former lists to the one manifest; it is not represented as review by a second person/agent.

Independent peer review and branch integration remain pending. QR and split migrations are still pending. Full-goal completion is not established. No main checkout or production deployment was modified.

## Follow-up review: build output closure

Review found that incremental builds could retain files removed from the manifest. The build now verifies the resolved output is exactly the project `dist` directory before deleting that generated directory. A regression seeds an obsolete JS file and a synthetic `.env` sentinel, then verifies the resulting file set equals the six pre-existing public assets. All 13 tests and the build pass. This closes the stale-output gap without changing browser/CLI domain behavior; independent peer review/integration are still pending.

## B06: executable boundaries, reconciliation portion

Implemented an Acorn AST audit of all JavaScript runtime modules in src/ and bin/: explicit ownership, domain/platform boundaries, browser/CLI adapter separation, resolved literal imports/re-exports, and cycle detection. The same audit is used by its CLI and npm test; CI now installs development dependencies before testing. No production module was moved and the public core/CLI contract remains intact.

Evidence: `npm run check:architecture` passes; `npm test` passes 19/19 (including six architecture checks with negative fixtures); `npm run build` passes; `npm pack --dry-run` still publishes nine runtime/documentation files, excluding the checker and development dependencies. Acorn is development-only. The checker is explicitly not a security sandbox or an exhaustive proof of purity.

B06 is complete only for this repository's current runtime graph. Cross-repository adoption, independent peer review, integration and the remaining B02–B09 task pool are not complete. Managed worktree creation for the other repositories has not returned a usable result; last Git inventory still shows only their main checkouts. No duplicate creation request was issued.

## Reviewable delivery

- `87b74dc`: architecture/state baseline, ADR and backlog.
- `f75d582`: both asset-list consumers migrated to the one manifest.
- `ab59b54`: stale distribution files removed, verified against an independent six-file contract.
- `ee8deb2`: AST boundaries and negative fixtures, development dependency/CI installation integration.
- Draft PR: https://github.com/liuhuanxi-oss/yqspay-reconcile/pull/1
- Linux CI for code head ee8deb2: test-build passed (19 tests and static build); deploy intentionally skipped on pull_request. Evidence: https://github.com/liuhuanxi-oss/yqspay-reconcile/actions/runs/46163087871

The draft is not merged. CI is independent platform validation, not a substitute for independent peer review. The overall three-repository goal remains active and incomplete.

## B07: mapping-field authority, reconciliation portion

`src/core.js` now owns immutable field names, titles, requiredness and alias precedence. `guessMapping`, validation and both browser mapping rendering/reading consume that authority. The UI's parallel field-label map and hard-coded required-field list were deleted; CLI continues through its existing core API. Field identifiers, grouping, output/error contracts and alias precedence remain unchanged.

Validation: 20 Node tests, architecture audit and build pass; browser acceptance on 127.0.0.1:4338 passes import, custom mapping, validation, CSV download, reset and 390px layout with no page errors or external requests. No external peer review is claimed.

Worktree preparation: the retained parallel creation orchestration and a subsequent serial create request were explicitly terminated after no result, no registered QR worktree and no active Git creation process were observed. Git then created the same named QR linked checkout; attach_worktree returned attached. QR work is isolated at C:/Users/MLTZ/.codex/worktrees/qrcode-print-architecture/yqspay-qrcode-print on refactor/print-specification. Source main remains unchanged.

## Cross-repository status update

Reconciliation field-authority commit e2aca0e is included in draft PR #1; Linux test-build passed with 20 tests (https://github.com/liuhuanxi-oss/yqspay-reconcile/actions/runs/46164143305).

QR B02/B03 are implemented in its attached isolated checkout on refactor/print-specification: 81a9647 and 5dc758c. Core tests 14/14, served/offline browser acceptance and exact pre/post A4 pixel checks pass; rendered PDF QR payloads match inputs. Draft PR: https://github.com/liuhuanxi-oss/yqspay-qrcode-print/pull/1 ; Linux checks pass at https://github.com/liuhuanxi-oss/yqspay-qrcode-print/actions/runs/46165220627 . Peer review/integration still pending.

Split isolated worktree is attached at C:/Users/MLTZ/.codex/worktrees/split-calculator-architecture/yqspay-split-calculator, branch refactor/site-and-style, based on 8c1cd51. Its original 15 tests pass. No split implementation migration has been performed yet.

Worktree preparation recovered by explicitly terminating non-returning orchestration, verifying Git/attachments/processes, creating the same-named linked checkout through approved Git operations, then using attach_worktree (both returned attached). No source main code was changed. This supersedes the earlier pending-creation snapshot.

## B07: reconciliation async lifecycle

Reproduced in actual Edge: start a delayed demo, import/reconcile real files, then fail the old demo. The old failure overwrote the current success message. Demo failure now uses the same identity check as demo success; all current errors still report normally. Seven deterministic state scenarios pass, including obsolete file success/failure, encoding reset, file/demo cancellation in both directions and active demo failure recovery. All 20 Node tests, build and the original functional browser acceptance pass. CI now runs both browser suites; its new head has not yet been validated remotely. No public schema or financial behavior changed. ADR 0004 records the retained cancellation scopes and rejected store/wrapper alternatives.

## Current cross-repository evidence (supersedes older snapshots)

Reconcile 36d8839 passed Linux CI 46260072271 with 20 tests and both browser suites. QR 8ad1ddd passed Linux CI 46260603356 with 15 tests, repeat-build/HTTP contracts and served/offline business/state suites. Split 64584b5 passed Linux CI 46260837676 with 26 tests, business/state checks and all 56 strict visual comparisons. All candidates remain draft/unmerged; production deployment was skipped. Three actual stale-completion bugs were reproduced and fixed, and QR stale-output publication was reproduced and fixed in independent commits.

The current requirement/concern matrix is docs/governance-acceptance.md; the maintained task pool is docs/governance-backlog.md. Next independent work is actual packed-consumer execution and targeted readability review. Independent peer review, final acceptance and integration are still pending. The full goal remains active.

## B10: actual packed-consumer acceptance

New test/package.test.js packs the actual nine-file archive, installs it offline into an isolated temporary consumer with development dependencies omitted, asserts only the intended runtime package is installed, checks the npm command shim, imports the public package by name and executes installed CLI help/reconciliation. Signed refund money handling and sample reconciliation/export results are checked through the installed API. All 21 Node tests pass locally. The matching split test packs seven files and verifies installed JSON/CSV/file CLI outputs and the public calculation API; all 27 split tests pass locally. No npm publication or runtime dependency was added. New Linux CI heads are pending.

## B11: reconciliation classification readability

The five-way nested status ternary was the main observed reconciliation classification hotspot. It now states duplicate/missing-side/equal-amount precedence as explicit branches, uses business/payment group names and expands result-row construction. No extra abstraction or module was introduced and no matching, refund, duplicate or difference semantics changed. All 21 Node tests (including 50,000 records and isolated packed consumers), build and both business/state browser suites pass locally. This batch's Linux CI is pending. The actual packed-consumer batch 7759461 already passed Linux CI 46261378829; split b12345e passed Linux CI 46261392524 with 27 tests and all browser/strict-style gates.

## Status-label consumer migration

Final caller inspection found filter option labels still duplicated core labels in HTML. The five domain status options now read the existing labels authority; only the browser's presentation order is explicit in app. The old status option markup is deleted, original default/order/titles are preserved, and browser acceptance checks both the independent public order/labels and completeness against the domain status set. All 21 Node tests, build, functional browser and controlled state suites pass locally. No additional metadata abstraction or public export was introduced. Classification commit cd896eb passed Linux CI 46261776966; this final consumer migration needs its own CI run.

## Independent review remediation

Authorized read-only independent review returned one reconcile verification gap: the consumer test bypassed the installed command shim. Both reconcile/split tests now execute actual installed commands via offline npm exec. Two other reviews found AST policy gaps; all three domain guards now reject image/file/canvas globals, and both CLI guards reject node:module loader factories that hide dependency edges. Negative fixtures were added. All 23 reconcile tests pass locally; no runtime/data contract changed in this batch. Initial review and remediation are recorded in docs/governance-review.md; independent follow-up and new CI remain pending.

## Final cross-repository acceptance

All B01-B11 high-value tasks in the maintained pool are now implemented and verified in isolated committed worktrees. Three authorized independent read-only reviewers found five actionable validation/lifecycle issues; every finding was repaired and independently confirmed closed. Full original-scope acceptance is documented in docs/governance-acceptance.md; review scopes and counterexamples are in docs/governance-review.md. No further warranted safe implementation task remains in the current pool.

Final reviewed code heads and successful Linux CI: reconcile b5135d8 / 46263094325 (23 tests), QR 3773e4e / 46263152997 (17), split 7eef6e1 / 46263114612 (30). Total 70 Node tests pass locally and remotely. Browser acceptance includes seven reconcile/five split/nine QR controlled state scenarios, served and standalone QR editions, real installed CLI commands and all 56 strict Linux style comparisons. Windows Edge functional/state checks pass; its strict screenshot capture stability remains unproven and is not reported as a visual pass.

Original main checkouts remain clean at 3115801, c69a2a9 and 8c1cd51. Draft PRs remain unmerged. The user explicitly authorized read-only independent review and excluded merging/publication; the deliverable is the verified isolated code and draft PRs. No production deployment, npm publication or user-data migration occurred. Later documentation-only CI is separate from the code-head evidence above.

## Final handoff map clarification (2026-11-30)

Live verification confirmed all three final draft heads remain unmerged, clean and aligned with their remote branches; latest CI passed at b7b2ecb / 46263464826, 3bbfa42 / 46263517803 and 9c2b678 / 46263530765. Original main checkouts remain unchanged. The central ARCHITECTURE.md still mixed baseline descriptions with current ownership (notably QR PDF ownership). It now describes the current domain/image/poster/document graph, correct transient state owners and resolved baseline findings; historical chronology remains in PROGRESS.md and CI totals stay authoritative in the acceptance ledger. This documentation-only correction changes no runtime contract and requires no new behavioral tests.
