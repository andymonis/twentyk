---
name: to-code
description: Implements one spec at a time into working code, including refactors when newer specs override earlier ones. Use when a user wants to build a feature from a spec file, continue to the next spec in order, or validate and mark implementation progress in a spec folder.
argument-hint: Provide a spec file path, spec name, or say "next step" for the next pending spec.
---

# To Code

Implements a complete solution for one spec at a time, then validates it and updates implementation status so work can continue with a simple "next step".

## Inputs

- A spec file path
- A spec name resolvable under `/specs/`
- Or `next step` to continue with the next pending spec in order

## Procedure

1. **Resolve the target spec**
   - Find the requested spec file.
   - If the user says `next step`, read the spec folder status file and pick the first pending spec in order.
   - Read the spec folder `README.md` and the target spec before editing code.

2. **Load implementation context**
   - Read `copilot-instructions.md` and any referenced docs that constrain implementation.
   - Read earlier completed specs in the same spec folder when they affect the current spec.
   - Read existing code at the target file paths before making changes.

3. **Implement only the target slice**
   - Build the full solution required by the target spec, not a placeholder.
   - Create, update, move, or delete code as needed.
   - If the target spec overrides earlier behavior, refactor the existing code to match the newer spec.
   - Do not start later specs early unless the target spec explicitly requires shared groundwork.

4. **Validate before moving on**
   - Run the narrowest relevant validation first.
   - For app work in this repo, prefer `npm run build`, `npm run size`, or `npm run check` as appropriate.
   - If validation fails, repair the same slice and re-run the same validation.

5. **Update implementation status**
   - Create or update `/specs/<app>/STATUS.md` using the status template.
   - Mark the current spec as `DONE` only after validation passes.
   - Record the validation command and any follow-up note.
   - If blocked, mark the spec `BLOCKED` with the reason instead of silently stopping.

6. **Report the next step**
   - Tell the user what was implemented.
   - State which spec is next in order, if one exists.

## Rules

- Implement one spec at a time, in order.
- Code may be created, updated, refactored, or deleted when the spec requires it.
- A newer spec may override an older one; prefer the newer spec when conflicts exist.
- Do not claim completion without running validation.
- Keep changes aligned with the current spec folder and repository guardrails.
- Persist progress in `STATUS.md` so `next step` is deterministic.

## Status File

Use `/specs/<app>/STATUS.md` with the format in [status-template.md](./assets/status-template.md).

Status values:
- `PENDING`
- `IN_PROGRESS`
- `DONE`
- `BLOCKED`

## Output Expectations

- Complete code for the target spec
- Validation results
- Updated `STATUS.md`
- A clear next spec suggestion when more work remains