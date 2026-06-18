# CRM States

## State Model Summary

The CRM app is a local-first single-user app with a list-detail workflow. The primary state machine centers on customer collection state, selected customer state, editor mode, search mode, and persistence state.

## State: App Boot

- Entry condition: user opens `crm` app.
- Reads localStorage for customer records and any stored view context.
- Exit to `Empty List` if no records exist.
- Exit to `List With Selection` if records exist.

## State: Empty List

- Visible when there are no customer records.
- Shows header, empty-state copy, and clear create action.
- Search control may be hidden or disabled.
- Exit to `Create Customer` when user chooses to add the first customer.

## State: List With Selection

- Visible when one or more customers exist.
- Shows full customer list.
- Shows one selected customer in the detail pane or detail section.
- Exit to `Search Active` when search input becomes non-empty.
- Exit to `Create Customer` when user starts a new record.
- Exit to `Edit Customer` when user edits the selected record.
- Exit to `Delete Customer` when user triggers delete.

## State: Search Active

- Entered when search input contains text.
- Filters customer list by name match.
- If matching records exist, keep or move selection to the first visible record.
- If no matches exist, show a no-results state and no active detail selection.
- Exit to `List With Selection` when search input is cleared.

## State: No Search Results

- Visible inside search mode when no customer names match the query.
- Shows empty-results copy and action to clear search.
- Exit to `Search Active` when query changes and results appear.
- Exit to `List With Selection` when search clears.

## State: Create Customer

- Entered from `Empty List` or `List With Selection`.
- Shows blank or default form fields for name, email, phone, handle, and notes.
- Name is the only required field for a valid record.
- Missing email, phone, handle, or notes do not block save.
- Exit to `Duplicate Name Rejected` if save uses an exact existing name.
- Exit to `List With Selection` after successful save, with new customer selected.
- Exit to previous list state if user cancels before saving.

## State: Edit Customer

- Entered when user edits the selected customer.
- Prefills existing customer fields.
- Save persists updates locally.
- Renaming to an exact existing customer name exits to `Duplicate Name Rejected`.
- Exit to `List With Selection` after save.
- Exit to `List With Selection` on cancel with no change.

## State: Duplicate Name Rejected

- Trigger: create or edit attempts to save an exact existing customer name.
- Shows inline error or visible message near the name field.
- Keeps user in create or edit mode.
- Exit back to `Create Customer` or `Edit Customer` once the name changes to a unique value.

## State: Delete Customer

- Trigger: user presses a visible delete action for the selected customer.
- Delete occurs immediately with no confirmation dialog.
- If additional customers remain, select the next available record and return to `List With Selection`.
- If no customers remain, exit to `Empty List`.

## State: Persisted After Reload

- Trigger: app reload after prior saves.
- Previously saved records reappear from localStorage.
- Search query does not need to persist unless implementation remains under budget and stays simple.
- Selected record persistence is optional unless it materially improves the list-detail flow without adding complexity.

## Edge Cases

- Missing details are valid.
- Empty name is invalid for saved records.
- Two different customers with the same exact name are blocked in v1.
- Delete on the final remaining record returns to `Empty List`.
- Search with one result should show that record directly.
- Search with zero results should not show stale customer detail content.

## Mobile And Desktop Behavior

- Phone: prioritize readable list-detail flow with large tap targets and stable header.
- Desktop: may show wider split view using the same state model.
- Header behavior should stay consistent across viewports.

## State Transitions

- `App Boot` -> `Empty List`
- `App Boot` -> `List With Selection`
- `Empty List` -> `Create Customer`
- `Create Customer` -> `Duplicate Name Rejected`
- `Create Customer` -> `List With Selection`
- `List With Selection` -> `Search Active`
- `Search Active` -> `No Search Results`
- `Search Active` -> `List With Selection`
- `List With Selection` -> `Edit Customer`
- `Edit Customer` -> `Duplicate Name Rejected`
- `Edit Customer` -> `List With Selection`
- `List With Selection` -> `Delete Customer`
- `Delete Customer` -> `List With Selection`
- `Delete Customer` -> `Empty List`