---
name: to-requirement
description: 'Capture and document a new software requirement via guided interview. Use when: creating a new requirement, documenting a feature request, writing a requirement document, capturing requirements, starting requirement analysis, defining acceptance criteria, new requirement, requirement template.'
argument-hint: 'Describe the feature or problem briefly, or leave blank to start fresh'
---

# To Requirement

Guides creation of a structured requirement document through a short interview, then writes the result to `/requirements/`.

## Procedure

1. **Load template** — Use the field structure from [requirement-template.md](./assets/requirement-template.md).

2. **First pass** — Ask the user to answer each section briefly. One question at a time. Accept partial or vague answers; do not block on empty fields.

3. **Follow up** — For sections that are empty, vague, or inconsistent: ask one targeted follow-up question. Do not ask multiple questions simultaneously.

4. **Draft** — Fill the template using all collected answers. Infer reasonable defaults for minor gaps. Set `Created Date` and `Last Updated` to today's date. Generate `Requirement ID` as `REQ-<YYYYMMDD>-<3-digit-sequence>` (e.g. `REQ-20260617-001`).

5. **Confirm and save** — Present the draft. On approval, write to `/requirements/<slug>.md` where `<slug>` is a kebab-case version of the title.

## Rules

- Ask one question at a time.
- Do not require every field to be complete before moving forward.
- Keep language concise and outcome-focused.
- Status is always `DRAFT` on creation.
