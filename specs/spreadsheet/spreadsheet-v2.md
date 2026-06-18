# Spreadsheet V2 Execution Plan

## Product Summary

Extend the V1 spreadsheet with multi-sheet support and an integrated formula bar. A sticky toolbar at the top provides:
- **Formula bar:** For editing cell values and formulas (shows raw formula for `=...` cells, plain value for text)
- **Sheet name display:** Current active sheet name
- **Sheet manager button:** Dropdown menu to view, create, load, or delete sheets

All sheets are stored as separate localStorage entries (e.g., `spreadsheet_data_Sheet1`, `spreadsheet_data_Sheet2`). On first load, a default 'Sheet1' is auto-created. V1 data is migrated transparently to V2 format. All V1 features (grid interaction, formulas, keyboard navigation, dependency tracking) are preserved.

**Success criteria:**
- Toolbar sticky at top, responsive to scroll
- Formula bar syncs with cell selection and edits
- Sheet manager dropdown allows create/load/delete operations
- Multiple sheets persist independently in localStorage
- V1 backward compatibility: existing data loads and works in V2
- Size budget maintained: `npm run check` passes

---

## Vertical Slices (Tracer-Bullet Order)

### Slice 1: State Refactoring to Multi-Sheet Architecture
**Goal:** Refactor global state to support multiple sheets without changing visible behavior or grid functionality.

**Deliverables:**
- Refactor `state` object to track multiple sheets: `state.sheets = { 'Sheet1': { grid, formulas, dependents }, ... }`
- Add `state.activeSheet` to track current sheet name
- Update all grid accessors (getCellValue, setCellValue, formula evaluation) to use `state.sheets[state.activeSheet]`
- Update localStorage save/load functions to use per-sheet keys (`spreadsheet_data_Sheet1`, `spreadsheet_data_Sheet2`, etc.)
- Add migration logic: on first load, detect V1 keys (`spreadsheet_grid`, `spreadsheet_formulas`), wrap in 'Sheet1', save to V2 format, delete V1 keys
- Create `createNewSheet(name)` helper that returns empty sheet structure: `{ grid, formulas, dependents }`
- Persist `spreadsheet_sheets` (array of sheet names) and `spreadsheet_active_sheet` (current sheet name)

**Implementation notes:**
- Keep all V1 formula evaluation code as-is; just redirect it to access `state.sheets[state.activeSheet]` instead of root-level `state.formulas` and `state.grid`
- Coordinate converters (`colIndexToLetter`, `cellAddressToCoords`, `coordsToCellAddress`) remain unchanged
- Dependency builder (`buildDependencyMap`) should work on current sheet: `buildDependencyMap(state.sheets[state.activeSheet])`
- On load: check V1 keys first, migrate if found; otherwise load from V2 keys or create 'Sheet1' if nothing exists
- Ensure app still renders grid and preserves V1 edit flow (click-to-edit, arrow keys, Tab navigation)

**Success check:**
- App loads with 'Sheet1' visible and grid renders
- Grid interaction unchanged from V1 (click to edit, arrow keys work, formulas recalculate)
- Data still persists on reload (now as `spreadsheet_data_Sheet1`)
- `npm run check` still passes (size unchanged, just restructured data)
- If V1 data exists, it loads as 'Sheet1' and works normally

---

### Slice 2: Toolbar UI Skeleton
**Goal:** Add sticky toolbar structure above the grid with placeholder sections for formula bar and sheet manager.

**Deliverables:**
- Add `<div id="toolbar" class="sticky-toolbar">` to `index.html` above grid container
- Toolbar sections:
  - Left: `<div class="toolbar-section toolbar-left"><span id="sheet-name">Sheet1</span></div>` (displays current sheet name)
  - Center: `<div class="toolbar-section toolbar-center"><input id="formula-bar" type="text" placeholder="fx" disabled /></div>` (formula bar, initially hidden/disabled)
  - Right: `<div class="toolbar-section toolbar-right"><button id="sheet-manager-btn">≡ Sheets</button></div>` (sheet manager button)
