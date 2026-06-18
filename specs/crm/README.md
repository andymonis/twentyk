# CRM Spec Set

- Requirement source: `/requirements/crm.md`
- App name: `crm`
- Status: Draft spec set for implementation planning

## Summary

This spec set translates the CRM requirement into incremental, machine-focused implementation slices for a mobile-first, local-only customer record app. The plan assumes plain HTML, CSS, and JavaScript under the repository size and offline guardrails.

## Files In This Set

1. `01-overview.md` — scope, constraints, and planning anchors
2. `02-states.md` — user-visible states, transitions, and edge cases
3. `03-slices.md` — tracer-bullet implementation slices with validation
4. `04-file-targets.md` — expected files and storage touchpoints per slice

## Recommended Build Sequence

1. App shell and header chrome
2. Customer data model and persistence
3. Customer list and empty state
4. Customer detail and edit flow
5. Customer creation and duplicate prevention
6. Search by name
7. Delete flow, mobile polish, and final verification

## Key Constraints

- Keep built CRM output at or under the 20 KB raw budget.
- App must work offline with no network dependency.
- Use plain HTML, CSS, and JavaScript only.
- Persist locally on device with localStorage unless the spec explicitly changes that.
- Do not add service workers, accounts, sync, analytics, or third-party CDN assets.

## Assumptions

- Delete is a clear user-triggered action with no confirmation dialog.
- Duplicate detection uses exact customer name matching for v1.
- The CRM header should align visually with spreadsheet and wordprocessor chrome.
- The approved UX baseline is prototype option A, using a grayscale palette.

## Risks To Track

- Duplicate-by-name may block legitimate customers with the same name.
- Local-only storage means clearing browser data loses records.
- Delete-without-confirm can remove records quickly if the action is placed poorly.