# Spreadsheet V1 Execution Plan

## Product Summary

A lightweight tabular app for personal data management (finance, stock tracking). 10 columns × 100 rows stored as a plain 2D JSON array. Click-to-edit grid UI with keyboard navigation. Formulas support cell references (A1, B2) and ranges (A1:A10) evaluated as safe JS expressions. No import/export, no undo. Data persisted in localStorage. Single-device-at-a-time. V1 is a plain HTML page (no service worker).

**Success criteria:**
- App loads and persists grid state within 20KB download budget
- User can click any cell, enter plain data or formula, press Enter/Esc
- Formulas recalculate on input; results display in cells
- Grid navigation: arrow keys move focus; Tab/Shift+Tab move horizontally
- Data survives page reload from localStorage

---

## Vertical Slices (Tracer-Bullet Order)

### Slice 1: Skeleton & Grid Rendering
**Goal:** Basic HTML page with rendered 10×100 grid (read-only).

**Deliverables:**
- `src/apps/spreadsheet/index.html` — root page
- `src/apps/spreadsheet/main.js` — grid data model (2D array), render function
- `src/apps/spreadsheet/style.css` — grid layout (table or div-based)
- Verify grid renders; inspect console for data structure

**Implementation notes:**
- Use a simple 2D array: `grid = Array(100).fill(null).map(() => Array(10).fill(''))`
- Render as HTML table or CSS grid for simplicity
- Add row/column headers (A–J, 1–100) for reference
- No interaction yet; static display only

**Success check:**
- `npm run check` passes size budget for spreadsheet app
- Grid visible in browser; 10 columns × 100 rows rendered

---

### Slice 2: Cell Click & Edit State
**Goal:** Clicking a cell opens edit mode; typing stores value; blur or Enter confirms.

**Deliverables:**
- Add click handler to each cell; track active cell (row, col) in state
- Replace cell content with `<input>` on focus
- On Enter/Esc/blur: store value in grid array, re-render cell

**Implementation notes:**
- Store active cell as `{ row, col }` in a state object
- Detect if input is formula (starts with `=`); flag for later evaluation
- Plain values are stored as-is
- Keep UI simple: one input per active cell

**Success check:**
- Click cell A1, type "100", press Enter → cell displays "100"
- Reload page → value persists
- Value appears in localStorage under a spreadsheet key

---

### Slice 3: Keyboard Navigation
**Goal:** Arrow keys move focus between cells; Tab moves right; Shift+Tab moves left.

**Deliverables:**
- Listen for keydown on active cell input
- Arrow keys: move active cell, render new input in target cell
- Tab/Shift+Tab: confirm current value, move horizontally
- Boundary wrapping: at edge, stay in grid (no wrap to next row)

**Implementation notes:**
- On keydown: check which key, calculate new row/col
- Clamp row/col to valid range [0, 99] / [0, 9]
- Move focus to new cell input programmatically

**Success check:**
- Type value in A1, press Down → focus moves to A2
- Type value in A1, press Tab → focus moves to B1
- Navigate full grid without errors

---

### Slice 4: Formula Evaluation Engine
**Goal:** Detect formulas (starts with `=`), safely evaluate, and store result.

**Deliverables:**
- `parseFormula(formulaString)` — extract cell references and ranges, validate syntax
- `evaluateFormula(formula, grid)` — compute result using grid values
- On cell blur, detect formula, evaluate, store result in cell
- Handle errors gracefully (display error text or fallback to `#ERROR`)

**Implementation notes:**
- Formula syntax: `=A1+B2`, `=SUM(A1:A10)`, `=AVG(B5:B15)`, `=(C1*D1)/E1`
- Parse ranges (e.g., `A1:A10`) into cell arrays
- Use `Function()` or a safe eval wrapper (e.g., expr-eval library) to compute
- Store formula string, display evaluated result
- On grid reload, re-evaluate all formulas

**Success check:**
- Enter `=5+3` in a cell → displays `8`
- Enter `=SUM(A1:A5)` where A1–A5 contain `1,2,3,4,5` → displays `15`
- Enter `=1/0` → displays `#ERROR` or `Infinity` (graceful)

---

### Slice 5: Formula Recalculation on Change
**Goal:** When a cell value changes, all formulas referencing it update automatically.

**Deliverables:**
- Maintain a dependency map: for each cell, track which cells reference it
- On cell save, invalidate dependent cells, re-evaluate them
- Re-render affected cells without full grid re-render

