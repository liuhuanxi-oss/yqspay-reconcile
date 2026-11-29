# Independent review and remediation ledger

The user explicitly authorized three read-only review sub-agents and excluded merging/publication. Reviewers inspected separate repositories, did not edit files or contact external reviewers, and returned evidence independently of the implementation pass. Automated CI is recorded separately.

## Initial review

| Repository / reviewed head | Reviewer checks | Findings |
| --- | --- | --- |
| reconcile / a2de0a5 | 18 focused read-only core/architecture tests; 100 baseline/current result/CSV/error comparisons, mapping probes and CLI help | P2: installed package test verified shim existence but bypassed it with a hard-coded Node script path |
| QR / babb60e | 15 focused read-only tests; migrated function body comparison, named-export identity, in-memory bundle comparison and saved A4 PNG equality | P2: domain API guard missed image/file/canvas globals; P3 baseline-existing: pending real-upload failure could overwrite an already completed demo's preview status |
| split / b12345e | 24 read-only tests; 3,719 baseline/current result/CSV/error comparisons | P2: stylesheet declaration keys treated a full selector list as one selector, missing overlaps/order changes; P2: CLI could use node:module/createRequire to bypass its declared dependency direction |

No reviewer identified a new funds-calculation, result-schema, QR-payload or export-contract regression. Focused review checks do not replace the complete Windows/Linux/browser/offline suites.

## Remediation submitted for independent follow-up

1. Actual command: both package tests invoke the installed command through offline npm exec, preserving Windows/POSIX command-shim handling. Hard-coded installed bin-script shortcuts are removed. Public module imports remain separately checked.
2. Platform policy: all three guards reject browser image/file/canvas references, including createImageBitmap/Image/FileReader/OffscreenCanvas, with negative fixtures. These are explicit development rules, not an exhaustive security/purity sandbox.
3. Static dependency policy: both CLI repositories reject node:module loader-factory imports (named, namespace and dynamic forms); local runtime dependencies must use literal ES module imports so ownership and cycle checks see them.
4. Stylesheet policy: declaration authority keys are generated per top-level AST selector. Overlapping lists, reordered lists and leading whitespace have negative fixtures; responsive and :is selector contexts remain independent.
5. Preview status: a current upload retains its specific error on its own slot, but can replace the shared preview status only in real mode when that slot is needed by the current layout. Deterministic real-upload-to-demo and pending-second-upload-to-single-layout failures reproduced the old defect and pass after the repair.

Local results after remediation: reconcile 23 Node tests; split 30; QR 17 plus served business/state acceptance and nine controlled state scenarios. The QR offline state recheck and independent follow-ups are in progress. New source/test heads need full Linux CI before final acceptance. No merge/publication is authorized.

## Follow-up closure and final evidence

The same three independent reviewers inspected the repairs and reported no new concrete issue. Reconcile's reviewer confirmed the real npm-exec command path closes its P2 and independently passed 8 architecture tests. QR's reviewer confirmed both guard and preview-message findings are closed, passing 8 architecture tests and syntax checks. Split's reviewer confirmed the selector-list and loader findings are closed, and independently passed 12 nonwriting tests including additional default/re-export/dynamic loader counterexamples. Reviewers did not rerun full mutating package/browser builds; those are verified separately below.

Final code CI passed: reconcile b5135d8 / run 46263094325 (23 Node tests plus business/state browser); QR 3773e4e / run 46263152997 (17 Node tests plus served/offline business and nine-state-scenario checks); split 7eef6e1 / run 46263114612 (30 Node tests, business/state and all 56 strict style comparisons). All 70 Node tests also passed locally on Windows. The QR offline state recheck passed locally. All five initial findings are closed with no remaining actionable finding reported. Review agents were closed after their follow-up reports.

No merge, npm publication, external review request/comment or production deployment occurred. These reports are independent read-only sub-agent review, not human GitHub approval.
