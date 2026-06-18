# Wordprocessor V1 Delivery Plan

## Product Summary

A lightweight local-first writing app with two core surfaces:
- Document List for managing active Documents
- Document Editor for authoring Document Title and Document Body

V1 is intentionally narrow: Instant Creation, reliable editing, deterministic style behavior, autosave, and predictable list navigation. Data is local-only via localStorage.

**Success criteria:**
- User can create a Document instantly from Document List and begin typing immediately
- Title and Body edits autosave and survive reload
- Block Style and Inline Style behavior is deterministic and reversible
- Document List ordering updates by most recent edit time
- Empty Document Cleanup removes untouched blank drafts on editor exit
- App works offline with zero network dependency and remains within project guardrails

---

## Vertical Slices (Tracer-Bullet Order)

### Slice 1: App Skeleton and View Routing
**Goal:** Render Document List and Document Editor shells with explicit view switching.

**Deliverables:**
- `src/apps/wordprocessor/index.html` with list and editor regions
- `src/apps/wordprocessor/main.js` with app bootstrap and route state
- `src/apps/wordprocessor/style.css` with base responsive layout

**Implementation notes:**
- Start in Document List view
- Route transitions are state-driven (single page)
- No document behaviors yet beyond placeholder rendering

**Success check:**
- App opens to Document List
- User can enter and exit editor view without errors

---

### Slice 2: Document Model and Local Persistence
**Goal:** Establish stable V1 data schema and save/load lifecycle.

**Deliverables:**
- Document record model:
  - `id`, `title`, `bodySource`, `createdAt`, `updatedAt`
- localStorage keys:
  - `wordprocessor_documents_v1`
  - `wordprocessor_last_opened_id`
- `loadDocuments()`, `saveDocuments()`, `upsertDocument()` helpers

**Implementation notes:**
- Keep source of truth in memory, persist debounced writes
- Treat `bodySource` as Lightweight Markup Source (not persisted HTML)
- Handle corrupted storage payload safely by falling back to empty set

**Success check:**
- Reload restores document collection and last opened document
- No network requests occur for data operations

---

### Slice 3: Document List and Instant Creation
**Goal:** Provide core list workflow with deterministic labels and ordering.

**Deliverables:**
- Document List Row rendering for all active documents
- List Label fallback:
  - non-empty Title
  - else first non-empty Body line
  - else `Untitled`
- Instant Creation action creates blank document and opens editor immediately
- Document Ordering by `updatedAt` descending

**Implementation notes:**
- Re-render list from state after every document mutation
- Keep list interactions single-select (no batch actions)
- Track last selected row for List Return State restoration

**Success check:**
- New document appears and opens immediately
- Recently edited document appears at top of list

---

### Slice 4: Editor Core (Title and Body)
**Goal:** Deliver reliable authoring loop for title/body input and return flow.

**Deliverables:**
- Editable Document Title input
- Editable Document Body area bound to `bodySource`
- Debounced autosave on input changes
- Return-to-list control preserving List Return State (scroll + selected row)

**Implementation notes:**
- Open editor with active document context
- Avoid data loss on fast navigation by flushing pending debounce on view exit
- Keep editing model simple and deterministic before style complexity

**Success check:**
- Edits persist across refresh
- Returning to list restores prior viewport context

---

### Slice 5: Block Style and Block Continuation
**Goal:** Add structural authoring behavior with explicit continuation rules.

**Deliverables:**
- Block Style controls: Paragraph, H1, H2, Bullet List
- Enter key behavior:
  - Paragraph -> Paragraph
  - H1/H2 -> Paragraph
  - Bullet List -> Bullet List item
- Deterministic encoding of block structure into `bodySource`

**Implementation notes:**
- Keep block transformations minimal and predictable
- Preserve cursor/selection after style operations where possible
- Treat continuation logic as editor rule, not rendering side effect

**Success check:**
- Enter behavior matches all locked continuation rules
- Reload preserves block-level structure

---

### Slice 6: Inline Style and Toggle Rule
**Goal:** Add minimal inline emphasis with one global toggle rule.

**Deliverables:**
- Inline controls: Bold, Italic, Underline
- Style Toggle Rule implementation:
  - any selected span already styled -> remove style across selection
  - otherwise -> apply style across selection
- Serialize inline marks in Lightweight Markup Source

**Implementation notes:**
- Make mixed selection behavior deterministic and testable
- Apply style only to current selection scope
- Keep operations idempotent under repeated toggles

**Success check:**
- Inline toggles are reversible and stable
- Mixed selections consistently follow remove-if-any rule

---

### Slice 7: Empty Document Cleanup and UX Polish
**Goal:** Finalize V1 cleanup rules and baseline usability.

**Deliverables:**
- Empty Document Cleanup on editor exit (empty Title and empty Body)
- Focus states, labels, and keyboard-safe spacing
- Mobile-safe layout refinements

**Implementation notes:**
- Cleanup applies only on leave-editor action, not while typing
- Confirm no accidental deletion for non-empty drafts
- Keep polish lightweight to preserve size budget

**Success check:**
- Blank drafts are removed when leaving editor
- Usable on desktop and mobile widths without layout breakage

---

## Implementation Sequence

1. Slice 1 and Slice 2 (skeleton + persistence foundation)
2. Slice 3 (Document List + Instant Creation)
3. Slice 4 (Editor core + return state)
4. Slice 5 (Block Style + continuation rules)
5. Slice 6 (Inline Style + toggle rule)
6. Slice 7 (cleanup + UX polish)
7. Validation: `npm run build`, `npm run size`, `npm run check`

---

## Open Questions / Deferred

- Archive List and restore ordering behavior (deferred to V2)
- List Search behavior and query semantics (deferred to V2)
- Document Export format and UX trigger (deferred to V2)
- Multi-tab conflict handling beyond last-write-wins (deferred to V2)
- PWA install/offline cache strategy (deferred to V2)

---

## File Structure

```
src/apps/wordprocessor/
  ├── index.html       (list/editor shell and controls)
  ├── main.js          (state, routing, persistence, editing behavior)
  └── style.css        (layout, controls, responsive styles)
```

Shared utilities (optional, if reuse is justified):
- `src/shared/dom.js` for DOM helpers/event delegation
- `src/shared/format.js` for lightweight label/body formatting helpers

---

## Risks and Mitigations

| Risk | Mitigation |
|------|-----------|
| Inline style edge cases create inconsistent output | Freeze one toggle rule and add focused behavior checks per slice |
| localStorage quota or write failures | Debounced writes + fail-safe notification path + no-crash fallback |
| Editor complexity grows beyond budget | Limit V1 to 4 block styles and 3 inline styles only |
| Return-state bugs degrade list workflow | Persist selected row + scroll position explicitly and restore on return |
| Size budget pressure from rich-editor code | Prioritize minimal primitives and reuse shared helpers |

---

## Success Definition (EOD Slice 7)

- Document List and Document Editor core loop fully functional
- Instant Creation and autosave verified across reloads
- Block continuation and inline toggle behavior deterministic
- Empty Document Cleanup verified on editor exit
- No network dependency introduced
- Project checks pass (`build`, `size`, `check`)