- Add CSS for `.sticky-toolbar`: sticky positioning (top: 0, z-index > grid), light background (e.g., #f9f9f9), border-bottom, padding, flex layout for three sections
- Add CSS for `.toolbar-section`: flex layout, alignment
- Grid container and toolbar should not overlap; adjust grid top margin or ensure toolbar height is accounted for

**Implementation notes:**
- Do not yet wire up functionality; this is pure markup and styling
- Formula bar input: start disabled (no event listeners); will be enabled in Slice 3
- Sheet manager button: start inert; will add click handler in Slice 4
- Keep toolbar styling minimal; integrate seamlessly with existing grid CSS

**Success check:**
- Toolbar renders above grid and stays at top when scrolling grid
- Sheet name displays 'Sheet1' (static for now)
- Formula bar input is visible but disabled
- Sheet manager button is visible and clickable (no action yet)
- Size budget check passes (minimal CSS/HTML added)

---

### Slice 3: Formula Bar Sync with Cell Selection and Editing
**Goal:** Make the formula bar reflect the selected/active cell, and allow editing via formula bar while keeping grid cell editor in sync.

**Deliverables:**
- On cell click (grid): populate formula bar with cell value or formula:
  - If cell starts with `=` (formula): display raw formula (e.g., `=SUM(A1:A5)`)
  - If cell is plain text: display cell value
  - Enable formula bar input and give it focus (optional; user can click to edit)
- On formula bar input:
  - User types: validate syntax (no evaluation yet)
  - User presses Enter: save value to active cell, trigger grid re-render, update dependents, save to localStorage
  - User presses Tab: save value, move focus to next cell (right), update formula bar to new cell
  - User presses Shift+Tab: save value, move focus to previous cell (left)
  - User presses Escape: cancel edit, re-sync formula bar to current cell value
- Sync grid cell editor ↔ formula bar:
  - If user edits cell via grid click-to-edit (active cell input), formula bar should update in real-time to reflect keystrokes
  - If user edits formula bar, grid cell display should update (debounced or on Enter)
- Keyboard parity: Tab, Shift+Tab in formula bar should match grid Tab behavior (move to next/prev cell)
- Formula bar disabled when no cell selected; enabled when cell is selected

**Implementation notes:**
- Reuse existing `getCellValue()` to populate formula bar
- Reuse existing `setCellValue()` logic to save from formula bar
- On cell selection change (via grid click or keyboard nav), call `updateFormulaBar()` helper
- `updateFormulaBar()` reads `state.grid[activeRow][activeCol]`, checks if formula, populates input
- Formula evaluation still uses existing formula engine; formula bar is just a view into raw formula + value
- Test: enter formula in formula bar (e.g., `=A1+B2`), press Enter, verify result displays in grid cell and formula bar shows formula on next selection
- Test: click cell with formula, verify formula bar shows raw formula (not result)
- Test: Tab/Shift+Tab from formula bar, verify navigation works like grid navigation

**Success check:**
- Click a cell → formula bar populates with its value or formula
- Type in formula bar, press Enter → cell updates, dependents recalculate, data saves
- Tab from formula bar → focus moves to next cell, formula bar updates
- Escape cancels edit and re-syncs to current value
- Formulas still work and display correct results in cells and formula bar

---

### Slice 4: Sheet Manager Button and Dropdown UI
**Goal:** Implement the sheet manager dropdown menu with options to create, view, load, and delete sheets.

**Deliverables:**
- Add `<div id="sheet-menu" class="sheet-menu hidden">` to `index.html` (dropdown container, initially hidden with `display: none`)
- Sheet menu structure:
  ```html
  <div id="sheet-menu" class="sheet-menu hidden">
    <div class="sheet-menu-section">
      <div class="sheet-list">
        <!-- Sheet items dynamically inserted here -->
        <div class="sheet-item" data-sheet="Sheet1">
          <span>Sheet1</span>
          <input type="radio" name="active-sheet" value="Sheet1" checked />
        </div>
      </div>
    </div>
    <div class="sheet-menu-divider"></div>
    <div class="sheet-menu-section">
      <button id="sheet-create-btn" class="sheet-menu-item">+ Create New Sheet</button>
    </div>
    <div class="sheet-menu-divider"></div>
    <div class="sheet-menu-section">
      <button id="sheet-delete-btn" class="sheet-menu-item sheet-menu-item--danger">🗑 Delete Sheet</button>
    </div>
  </div>
  ```
- Sheet manager button click: toggle sheet menu visibility (show/hide)
- Click outside menu: close menu (event delegation)
- Sheet list dynamically updated from `state.sheets`; radio button indicates active sheet
- On sheet list item click (or radio select): call `switchSheet(sheetName)` helper
- Create button: show inline prompt or modal to enter sheet name; validate uniqueness; create new sheet; call `switchSheet(newSheetName)`
- Delete button: confirm deletion (e.g., "Delete Sheet1?"); prevent deleting last remaining sheet; delete from state and localStorage; auto-switch to another sheet if deleting current sheet
- After sheet switch or create/delete: update toolbar sheet name, re-render grid, refresh sheet list in menu

**CSS:**
- `.sheet-menu`: positioned absolutely below sheet manager button, z-index > grid, light background with border and shadow
- `.sheet-menu.hidden`: `display: none`
- `.sheet-menu-item`: button styling (no border, light background, hover effect)
- `.sheet-menu-item--danger`: red/warning text for delete button
- `.sheet-list`: flex column, list of available sheets

**Implementation notes:**
- `switchSheet(sheetName)` helper: save current sheet state, set `state.activeSheet = sheetName`, load sheet data, re-render grid, update formula bar
- `createNewSheet(name)` returns empty sheet: `{ grid: createEmptyGrid(), formulas: {}, dependents: {} }`
- `deleteSheet(sheetName)` removes from `state.sheets` and updates `spreadsheet_sheets` key in localStorage
- After any sheet operation, call `updateFormulaBar()` to sync formula bar to current active cell
- Keyboard accessibility: arrow keys to navigate sheet list items (optional for V2, nice-to-have)

**Success check:**
- Sheet manager button toggles dropdown visibility
- Dropdown shows list of available sheets with radio button for current sheet
- Click a sheet name → grid updates to show that sheet's data
- Create button → can enter new sheet name, sheet is created and activated
- Delete button → confirms deletion, deletes sheet, switches to another sheet if needed
- Clicking outside menu closes it
- Sheet name in toolbar updates when switching sheets

---

### Slice 5: Sheet Persistence and Migration
**Goal:** Implement localStorage save/load for multiple sheets and backward compatibility with V1 data.

**Deliverables:**
- Implement `loadSheetsList()`: reads `spreadsheet_sheets` key from localStorage, returns array of sheet names (or empty array if not found)
- Implement `saveSheetsList(names)`: writes `spreadsheet_sheets` key with JSON array of sheet names
- Implement `loadSheet(sheetName)`: reads `spreadsheet_data_${sheetName}` key, returns parsed object `{ grid, formulas, dependents }` (or empty sheet if not found)
- Implement `saveSheet(sheetName, data)`: writes `spreadsheet_data_${sheetName}` key with full sheet data (grid + formulas + dependents)
- Implement `saveActiveSheet()`: persists `state.activeSheet` to localStorage key `spreadsheet_active_sheet`
- Implement `loadActiveSheet()`: reads `spreadsheet_active_sheet` key, returns sheet name (defaults to 'Sheet1' if not found)
- On app initialization:
  - Check for V1 keys (`spreadsheet_grid`, `spreadsheet_formulas`)
  - If V1 keys found: wrap data as 'Sheet1', save in V2 format, delete V1 keys, set active sheet to 'Sheet1'
  - If no V1 keys: load sheets list from `spreadsheet_sheets`
  - If sheets list is empty: create and initialize 'Sheet1' with empty grid
  - Load active sheet name; if not found or sheet doesn't exist, default to first sheet or 'Sheet1'
  - Load sheet data for active sheet into `state.sheets[state.activeSheet]`
- Call `saveSheet()` after every grid edit (same place where V1 called `saveGrid()`)
- Call `saveSheetsList()` after creating or deleting a sheet
- Call `saveActiveSheet()` after switching sheets

**localStorage schema:**
```
{
  "spreadsheet_sheets": ["Sheet1", "Sheet2", "Sheet3"],
  "spreadsheet_active_sheet": "Sheet1",
  "spreadsheet_data_Sheet1": {
    "grid": [ [...100 rows...] ],
    "formulas": { "A1": "=SUM(A2:A5)", ... },
    "dependents": { "A2": ["A1"], ... }
  },
  "spreadsheet_data_Sheet2": { ... }
}
```

**Implementation notes:**
- Per-sheet data structure: `{ grid, formulas, dependents }` — include dependents in storage for faster load (or rebuild on load if size is issue)
- Migration: on first V2 load, detect V1 keys, migrate, delete old keys to clean up localStorage
- Verify after migration: test V1 data loads, grid works, formulas recalculate
- All sheet operations should consistently save/load from localStorage
- Handle edge case: if localStorage quota exceeded, graceful fallback (warn user, don't crash)

**Success check:**
- Create a sheet with data, reload page → data persists
- Create two sheets with different data, switch between them → each sheet retains its own data
- Delete a sheet, reload page → sheet is gone
- First-time load with V1 data → migrates to V2, loads as 'Sheet1', old keys deleted
- Active sheet persists on reload (user was on Sheet2, reload, app opens on Sheet2)

---

### Slice 6: Integration and Full Testing
**Goal:** Wire all slices together and verify end-to-end functionality, backward compatibility, and size budget.

**Deliverables:**
- **Integrated flow test:**
  - Load app → 'Sheet1' visible in toolbar, grid renders
  - Click cell, enter formula in formula bar (or grid), press Enter → formula evaluates, dependents update
  - Click sheet manager button → dropdown shows 'Sheet1' as active
  - Create new sheet 'Budget' → app switches to 'Budget', toolbar updates, grid is empty
  - Enter data in 'Budget', switch back to 'Sheet1' → 'Sheet1' data is preserved
  - Delete 'Budget' sheet → dropdown no longer shows it, app stays on 'Sheet1'
  - Reload page → 'Sheet1' loads with original data, 'Budget' gone

- **V1 backward compatibility:**
  - Set up V1 localStorage state (manually or via old app version)
  - Load V2 app → detects V1 data, migrates to V2 format
  - Verify migrated data loads, grid renders, formulas work
  - Verify V1 keys deleted from localStorage

- **Keyboard navigation:**
  - All V1 keyboard shortcuts still work: arrow keys, Tab, Shift+Tab, Enter, Escape
  - Tab/Shift+Tab from formula bar matches grid behavior (moves to next/prev cell)

- **Formula recalculation:**
  - Enter formula in one cell, edit another cell it depends on → dependent cell recalculates
  - Test with ranges: `=SUM(A1:A5)` → modifying A3 recalculates sum

- **Size budget check:**
  - Run `npm run check` — confirm spreadsheet app size is within 20KB budget
  - If over budget, optimize: code splitting, lazy-load sheet manager, minify inline CSS/JS

- **Edge cases:**
  - Cannot delete last remaining sheet (delete button disabled or shows warning)
  - Cannot create sheet with duplicate name (validation on create)
  - Switching sheets quickly (multiple clicks) → grid updates consistently
  - Editing formula bar while grid cell is active → both stay in sync
  - Create sheet with long name → toolbar displays truncated name or scrolls (UX graceful)

**Verification checklist:**
- [ ] Toolbar sticky and stays at top when scrolling
- [ ] Formula bar reflects selected cell (formula or value)
- [ ] Can edit formula bar, see update in grid, formulas recalc
- [ ] Can edit grid cell directly, formula bar updates
- [ ] Sheet manager button shows/hides dropdown
- [ ] Can create new sheet (validates unique name)
- [ ] Can switch between sheets (data preserved)
- [ ] Can delete sheet (with confirmation, prevents last sheet deletion)
- [ ] Keyboard nav works: arrow keys, Tab, Shift+Tab, Enter, Escape
- [ ] V1 data migrates on first load
- [ ] Data persists on reload (per-sheet localStorage keys)
- [ ] All V1 features work: grid, formulas, dependencies
- [ ] Size budget passes: `npm run check`
- [ ] No console errors or warnings during normal use

**Success check:**
- All verification checks pass
- User can create, edit, and manage multiple sheets seamlessly
- V1 users can upgrade without data loss
- App performance acceptable (no lag on sheet switch or data entry)

---

## Critical Files to Modify

1. **[src/apps/spreadsheet/main.js](src/apps/spreadsheet/main.js)**
   - Refactor global state to `state.sheets` (Slice 1)
   - Add sheet manager functions: `switchSheet()`, `createNewSheet()`, `deleteSheet()`
   - Add formula bar sync: `updateFormulaBar()`, formula bar event handlers
   - Add persistence functions: `loadSheetsList()`, `saveSheetsList()`, `loadSheet()`, `saveSheet()`, migration logic
   - Update all grid accessors and render pipeline to use `state.sheets[state.activeSheet]`
   - Wire toolbar button clicks and dropdown events (Slices 2–4)

2. **[src/apps/spreadsheet/index.html](src/apps/spreadsheet/index.html)**
   - Add toolbar markup: sheet name, formula bar input, sheet manager button (Slice 2)
   - Add sheet menu dropdown HTML structure (Slice 4)
   - Ensure placeholder markers (`<!--INLINE_CSS-->`, `<!--INLINE_JS-->`) are preserved

3. **[src/apps/spreadsheet/style.css](src/apps/spreadsheet/style.css)**
   - Add sticky toolbar CSS: positioning, layout, background, border
   - Add formula bar input styling: width, padding, focus state
   - Add sheet menu dropdown styling: positioning, z-index, items, dividers
   - Add button styling for sheet manager and menu actions
   - Ensure no conflicts with existing grid CSS
   - Keep total CSS size in budget

---

## Implementation Order

**Recommended sequence to minimize rework and maximize testability:**

1. **Phase 1 (Slice 1):** State refactoring
   - Refactor state to hold multiple sheets
   - Update all grid accessors
   - Implement migration logic
   - Verify V1 functionality still works (grid, formulas, keyboard nav, persistence)
   - **Checkpoint:** Grid renders, V1 data loads and works, size budget OK

2. **Phase 2 (Slice 2):** Toolbar UI skeleton
   - Add toolbar HTML and basic CSS
   - Display sheet name
   - Verify toolbar sticks to top when scrolling
   - **Checkpoint:** Toolbar renders, no functional wiring yet

3. **Phase 3 (Slice 3):** Formula bar sync
   - Implement `updateFormulaBar()` and formula bar event listeners
   - Sync with cell selection and edits
   - Test Tab/Shift+Tab navigation
   - **Checkpoint:** Formula bar reflects cell selection, editable, syncs back to grid

4. **Phase 4 (Slices 4):** Sheet manager UI and logic
   - Add sheet menu dropdown HTML and CSS
   - Implement sheet list rendering, create/delete logic
   - Wire sheet manager button click
   - Implement `switchSheet()`, `createNewSheet()`, `deleteSheet()`
   - **Checkpoint:** Can create, switch, delete sheets; grid updates

5. **Phase 5 (Slice 5):** Persistence layer
   - Implement save/load functions for per-sheet keys
   - Add migration logic for V1 data
   - Test persistence on reload
   - **Checkpoint:** Data survives reload, V1 migration works

6. **Phase 6 (Slice 6):** Integration and testing
   - Test all flows end-to-end
   - Test edge cases and keyboard navigation
   - Verify size budget
   - Optimize if needed
   - **Checkpoint:** All verification checks pass, ready for user testing

**Dependency graph:** Phase 1 → Phase 2 → Phase 3 ↔ Phase 4 → Phase 5 → Phase 6
(Phase 3 and 4 can be parallelized; Phase 5 depends on Phase 1 complete)

---

## Key Reusable V1 Code

- ✅ `colIndexToLetter()`, `cellAddressToCoords()`, `coordsToCellAddress()` — keep as-is
- ✅ `extractCellReferences()` — keep as-is
- ✅ `buildDependencyMap()` — modify to work on single sheet object
- ✅ `evaluateFormula()` — keep as-is
- ✅ Edit mode flow (`enterEditMode()`, `exitEditMode()`, `handleCellKeydown()`) — refactor to use `state.sheets[state.activeSheet]`
- ✅ Grid rendering (`renderGrid()`) — keep structure, just read from current sheet
- ✅ Keyboard navigation — keep behavior, works with refactored state

---

## Assumptions and Constraints

- **Single active sheet:** Only one sheet visible at a time; no split-view or multi-sheet editing
- **Sheet isolation:** Formulas in one sheet cannot reference cells in another sheet (dependency scope is per-sheet)
- **No undo/versioning:** V1 scope maintained; no sheet history or rollback
- **Concurrent editing:** Single device only; no multi-user sync (same as V1)
- **Sheet naming:** User-provided; uniqueness validated on create; no auto-rename
- **Size budget:** All changes must fit within 20KB budget; optimize if needed
- **Backward compatibility:** V1 data must load and work seamlessly in V2

---

## Done Criteria

All of the following must be true:

- [ ] Toolbar renders sticky at top of grid
- [ ] Formula bar displays current cell's formula or value
- [ ] Can edit via formula bar; changes sync to grid
- [ ] Can edit grid cells; formula bar updates
- [ ] Tab/Shift+Tab from formula bar navigates to next/prev cell
- [ ] Sheet manager button opens dropdown menu
- [ ] Can create, switch, and delete sheets from dropdown
- [ ] Sheet data persists independently (per-sheet localStorage keys)
- [ ] V1 data migrates to V2 on first load
- [ ] All V1 features work (keyboard nav, formulas, dependencies)
- [ ] Size budget maintained: `npm run check` passes
- [ ] No console errors during normal use
- [ ] Ready for user testing
