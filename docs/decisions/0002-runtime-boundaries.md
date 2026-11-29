# ADR 0002: Enforce existing runtime ownership with AST checks

Status: implemented in the reconciliation worktree; peer review/integration pending.

Options considered: move working domain functions into multiple new directories; add a framework-wide lint/configuration stack; enforce the existing small import graph with a development-only JavaScript parser.

Decision: keep the public `src/core.js` API and CLI flags intact. Declare `core.js` as domain, `app.js` as browser adapter and `bin/reconcile.mjs` as CLI adapter. Only the CLI may import Node builtins. Platform adapters depend on domain, not each other; domain cannot reference reserved platform globals. All runtime modules need declared ownership; imports/re-exports must resolve and the graph must be acyclic.

`scripts/check-architecture.mjs` owns parsing and checking. Its exported audit function is used by tests and its CLI is `npm run check:architecture`. The real-project test is part of `npm test`, so existing CI executes the same authority after `npm ci`. Acorn is development-only and adds nothing to the browser/CLI runtime package.

Deletion test: removing this checker would discard the automated boundary/cycle guard. Adding wrapper directories would not encapsulate additional business complexity, so no production modules are moved in this batch.

Limits: this is an architecture lint for statically visible imports and reserved identifiers, not an exhaustive proof of purity or a security sandbox. Tests include negative fixtures, comments/data-property false-positive checks, browser/CLI separation and actual project scanning. Public-asset closure remains independently verified by real HTTP/build tests.

## Independent review follow-up

Runtime CLI dependencies must use literal ES module imports. node:module loader factories are prohibited: otherwise createRequire could hide cross-adapter or cyclic edges from the source graph. Browser image/file/canvas globals are explicitly reserved in the domain policy. Negative fixtures cover both findings; this remains an enforceable development boundary, not a security sandbox.
