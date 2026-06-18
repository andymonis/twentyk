---
name: to-spec
description: Turn a requirement into machine-focused implementation specs split into incremental, verifiable slices under /specs. Use when a requirement is ready for planning, when an agent needs implementation-ready specs, or when the user asks to convert requirements into file-targeted slices, states, and build steps.
argument-hint: Provide a requirement path, requirement name, or feature name.
---

# To Spec

Converts a requirement into implementation-ready specs for agents, then writes them to `/specs/<app-name>/`.

## Inputs

- A requirement path, requirement name, or feature name
- Optional constraints from the user

## Procedure

1. **Resolve the requirement**
   - Find the requirement in `/requirements/` if only a name is given.
   - Read the requirement fully before drafting specs.

2. **Load planning context**
   - Read `/copilot-instructions.md` and follow any referenced documents needed for planning.
   - At minimum, load stack and data guidance when those references exist.
   - Read nearby docs or app files only when they materially affect file targets, states, or slice boundaries.

3. **Extract planning anchors**
   - Identify the app name or infer a slug.
   - Extract scope, non-goals, acceptance criteria, key scenarios, domain rules, and NFRs.
   - Convert vague UI or behavior language into explicit states and transitions.

4. **Design the spec set**
   - Write specs under `/specs/<app-name>/`.
   - Split the output into a sensible incremental plan, not one large file.
   - Prefer this default file set unless the feature clearly needs a different split:
     - `README.md` — map of the spec set and build order
     - `01-overview.md` — goals, scope, constraints, out-of-scope
     - `02-states.md` — user-visible states, transitions, edge cases
     - `03-slices.md` — vertical slices with exit criteria and validation steps
     - `04-file-targets.md` — expected files to create or modify per slice

5. **Write for agent execution**
   - Keep language concrete, terse, and testable.
   - Name file targets explicitly.
   - For each slice, state what is implemented, what stays out of scope, and how to verify it.
   - Favor small tracer-bullet slices that can be built and checked independently.
   - Call out size, offline, privacy, and shared-utility constraints when relevant.

6. **Confirm and save**
   - Present the spec set summary.
   - On approval, write the files into `/specs/<app-name>/`.

## Rules

- Specs are for machines first: explicit file targets, states, slices, and checks.
- Do not start implementation code; this skill only produces specs.
- Follow `copilot-instructions.md` and referenced docs before inventing structure.
- Keep each slice independently buildable or reviewable.
- Mark unknowns, risks, and deferred scope directly instead of hand-waving.
- If the requirement is underspecified, make one reasonable assumption, state it, and proceed.

## Output Shape

See [spec-set-template.md](./assets/spec-set-template.md) for the default structure and field expectations.