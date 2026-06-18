# Spec Set Template

Default output path: `/specs/<app-name>/`

## README.md

- Requirement source
- App name / slug
- One-paragraph summary
- Ordered list of spec files
- Recommended build sequence
- Open assumptions and risks

## 01-overview.md

- Problem summary
- V1 goal
- In scope
- Out of scope
- Constraints from `copilot-instructions.md`
- Stack and data rules that affect implementation
- Acceptance criteria summary

## 02-states.md

- Primary user states
- Entry and exit conditions per state
- State transitions
- Empty, loading, error, and destructive-action behavior when relevant
- Edge cases from the requirement
- Notes on mobile/desktop differences when relevant

## 03-slices.md

Each slice should include:

- Slice name
- Goal
- Scope included
- Scope excluded
- Dependencies on earlier slices
- Exit criteria
- Validation steps
- Risks or assumptions

Prefer tracer-bullet slices such as:

1. App shell / route / layout
2. Core data model and in-memory behavior
3. Primary list or overview workflow
4. Primary detail or editor workflow
5. Search / filtering / navigation behavior
6. Cleanup, edge cases, polish

## 04-file-targets.md

For each slice, list:

- Files to create
- Files to modify
- Shared utilities to reuse
- Data shape or storage touchpoints
- Notes about keeping size small or logic deduplicated

Use exact repository paths whenever they can be known.

## Writing Style

- Prefer bullets over prose blocks.
- Keep requirements testable and implementation-facing.
- Avoid vague phrases like "support seamlessly" or "handle appropriately".
- If a behavior matters, name the trigger, state change, and observable result.