# Spec Implementation Status

- App: `<app-name>`
- Last Updated: `YYYY-MM-DD`

## Spec Order

1. `<spec-file>` - `PENDING`
2. `<spec-file>` - `PENDING`
3. `<spec-file>` - `PENDING`

## Current Notes

- `<spec-file>`: validation command, short result, or blocker

## Next Step Rule

- `next step` means: pick the first spec in order with status `PENDING`.
- If a spec is `IN_PROGRESS`, resume that spec before starting a new one.
- Only mark `DONE` after the relevant validation passes.