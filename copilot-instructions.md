# Copilot Instructions

## Purpose
This repository builds a suite of tiny, functional HTML apps that run locally and share lightweight utilities.

## Non-Negotiable Guardrails
- Keep each app at or under 20 KB raw built output.
- Enforce the size rule with `npm run check` before finalizing work.
- Every app must work offline with no network dependency.
- Do not add third-party scripts loaded from CDNs.
- Do not add analytics, tracking, or background network calls.

## Stack and Architecture
- /architecture/stack.md defines the tech stack and project structure.

## Feature and Scope Discipline
- Prioritize core functionality over optional features.
- Keep v1 features small and explicit in `specs/<app>/` before implementation.
- For significant UI or behavior changes, update design docs in `design/<app>/` first.
- Mark non-v1 ideas as out of scope instead of partially implementing them.

## Data, Privacy, and Security
- /architecture/data.md defines data handling and privacy principles.

## Implementation Preferences
- Optimize for byte size, clarity, and maintainability.
- Reuse existing utilities before adding new helpers.
- Avoid duplicate logic across apps.
- Keep CSS and JS compact but readable.

## Quality Gates
- Run `npm run build` for build validation.
- Run `npm run size` to verify per-app budget.
- Run `npm run check` before considering work complete.
- If a change affects requirements, update the corresponding spec and design docs in the same change.

## Copilot Working Rules
- Lead with implementation output for technical tasks.
- If a request is ambiguous, make one reasonable assumption, state it briefly, and proceed.
- Flag risks or requirement violations directly.
- Do not start app code for a new feature until the relevant design/spec is reviewed when requested.
