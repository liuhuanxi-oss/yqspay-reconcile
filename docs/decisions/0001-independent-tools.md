# ADR 0001: Preserve independent distributable tools

Status: accepted for safe governance; 2026-11-28.

Considered: merge into a monorepo and shared package; duplicate all infrastructure indefinitely; preserve separate repositories and remove duplication within each responsibility boundary.

Decision: keep existing independent packaging/deployment contracts. First establish one static asset manifest per buildless tool. Cross-repository similarities alone do not justify shared runtime dependencies. Signed reconciliation amounts and nonnegative split allocations remain distinct business concepts.

Deletion test: deleting the manifest would force build and serve to synchronize duplicate allowlists again; it therefore encapsulates a real consistency boundary. No forwarding framework or generic plugin registry is introduced.

Migration: replace both existing lists in one batch, preserve all paths/MIME types, exercise real server and generated distribution, and add tests to existing npm test/CI. QR rendering responsibility separation is a separate future decision, not bundled into this infrastructure change.
