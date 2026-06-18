# Wordprocessor V1 Execution Plan

## Product Summary

Build a tiny local-first wordprocessor app with two core surfaces:
- Document List for managing Documents
- Document Editor for authoring Document Title and Document Body

V1 keeps scope intentionally small: Instant Creation, editing, autosave, and predictable list behavior. Data is stored locally only. No network dependency.

## Core Requirements (Locked for V1)

1. Document List
- Show all active Documents in a Document List.
- Each Document appears as one Document List Row with a List Label.
- Document Ordering is reverse-chronological by last edit time (most recent first).
- Instant Creation creates a new blank Document and opens it in Document Editor immediately.

2. Document Editor
- Edit Document Title and Document Body.
- Support Block Style selection per block: Paragraph, H1, H2, Bullet List.
- Support Inline Style toggles over a selection: Bold, Italic, Underline.
- Apply Style Toggle Rule: if any part of selection has the style, toggle removes; otherwise toggle applies.
- Define Block Continuation:
	- Enter in Paragraph continues Paragraph.
	- Enter in H1/H2 creates next block as Paragraph.
	- Enter in Bullet List creates another bullet item.

3. Persistence and Cleanup
- Autosave Title and Body on each edit (debounced).
- Empty Document Cleanup removes Documents with no Title and no Body when leaving editor.
- Preserve List Return State when navigating back to Document List.

4. Constraints
- Local-only persistence via localStorage.
- No external network calls.
- Stay within repository size and architecture guardrails.
- Header Visual Consistency: Wordprocessor header should follow a similar visual style as Spreadsheet header (layout rhythm, spacing, border treatment, and overall chrome) to keep a common app-family look, while Wordprocessor controls and behavior remain domain-specific.

## Out of Scope (Explicitly Deferred)

- Archive List and restore flows
- List Search
- Document Export
- Concurrent Edit Policy handling beyond last-write-wins per tab
- Service worker/Pinnable App install UX
- Advanced rich text features (tables, images, links, comments, collaboration)

## Vertical Slices (Tracer-Bullet Order)

### Slice 1: App Skeleton and Navigation
Goal: render List and Editor shells and route between them.

Deliverables:
- `src/apps/wordprocessor/index.html` page shell with list and editor regions
- `src/apps/wordprocessor/main.js` app state and view switching
- `src/apps/wordprocessor/style.css` base layout for desktop/mobile
- Header shell styled to align visually with Spreadsheet toolbar/header patterns, using wordprocessor-specific actions and interaction model

Success check:
- App opens to Document List
- User can enter Editor and return to List

### Slice 2: Document Data Model + Local Persistence
Goal: define Document model and robust save/load behavior.

Deliverables:
- Local schema:
	- `wordprocessor_documents_v1` (array of document metadata + body source)
	- `wordprocessor_last_opened_id`
- Helpers: create, load, save, update timestamps
- Debounced autosave for editor changes

Success check:
- Reload restores documents and last edited content
- No data leaves device

### Slice 3: Document List + Instant Creation
Goal: full list workflow with predictable ordering.

Deliverables:
- Render Document List Rows from local data
- List Label fallback order:
	- non-empty Document Title
	- else first non-empty line from Document Body
	- else `Untitled`
- Instant Creation button:
	- creates blank Document
	- opens Editor immediately
- Document Ordering by `updatedAt` descending

Success check:
- New document appears and opens instantly
- Recently edited document rises to top

### Slice 4: Document Editor (Title + Body)
Goal: reliable editing for core authored content.

Deliverables:
- Editable Title input
- Editable Body area storing Lightweight Markup Source
- Save-on-input (debounced)
- Return to list preserves List Return State (scroll + selection)

Success check:
- Title and body edits persist
- Returning to list restores prior scroll/selection context

### Slice 5: Block Style and Block Continuation
Goal: enforce structural writing behavior.

Deliverables:
- Block Style control per active block: Paragraph, H1, H2, Bullet List
- Enter key applies Block Continuation rules
- Lightweight Markup Source encodes selected block styles deterministically

Success check:
- Enter behavior matches locked rules for each block style
- Reload preserves block structure

### Slice 6: Inline Styles and Toggle Rule
Goal: minimal inline emphasis with deterministic toggles.

Deliverables:
- Toolbar toggles: Bold, Italic, Underline
- Apply locked Style Toggle Rule on current selection
- Serialization of inline marks in Lightweight Markup Source

Success check:
- Selection style toggles are reversible and stable
- Mixed selections follow remove-if-any convention

### Slice 7: Empty Document Cleanup + Polish
Goal: prevent orphan blank drafts and improve usability.

Deliverables:
- On editor exit, remove documents where Title and Body are both empty
- Mobile-safe layout and keyboard-safe spacing
- Basic accessibility: labeled controls and visible focus states

Success check:
- Blank drafts are removed on leaving editor
- App usable on desktop and mobile widths

## Data Model (V1)

Document record:

```js
{
	id: string,
	title: string,
	bodySource: string,
	createdAt: number,
	updatedAt: number
}
```

Notes:
- `bodySource` is Lightweight Markup Source, not HTML storage.
- Render pipeline converts source -> DOM for editing/presentation.

## Acceptance Criteria

1. User can create a Document instantly from Document List and begin typing.
2. User can edit Document Title and Document Body and see autosave persistence after reload.
3. User can apply Block Styles and Inline Styles with deterministic behavior.
4. Document List ordering updates by last edit time.
5. Empty Document Cleanup removes untouched blank drafts when exiting editor.
6. App functions offline with zero network dependency.

## Risks and Mitigations

- Risk: style behavior ambiguity in mixed selections.
	Mitigation: enforce one Style Toggle Rule globally and test with fixtures.

- Risk: localStorage quota limits for large bodies.
	Mitigation: keep V1 scope text-first and surface save failure toast.

- Risk: complexity creep in editor rendering.
	Mitigation: keep format set to 4 block styles + 3 inline styles only.

## Implementation Sequence

1. Slice 1 and Slice 2
2. Slice 3
3. Slice 4
4. Slice 5
5. Slice 6
6. Slice 7
7. Run `npm run build` and `npm run check`
