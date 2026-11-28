# ADR 0003: Domain-owned mapping-field contract

Options: leave UI labels/requiredness and core alias/validation lists separate; add a schema framework; or put existing immutable metadata in the existing core module. Choose the last: no runtime dependency or new wrapper module is needed.

The browser derives its labels, required-field placeholders and mapping keys from mappingFields. Core guessing and validation use the same requiredness/alias source; CLI is migrated through its existing guessMapping and reconcile calls. All callers were migrated and the old UI map removed.

Deletion test: removing the metadata would spread alias, requiredness and labels back across UI/domain. Money semantics and grouping remain separate algorithms, not a generic schema plugin system. Existing exports stay available; mappingFields is additive. Independent contract tests preserve identifiers, alias priority and immutability; real browser flows preserve form behavior.
