# Specs

## Scope

This folder defines the implementation-ready SDD for the spreadsheet V1 app in the 20k project. The scope covers a fixed 10 x 100 single-sheet spreadsheet with minimal formula support, deterministic recalculation behavior, and local persistence.

## File map

- [01-problem-and-goals.md](01-problem-and-goals.md)
- [02-requirements.md](02-requirements.md)
- [03-design-and-architecture.md](03-design-and-architecture.md)
- [04-delivery-plan.md](04-delivery-plan.md)
- [05-risks-and-open-questions.md](05-risks-and-open-questions.md)

Supporting input:

- [00-spreadsheet-v1-behavior-freeze.md](00-spreadsheet-v1-behavior-freeze.md)

## Last decision snapshot

- Grid boundary locked to 10 columns (A-J) x 100 rows (1-100).
- Formula surface locked to SUM, AVG, +, -, *, / with refs and ranges.
- Empty-cell and error semantics are explicitly frozen (#REF!, #CYCLE!, #VALUE!, #DIV/0!).
- Recalculation triggers locked to commit, paste, clear/delete, and load hydration.
- Persistence locked to versioned localStorage for V1; IndexedDB deferred to V2.
