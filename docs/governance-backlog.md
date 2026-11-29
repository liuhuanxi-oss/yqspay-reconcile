# Governance task pool

- B01 [implemented and verified; peer review/integration pending, reconcile]: canonical publish manifest; migrate build and serve, test dependency closure/private-file exclusion, commit after review.
- B02 [implemented/verified in QR draft PR #1; peer review/integration pending]: central print specification, channel/text constraints and DPI; derive UI options from it; retain existing exports with real consumers.
- B03 [implemented/verified in QR draft PR #1; peer review/integration pending]: separate QR image processing from poster/document rendering after proving import/caller graph; remove old implementations and add layer/cycle guards.
- B04 [implemented/verified in split draft PR #1; peer review/integration pending]: canonical active stylesheet; removed 34 foreign rules and seven shadowed declarations; 56 strict computed-style/geometry/pixel comparisons pass in Linux Chromium. Windows Edge screenshot stability remains unproven.
- B05 [implemented/verified in split draft PR #1; peer review/integration pending]: canonical asset/MIME authority, migrated build/serve, stale-output exclusion and independent real HTTP/distribution checks.
- B06 [implemented/verified in all three drafts; peer review/integration pending]: AST ownership, domain/platform and adapter/layer boundaries, resolved imports/re-exports and cycle guards, with negative fixtures.
- B07 [implemented/verified in all three drafts; peer review/integration pending]: canonical reconcile mapping fields and split-rule metadata; explicit state owners and cancellation scopes; fixed three browser-reproduced obsolete-completion defects. Seven reconcile, five split and seven QR controlled state scenarios pass; QR demo vs real isolation retained.
- B08 [implementation/source audit and automated checks complete for current boundaries; peer review/integration pending]: all three builds exclude stale output; QR has exact repeat-build checks and one output/MIME authority. CI runs functional/state browser suites, QR served/offline editions and split strict style comparisons. Runtime backend/auth/cache categories are not applicable. Actual packed-consumer tests pass locally in reconcile/split; see B10 and governance-acceptance.md.
- B09 [in progress]: requirement-by-requirement audit recorded in governance-acceptance.md. Independent peer review, final cross-repository acceptance and integration are not complete. Do not infer full-goal success from green CI.

Remaining independent work:

- B10 [implemented/locally verified; new CI heads pending]: actual packed reconcile/split archives install offline in isolated consumer directories with development dependencies omitted. Tests assert exact package contents, installed command shims, public module results and installed CLI examples. Reconcile 21 tests and split 27 tests pass. No npm publication occurred.
- B11 [queued]: review remaining dense domain/UI hot spots for meaningful readability/ownership improvements; avoid mechanical whole-repository formatting or extra forwarding layers.
- Independent peer review of all three drafts is pending; automated source guards/CI are not peer review. No reviewer was requested or contacted.

Pending decisions: monorepo consolidation, public API/CLI breaking changes and payment-platform behavior changes require product/contract review. These do not block independent safe cleanup.
