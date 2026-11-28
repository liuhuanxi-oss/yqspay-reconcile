# Governance task pool

- B01 [implemented and verified; peer review/integration pending, reconcile]: canonical publish manifest; migrate build and serve, test dependency closure/private-file exclusion, commit after review.
- B02 [implemented/verified in QR draft PR #1; peer review/integration pending]: central print specification, channel/text constraints and DPI; derive UI options from it; retain existing exports with real consumers.
- B03 [implemented/verified in QR draft PR #1; peer review/integration pending]: separate QR image processing from poster/document rendering after proving import/caller graph; remove old implementations and add layer/cycle guards.
- B04 [queued, split]: audit copied stylesheet ownership and overlapping selectors; remove only unused styles with browser visual/functional baselines.
- B05 [queued, split]: migrate duplicate asset authority using B01 evidence; do not create a cross-repository package without demonstrated benefit.
- B06 [reconcile and QR runtime guards implemented/verified; split queued]: machine checks for pure domain modules, import boundaries/cycles, asset dependencies and preserved public contracts.
- B07 [queued, all]: inspect form/async state ownership, invalidation and import/export lifecycle for derived-state duplication; preserve demo vs real separation.
- B08 [queued, all]: review configuration, errors, logs, launchers, build/output reproducibility and browser CI gaps. Explicitly classify absent backend/auth/cache as not applicable.
- B09 [queued, all]: requirement-by-requirement final audit; no claim of completion from passing a subset of tests.

Pending decisions: monorepo consolidation, public API/CLI breaking changes and payment-platform behavior changes require product/contract review. These do not block independent safe cleanup.
