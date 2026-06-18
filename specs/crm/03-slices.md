# CRM Slices

## Slice 1: App Shell And Header

- Goal: create the CRM page shell and approved Pocket Desk header chrome.
- Included:
  - Base `index.html` structure
  - Header layout aligned with spreadsheet or wordprocessor style
  - Main list and detail regions
  - Empty placeholder containers for later rendering
- Excluded:
  - Persistence
  - Create, edit, search, and delete behavior
- Depends on: none
- Exit criteria:
  - App renders a grayscale shell with header, list region, and detail region.
  - Layout is readable on phone and desktop widths.
- Validation:
  - `npm run build`
  - Visual check in browser at narrow and wide widths
- Risks or assumptions:
  - Keep layout simple enough to preserve size budget.

## Slice 2: Customer Data Model And Local Persistence

- Goal: define customer record structure and localStorage persistence.
- Included:
  - In-memory CRM state
  - LocalStorage load and save helpers
  - Default empty collection handling
  - Record identifiers and duplicate-name check support
- Excluded:
  - Full UI editing
  - Search UI
- Depends on: Slice 1
- Exit criteria:
  - App initializes from empty or saved local data.
  - Saving the customer collection persists after reload.
- Validation:
  - `npm run build`
  - Manual reload check after seeding sample records
- Risks or assumptions:
  - Keep storage shape small and stable.

## Slice 3: Customer List And Empty State

- Goal: render all customers and support empty state.
- Included:
  - Customer list rendering
  - Empty-state copy and create entry point
  - Selected customer tracking in the list
- Excluded:
  - Full edit form
  - Search filtering
- Depends on: Slice 2
- Exit criteria:
  - Empty state appears when no records exist.
  - Existing records render in the list.
  - Selecting a record updates the active detail target.
- Validation:
  - `npm run build`
  - Manual list selection check with sample records
- Risks or assumptions:
  - List density must remain touch-friendly on phone.

## Slice 4: Customer Detail View And Edit Flow

- Goal: show customer details and allow record editing.
- Included:
  - Detail pane rendering
  - Editable fields for name, email, phone, handle, notes
  - Save and cancel behavior
  - Missing-details-allowed behavior
- Excluded:
  - Create flow
  - Search
  - Delete action
- Depends on: Slice 3
- Exit criteria:
  - Selected customer details display correctly.
  - Changes save and remain after reload.
  - Missing non-name fields do not block save.
- Validation:
  - `npm run build`
  - Manual edit and reload check
- Risks or assumptions:
  - Editing mode should not duplicate too much layout logic.

## Slice 5: Customer Creation And Duplicate Prevention

- Goal: create new customers and block duplicate names.
- Included:
  - New customer action
  - Blank create form using the same field structure as edit
  - Exact-name duplicate validation
  - Auto-selection of newly created customer after save
- Excluded:
  - Search filtering
  - Delete behavior
- Depends on: Slice 4
- Exit criteria:
  - User can create a valid customer.
  - Duplicate name save is blocked with visible feedback.
  - New customer appears in the list and detail view after save.
- Validation:
  - `npm run build`
  - Manual create and duplicate-attempt check
- Risks or assumptions:
  - Duplicate comparison should stay exact for v1 to avoid hidden normalization scope.

## Slice 6: Search By Name

- Goal: filter the customer list by customer name.
- Included:
  - Search input in header or list region
  - Name-based filtering only
  - No-results state
  - Selection behavior during filtered views
- Excluded:
  - Search across notes or non-name fields
  - Advanced filtering
- Depends on: Slice 5
- Exit criteria:
  - Name query filters the visible list.
  - Clearing the query restores the full list.
  - No-results state appears when nothing matches.
- Validation:
  - `npm run build`
  - Manual search and clear-search check
- Risks or assumptions:
  - Search state should not leave stale detail content visible for zero matches.

## Slice 7: Delete Flow, Mobile Polish, And Final Validation

- Goal: finish destructive behavior, mobile polish, and validation against the requirement.
- Included:
  - Visible delete action with no confirmation dialog
  - Post-delete selection behavior
  - Final mobile spacing and tap-target adjustments
  - Final grayscale polish consistent with approved prototype direction
  - Requirement-level validation pass
- Excluded:
  - Backup, restore, sync, export, or deferred features
- Depends on: Slice 6
- Exit criteria:
  - Delete immediately removes the selected record.
  - Deleting the final record returns to empty state.
  - Phone layout is usable without breaking desktop.
  - App passes build and size checks.
- Validation:
  - `npm run build`
  - `npm run size`
  - `npm run check`
  - Manual create, edit, search, delete, reload walkthrough
- Risks or assumptions:
  - Visual polish must stay within size budget.

## Delivery Sequence

1. Slice 1
2. Slice 2
3. Slice 3
4. Slice 4
5. Slice 5
6. Slice 6
7. Slice 7