**Implementation notes:**
- Build dependency graph during formula parsing
- Example: if B1 contains `=A1+5`, mark A1 as depended-on by B1
- When A1 changes, re-evaluate B1
- Cascade: if B1's result changes and C1 references B1, re-evaluate C1
- Detect circular references (A1 → B1 → A1) → mark as `#REF`

**Success check:**
- A1 = 10, B1 = `=A1*2` → displays 20
- Change A1 to 15 → B1 instantly updates to 30
- Create circular reference → displays `#REF`

---

### Slice 6: Persistence & Initialization
**Goal:** On page load, restore grid from localStorage; on edit, auto-save.

**Deliverables:**
- `initGrid()` — on page load, fetch grid from localStorage or create empty
- `saveGrid()` — serialize grid (array + formula metadata) and write to localStorage
- Auto-save debounced on each cell edit (100ms)
- Clear button in UI to reset grid (optional for V1)

**Implementation notes:**
- Store grid as JSON: `{ cells: 2D array, formulas: { 'A1': '=SUM(...)', ... } }`
- On init, if no data exists, create empty 10×100 grid
- On edit, debounce saves to avoid thrashing localStorage
- Test: reload page, verify grid state restored

**Success check:**
- Create and edit a grid with data + formulas
- Reload page → grid state restored exactly
- Check localStorage in DevTools; see JSON payload

---

### Slice 7: Styling & UX Polish
**Goal:** Make grid readable and usable on mobile/desktop.

**Deliverables:**
- Narrow column widths; horizontal scroll for desktop; responsive for mobile
- Highlight active cell with border or background
- Make row/column headers sticky (freeze top-left region)
- Buttons for clear grid (optional) and export-as-JSON (optional)

**Implementation notes:**
- Use CSS `position: sticky` for headers
- Reduce cell padding and font size to fit 10 cols
- Add visual feedback: active cell has blue border
- Optional: row/col label clicks show range selection (future)

**Success check:**
- Grid fits on mobile screen (can scroll)
- Headers remain visible while scrolling
- Active cell is clearly highlighted

---

## Implementation Sequence

1. **Slice 1** → verify grid renders, under budget
2. **Slice 2** → cell editing works, localStorage persists
3. **Slice 3** → keyboard nav smooth
4. **Slice 4** → formulas evaluate (start simple: +, -, *, /, SUM, AVG)
5. **Slice 5** → recalculation on dependency change
6. **Slice 6** → full persistence and reload safety
7. **Slice 7** → polish, mobile responsive, headers sticky

---

## Open Questions / Deferred

- **Circular reference handling**: Mark as `#REF` or block? (Deferred to V1.1)
- **Mobile keyboard**: Should numeric cells show number pad? (Deferred to V1.1)
- **Column width**: Fixed (e.g., 60px) or auto-shrink? (Start with fixed, adjust post-V1)
- **Error display**: `#ERROR` in cell or console logging? (Start with in-cell display)
- **Export**: V1 excludes; future slice: export-as-CSV button

---

## File Structure

```
src/apps/spreadsheet/
  ├── index.html       (page shell, grid container)
  ├── main.js          (grid state, render, edit handlers, formula eval)
  └── style.css        (grid layout, cell styling, responsive)
```

Shared utilities (if needed):
- `src/shared/dom.js` — query, create, attach event listeners
- `src/shared/format.js` — format numbers, validation helpers

---

## Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| Formula eval security | Use safe parser (expr-eval lib) or sandbox Function() calls; no arbitrary JS |
| Circular refs cause infinite loop | Detect cycles during dependency build; mark `#REF` |
| Large dataset (1K cells) slow | Render only visible cells (virtualize); deferred to V1.1 if perf issue |
| 20KB budget exceeded | Minify CSS, defer polish features, drop optional buttons |
| Keyboard UX poor on mobile | Test early; mobile numeric keyboard in V1.1 |

---

## Success Definition (EOD Slice 6)

- ✅ Grid renders 10×100
- ✅ Click-to-edit cell flow works
- ✅ Arrow/Tab navigation smooth
- ✅ Formulas (`=A1+B2`, `=SUM()`, `=AVG()`) evaluate
- ✅ Dependency tracking recalculates dependents
- ✅ localStorage persistence works across reload
- ✅ App fits within 20KB budget
- ✅ No console errors on typical workflow

Ready to start? If yes, proceed with Slice 1 (skeleton).
