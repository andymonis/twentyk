# Tiny Local Document Apps

This context describes the domain language for this repository's small offline HTML apps. It keeps product and design conversations precise so the docs and implementation use the same terms.

## Language

**Document**:
A user-created text artifact with a title and formatted body content.
_Avoid_: Note, page, file

**Document Title**:
The short identifying label for a Document.
_Avoid_: Name, heading

**Document Body**:
The main authored content of a Document.
_Avoid_: Description, content blob

**Lightweight Markup Source**:
A plain-text representation of a Document Body that encodes structure and inline emphasis with minimal markup.
_Avoid_: Markdown, HTML, rich text

**Block Style**:
A structural style applied to a block of Document Body content.
_Avoid_: Font size, theme

**Block Continuation**:
The rule that determines which Block Style a new block inherits after the user presses Enter.
_Avoid_: Auto-format, smart style

**Inline Style**:
An emphasis style applied to a span within the Document Body.
_Avoid_: Decoration, formatting token

**Document List**:
The collection view that shows available Documents.
_Avoid_: Index, library

**Archive List**:
The secondary collection view that shows archived Documents only.
_Avoid_: Trash mixed list, filtered main list

**Instant Creation**:
The creation flow where a new blank Document is created immediately and opened in the Document Editor.
_Avoid_: Title-first modal, delayed creation

**Document List Row**:
The single summary item used to represent one active Document inside the Document List.
_Avoid_: Card preview, document excerpt

**Document Ordering**:
The rule that determines how Documents are arranged inside the Document List.
_Avoid_: Sort mode, ranking

**List Return State**:
The preserved navigation state used when returning from the Document Editor to the Document List.
_Avoid_: Fresh list load, reset state

**List Label**:
The text shown in a Document List Row to identify a Document.
_Avoid_: Preview text, subtitle

**Empty Document Cleanup**:
The rule for removing newly created Documents that contain no title and no body content.
_Avoid_: Blank draft retention, orphan document

**Style Toggle Rule**:
The behavior used when applying or removing an Inline Style over a selected text range.
_Avoid_: Tri-state toggle, mixed no-op

**List Action Scope**:
The number of Documents that can be targeted by a single action from list views.
_Avoid_: Batch mode, mass action

**List Search**:
The capability to query Documents by text from list views.
_Avoid_: Filter bar, finder

**Pinnable App**:
An installable web app that users can add to the home screen and launch in standalone mode.
_Avoid_: Bookmark-only app, pinned tab only

**Restore Ordering**:
The rule that places a Document in the active Document List when it is restored from Archive.
_Avoid_: Historical position restore, static placement

**Offline Cache Scope**:
The boundary of resources stored by the service worker for offline launch and runtime.
_Avoid_: Full data cache, network passthrough

**Update Application Timing**:
The rule that determines when a newly downloaded app shell version becomes active for the user.
_Avoid_: Mid-session swap, forced reload

**Concurrent Edit Policy**:
The rule applied when the same Document is edited in multiple browser tabs at the same time.
_Avoid_: Collaborative editing, live merge

**Document Export**:
The user-triggered operation that writes all locally stored Documents to a portable backup file.
_Avoid_: Sync, replication

**Document Import**:
The user-triggered operation that restores Documents from a previously exported backup file.
_Avoid_: Auto-restore, cloud restore

**Inline Style Composition**:
The rule that determines whether multiple Inline Styles can coexist on the same text range.
_Avoid_: Single-style mode, style cap

**Restore Navigation**:
The view transition behavior after a Document is restored from Archive.
_Avoid_: Forced editor jump, context switch

**Import Conflict Resolution**:
The rule used when imported Document identifiers collide with existing local Documents.
_Avoid_: Silent overwrite, nondeterministic merge

**Import Status Preservation**:
The rule that determines whether imported Documents keep their active or archived state.
_Avoid_: Status flattening, default activation

**Backup Bundle Format**:
The portable file structure used by Document Export and Document Import.
_Avoid_: Ad hoc text dump, HTML package

**Import Atomicity**:
The rule that determines whether Document Import applies all-or-nothing or partial writes on validation failure.
_Avoid_: Partial import, best-effort writes

**Title Uniqueness Policy**:
The rule that determines whether multiple Documents can share the same Document Title.
_Avoid_: Forced unique title, automatic title rewrite

**Typing Style State**:
The active inline-style state applied to newly typed text when no text is selected.
_Avoid_: Selection-only formatting, transient toggle

**Document Size Policy**:
The rule that governs large-document handling and input limits during editing.
_Avoid_: Arbitrary hard cap, silent truncation

**Archive Ordering**:
The rule that determines how archived Documents are arranged in the Archive List.
_Avoid_: Inherited active ordering, unsorted archive

**Permanent Delete Safeguard**:
The user-protection step required before irreversible deletion from Archive.
_Avoid_: Confirmation gate, undo gate

**Clear All Data**:
The user-triggered action that irreversibly removes all active and archived Documents from local storage.
_Avoid_: Selective purge, archive-only clear

**Destructive Confirmation Phrase**:
A typed text phrase required to authorize a high-impact irreversible action.
_Avoid_: One-tap confirm, silent execution

**Export Privacy Notice**:
A clear warning shown during Document Export that backup files are readable and should be handled securely.
_Avoid_: Implied encryption, silent export risk

**Import Mode**:
The high-level strategy used when bringing backup data into existing local data.
_Avoid_: Replace-all default, destructive import

**Title Clear Behavior**:
The rule that applies when a previously populated Document Title is removed.
_Avoid_: Forced title restore, locked autogenerated title

**Empty Content Check**:
The normalization rule used to determine whether Document Title and Document Body contain meaningful content.
_Avoid_: Raw-length check, whitespace-preserving emptiness

**Empty Heading Exit**:
The block-style transition rule applied when Enter is pressed on an empty heading block.
_Avoid_: Endless heading continuation, no-op enter

**Toolbar Overflow Strategy**:
The layout rule for handling formatting controls that exceed narrow mobile width.
_Avoid_: Multi-row wrap, hidden default actions

**Editor Initial Focus**:
The focus state applied when the Document Editor opens.
_Avoid_: Forced title focus, forced body focus

**Keyboard Launch Behavior**:
The virtual keyboard state when entering the Document Editor.
_Avoid_: Forced keyboard open, implicit edit mode

**Editor Mode on Open**:
The interaction mode applied when a Document Editor is first displayed.
_Avoid_: Read-first gate, conditional edit mode

**Install Prompt Strategy**:
The rule for when installation UI is shown for the Pinnable App.
_Avoid_: Automatic prompt timing, unsolicited install modal

**Toolbar Control Labeling**:
The presentation style used for formatting controls in the editor toolbar.
_Avoid_: Icon-only ambiguity, unlabeled controls

**Block Style Targeting**:
The scope of content affected when a block style control is applied.
_Avoid_: Partial-text heading, character-level block style

**Multi-Block Style Application**:
The rule for applying a block style when the current selection spans multiple blocks.
_Avoid_: First-block-only conversion, blocked action

**Multi-Block Inline Application**:
The rule for applying inline styles when a text selection spans more than one block.
_Avoid_: Block-wide inline conversion, cross-block rejection

**Paste Normalization**:
The sanitization rule that maps pasted external content into the app's supported document style model.
_Avoid_: Raw rich paste, unsupported style retention

**Link Paste Handling**:
The rule that determines how pasted hyperlinks are represented in Document content.
_Avoid_: Clickable link preservation, URL expansion default

**Paste Block Mapping**:
The rule that converts pasted multi-line text into Document blocks.
_Avoid_: Single-block flattening, raw HTML block import

**Undo Scope**:
The temporal boundary of undo/redo capability in the Document Editor.
_Avoid_: Persisted history, no-undo workflow

**Shortcut Policy**:
The rule for keyboard shortcut support in the Document Editor.
_Avoid_: Custom shortcut layer, shortcut suppression

**Active Empty State CTA**:
The primary call-to-action shown when the active Document List has no items.
_Avoid_: Multi-CTA split, instruction-only empty state

**Primary Create CTA Label**:
The wording used for the main creation action on the empty active list.
_Avoid_: Generic add wording, icon-only creation CTA

**Empty Active Action Scope**:
The set of actions shown when the active list is empty.
_Avoid_: Secondary actions in the empty state, multi-action first-run screen

**Archive Empty State CTA**:
The action shown when the Archive List has no archived Documents.
_Avoid_: Multi-action archive empty state, dead-end empty state

**Archive Empty CTA Label**:
The wording used for the empty Archive List return action.
_Avoid_: Vague back wording, non-list-specific navigation label

**Import Entry Point**:
The UI location where users trigger Document Import.
_Avoid_: Main flow intrusion, scattered import actions

**Export Entry Point**:
The UI location where users trigger Document Export.
_Avoid_: Main flow intrusion, scattered export actions

**Settings Action Labels**:
The naming style used for backup-related settings actions.
_Avoid_: Ambiguous short labels, generic-only actions

**Clear-All Action Label**:
The naming style used for the destructive settings action that removes all documents.
_Avoid_: Short reset wording, euphemistic labels

**Install Entry Point**:
The UI location where users trigger app installation for the Pinnable App.
_Avoid_: Main flow intrusion, unsolicited install CTA

**List Action Interaction**:
The interaction mechanism used to trigger row-level actions in list views.
_Avoid_: Gesture-only actions, hidden destructive controls

**Row Action Surface**:
The UI affordance used to present row-level actions for a Document in list views.
_Avoid_: Multi-button clutter, long-press-only actions

**Active Row Action Set**:
The allowed actions in a row menu for an active Document.
_Avoid_: In-list permanent delete, non-core row actions

**Archive Row Action Set**:
The allowed actions in a row menu for an archived Document.
_Avoid_: Hidden restore action, archive-only dead end

**Archived Open Mode**:
The interaction mode used when opening a Document that is still archived.
_Avoid_: Implicit editable archive, silent auto-restore on edit

**Archived View Restore Access**:
The availability of a restore action while viewing an archived Document in read-only mode.
_Avoid_: Restore-only-via-list, hidden restore affordance

**Post-Restore Transition**:
The navigation and mode change behavior immediately after restoring from an archived read-only view.
_Avoid_: List jump after restore, context reset

**Restored Back Destination**:
The list destination used when leaving an editor session after a document was restored from archive.
_Avoid_: Archive-return after restore, destination prompt

**Autosave Cadence**:
The timing policy for automatic persistence during editing activity.
_Avoid_: Keystroke-only writes, exit-only writes

**Exit Save Flush**:
The forced persistence action that runs when leaving the Document Editor.
_Avoid_: Best-effort exit, deferred exit save

**Save Failure Visibility**:
The user-facing behavior when persistence fails during autosave or exit save.
_Avoid_: Persistent error UI, blocking exit

**Exit Save Failure Outcome**:
The navigation outcome when a forced exit-save flush fails.
_Avoid_: Exit block, exit prompt

**Document ID Strategy**:
The identifier generation rule for new Documents and imported conflict remaps.
_Avoid_: Timestamp-only IDs, title-derived IDs

**Recency Timestamp Policy**:
The timestamp source and precision used for Document ordering.
_Avoid_: Second-level precision, mixed timestamp fields

**Recency Tie-Break Rule**:
The secondary ordering rule used when Documents share the same `updatedAt` value.
_Avoid_: Runtime insertion order, undefined order

**Import Timestamp Mapping**:
The rule that determines how imported `createdAt` and `updatedAt` fields are preserved or rewritten.
_Avoid_: Blind timestamp preservation, full timestamp reset

**Restore Timestamp Policy**:
The rule that determines whether restore updates a Document's `updatedAt` timestamp.
_Avoid_: Restore-without-timestamp, synthetic ordering override

**Archive Timestamp Policy**:
The rule that determines whether archive updates a Document's `updatedAt` timestamp.
_Avoid_: Archive-without-timestamp, archive-only hidden ordering

**Creation Timestamp Policy**:
The rule that determines initial `createdAt` and `updatedAt` values at Instant Creation time.
_Avoid_: Null updatedAt, delayed timestamp initialization

## Spreadsheet Language

**Spreadsheet**:
A user-created tabular artifact for recording structured data (10 columns × 100 rows).
_Avoid_: Grid, table, sheet

**Cell**:
A single value location identified by column (letter A–J) and row (1–100).
_Avoid_: Field, input, slot

**Row**:
A horizontal sequence of 10 cells.
_Avoid_: Record, line

**Column**:
A vertical sequence of 100 cells, identified by letter (A–J).
_Avoid_: Field, attribute

**Formula**:
A cell expression beginning with `=` that evaluates to a value using cell references and arithmetic operators (±×÷) or aggregate functions (SUM, AVG).
_Avoid_: Calculation, macro, script

**Cell Reference**:
A symbolic location identifier (e.g., A1, B5) used in formulas to address another cell.
_Avoid_: Link, pointer, anchor

**Range Reference**:
A colon-separated cell pair (e.g., A1:A10) that designates a contiguous sequence of cells for use in aggregate functions.
_Avoid_: Selection, slice, subset

**Plain Value**:
A cell containing literal data (number, text) rather than a formula.
_Avoid_: Data, string, raw input

**Grid**:
The primary interactive UI view showing all 1,000 cells in a 10×100 table.
_Avoid_: Spreadsheet view, editor panel

**Cell Editor**:
The interactive interaction mode entered when a user clicks a cell to type or edit its content.
_Avoid_: Cell input, edit mode

**Read-Only Timestamp Policy**:
The rule that determines whether opening a Document without content changes updates `updatedAt`.
_Avoid_: Read-driven recency shuffle, duration-based recency mutation

**Title Edit Timestamp Policy**:
The rule that determines whether title-only edits update `updatedAt`.
_Avoid_: Title-without-recency, empty-to-non-empty-only recency update

**Creation Origin Invariant**:
The rule that determines whether `createdAt` can change after initial Document creation.
_Avoid_: Restore-time createdAt reset, import-time createdAt reset

**Import Result Feedback**:
The user-visible summary shown after Document Import completes.
_Avoid_: Generic completion message, no completion feedback

**Export Filename Pattern**:
The deterministic naming convention used for backup export files.
_Avoid_: Static overwrite-prone filename, manual filename prompt

**Export Filename Timezone**:
The timezone basis used for backup filename timestamp rendering.
_Avoid_: Implicit timezone, mixed timezone naming

**Backup Version Metadata**:
The version-identifying fields included in exported backup JSON metadata.
_Avoid_: Versionless backup payload, schema-only ambiguity

**Backup Snapshot Timestamp**:
The top-level timestamp that identifies when the backup bundle was exported.
_Avoid_: Filename-only snapshot identity, implicit snapshot time

**Unsupported Schema Handling**:
The behavior when backup `schemaVersion` is newer than the app can parse.
_Avoid_: Best-effort parse, forced downgrade strip

**Older Schema Migration**:
The migration behavior for backups with schema versions older than the current import target.
_Avoid_: Exact-match-only import, blanket old-schema reject

**Migration Failure Outcome**:
The import write behavior when a supported older-schema migration fails.
_Avoid_: Partial migration writes, raw fallback import

**Import Error Messaging**:
The user-facing granularity and actionability of import failure feedback.
_Avoid_: Raw technical dump, generic failure-only message

**Post-Import Navigation**:
The destination view behavior immediately after successful import from settings.
_Avoid_: Settings-stay ambiguity, destination prompt

**Import Visual Emphasis**:
The temporary list-level highlighting behavior for documents added during import.
_Avoid_: Flash highlight, imported-only list emphasis

**Import Summary Granularity**:
The level of detail shown in import completion counts.
_Avoid_: Multi-bucket breakdown, per-screen split summary

**Operation History Retention**:
The persistence policy for import/export completion summaries after dismissal.
_Avoid_: Persistent log storage, latest-only retained history

**Export Preflight Detail**:
The pre-export informational checks shown before backup generation starts.
_Avoid_: Pre-size estimate gate, confirmation friction

**Export Scope Policy**:
The inclusion rule for which document states are included in backup export.
_Avoid_: Active-only default, scope-toggle complexity

**Settings Count Visibility**:
The presence of document count indicators in settings around import/export actions.
_Avoid_: Count dashboard, partial count cue

**Clear-All Pre-Reminder**:
The pre-confirmation reminder behavior shown before typed clear-all authorization.
_Avoid_: Backup reminder gate, export-first nudge

**Clear-All Phrase Policy**:
The format rule for the typed confirmation phrase required by Clear All Data.
_Avoid_: Dynamic phrase rotation, per-action random phrase

**Clear-All Phrase Matching**:
The validation rule used to compare user input against the fixed clear-all phrase.
_Avoid_: Case-sensitive exact match, permissive non-empty acceptance

**Clear-All Finalization**:
The execution rule that determines whether Clear All requires any step after phrase validation.
_Avoid_: Second confirm, cooldown gate

**Clear-All Prompt Copy**:
The visual presentation of the clear-all confirmation phrase on screen.
_Avoid_: Hidden prompt text, masked phrase display

**Clear-All Input Field State**:
The initial content state of the clear-all confirmation input field.
_Avoid_: Prefilled phrase, auto-filled deletion text

**Clear-All Hint Copy**:
The guidance text shown for the clear-all confirmation input field.
_Avoid_: Generic guidance only, hidden required text

**Clear-All Input Normalization**:
The rule for when clear-all phrase text is normalized during entry.
_Avoid_: Auto-uppercase while typing, live mutation of user input

**Clear-All Warning Detail**:
The informational detail shown in clear-all confirmation before execution.
_Avoid_: Count-based warning detail, state-specific deletion counts

**Clear-All Phrase Display**:
Use plain-text **Clear-All Prompt Copy** as the canonical behavior in v1. The required phrase is shown plainly on the confirmation screen.

**Clear-All Input Appearance**:
Use empty **Clear-All Input Field State** as the canonical behavior in v1. The field starts empty and shows hint text only.

**Clear-All Hint Text**:
Use exact-phrase **Clear-All Hint Copy** as the canonical behavior in v1. The hint text shows the required phrase exactly, while the input remains empty.

**Clear-All Submit Check**:
Use submit-time **Clear-All Input Normalization** as the canonical behavior in v1. Matching happens on submit only with trim-normalized, case-insensitive comparison.

**Post-Clear-All Navigation**:
The destination view behavior immediately after a successful clear-all operation.
_Avoid_: Settings-stay completion, no-navigation ambiguity

**Post-Clear-All Messaging**:
The user feedback shown after clear-all navigation completes.
_Avoid_: Transient success toast, persistent success banner

**Clear-All Scope Boundary**:
The data-domain boundary for what Clear All Data removes.
_Avoid_: Full app reset, mixed-reset mode

**Backup Payload Scope**:
The data-domain boundary for what export/import backup bundles contain.
_Avoid_: Preference migration, mixed app-state payload

**Export Granularity**:
The unit scope of export operations in v1.
_Avoid_: Per-document export path, mixed export modes

**Import Payload Shape**:
The required top-level structure for accepted import files.
_Avoid_: Partial payload acceptance, synthetic bundle wrapping

**Import File Type Check**:
The acceptance rule for backup file type identification during import selection.
_Avoid_: Extension-only gating, rename-required workflow

**Import Size Gate**:
The pre-parse file-size policy for selected import files.
_Avoid_: Hard pre-parse rejection, force-parse override flow

**Import Parse Timeout**:
The behavior when import parsing exceeds acceptable processing time.
_Avoid_: Indefinite wait, manual cancel dependency

**Import Timeout Threshold**:
The duration limit used before import parsing is considered hung.
_Avoid_: Unbounded parse wait, micro-timeout

**Import Retry Flow**:
The navigation and action behavior after an import timeout failure.
_Avoid_: Forced navigation reset, silent auto-retry

**Import Retry Selection State**:
The file-selection behavior when retrying an import after timeout.
_Avoid_: Stale selection reuse, implicit file retention

**Import Timeout Configuration**:
The policy for whether users can adjust import parse timeout behavior in settings.
_Avoid_: User-tunable timeout, auto-scaling timeout

**Document Editor**:
The visual editing view where a single Document Title and Document Body are changed without exposing storage markup to the user.
_Avoid_: Composer, builder, source editor

**Visual Editing**:
A WYSIWYG interaction model where formatting is shown directly in the Document Editor instead of exposing storage syntax.
_Avoid_: Source editing, markup editing

**Formatting Toolbar**:
The fixed set of editing controls shown inside the Document Editor for applying Block Styles and Inline Styles.
_Avoid_: Ribbon, format menu

**Autosave**:
A persistence behavior where Document changes are stored automatically during editing without a separate save action.
_Avoid_: Manual save, draft commit

**Archive**:
A reversible state where a Document is removed from the primary Document List but not permanently erased.
_Avoid_: Delete, trash forever

**Permanent Delete**:
The irreversible removal of an archived Document from local storage.
_Avoid_: Remove, clear, archive

## Flagged Ambiguities

**Note vs Document**:
Use **Document** as the canonical term. The app may be small, but the content model includes structure and inline styling beyond a plain note.

**Markdown vs Lightweight Markup Source**:
Use **Lightweight Markup Source** as the canonical term. Standard Markdown does not cover the requested underline style, so calling the format Markdown would be misleading.

**WYSIWYG vs Source Editing**:
Use **Visual Editing** as the canonical term. The app is for non-technical users, so storage syntax must stay hidden.

**Heading Continuation**:
Use continued Block Continuation as the canonical behavior. When a user presses Enter in an H1, H2, or H3 block, the next block keeps that same Block Style until the user changes it.

**Toolbar Visibility**:
Use an always-visible Formatting Toolbar as the canonical behavior. The editor keeps formatting controls visible at all times instead of hiding them behind focus or menu states.

**Save Behavior**:
Use Autosave as the canonical behavior. The Document Editor persists meaningful changes automatically so users do not need a Save action.

**Delete vs Archive**:
Use **Archive** for the first removal action and **Permanent Delete** for the second removal action. A Document is never permanently erased on the first delete action.

**Archive Placement**:
Use a separate **Archive List** as the canonical behavior. The primary **Document List** shows active Documents only.

**Creation Flow**:
Use **Instant Creation** as the canonical behavior. The app creates a blank Document immediately and opens the Document Editor with focus on the Document Title.

**List Summary Density**:
Use a title-only **Document List Row** as the canonical behavior. The Document List does not show timestamps, body previews, or formatting indicators in v1.

**List Ordering**:
Use most-recently-edited-first **Document Ordering** as the canonical behavior. Editing a Document moves it to the top of the Document List.

**Editor Return Behavior**:
Use preserved **List Return State** as the canonical behavior. Returning from the Document Editor restores the previous Document List scroll position.

**Empty Title Labeling**:
Use first-line fallback **List Label** as the canonical behavior. If a Document Title is empty, the Document List Row shows the first line of the Document Body.

**Blank Create Exit**:
Use automatic **Empty Document Cleanup** as the canonical behavior. If the user exits a newly created Document with empty title and empty body, the Document is removed automatically.

**Mixed Selection Toggle**:
Use apply-on-mixed as the canonical **Style Toggle Rule**. If a selection is mixed for a style, tapping that style applies it across the whole selection.

**Bulk Actions**:
Use single-target **List Action Scope** as the canonical behavior in v1. Document List and Archive List actions operate on one Document at a time.

**Search Scope**:
Exclude **List Search** from v1. Users navigate Documents by recency order and scrolling.

**Pinnable Requirement**:
Use **Pinnable App** as the canonical requirement. v1 requires installable PWA behavior with offline runtime and standalone launch.

**Restore Position**:
Use top-of-list **Restore Ordering** as the canonical behavior. Restoring a Document moves it to the top of the active Document List.

**Offline Runtime Storage Boundary**:
Use app-shell-only **Offline Cache Scope** as the canonical behavior. The service worker caches static runtime assets, while Document data is stored and read from local storage.

**Update Behavior**:
Use next-launch **Update Application Timing** as the canonical behavior. Active editing sessions remain stable, and updated app shell assets apply on the next app launch.

**Multi-Tab Editing**:
Use last-write-wins **Concurrent Edit Policy** as the canonical behavior in v1. Concurrent edits to the same Document resolve to whichever tab writes most recently.

**Backup and Restore Scope**:
Include **Document Export** and **Document Import** in v1 as manual actions for all Documents, including archived Documents.

**Inline Formatting Combinations**:
Allow open **Inline Style Composition** in v1. Users can combine bold, italic, and underline on the same text range, while heading selection remains a separate Block Style choice.

**Archive Restore Flow**:
Use stay-in-archive **Restore Navigation** as the canonical behavior. Restoring a Document keeps the user in the Archive List.

**Import Merge Policy**:
Use additive **Import Conflict Resolution** as the canonical behavior. Existing local Documents remain unchanged, and conflicting imported Documents are added with newly generated identifiers.

**Import Archive Semantics**:
Use preserved-state **Import Status Preservation** as the canonical behavior. Imported Documents keep their active or archived status from the backup.

**Backup File Standard**:
Use versioned JSON **Backup Bundle Format** as the canonical behavior. Export writes a schema-versioned JSON bundle, and import validates against that version.

**Invalid Backup Handling**:
Use all-or-nothing **Import Atomicity** as the canonical behavior. Invalid or unsupported backup files are rejected with no data changes.

**Duplicate Titles**:
Allow open **Title Uniqueness Policy** in v1. Multiple Documents may share the same Document Title, and identity is based on Document identifier.

**No-Selection Inline Toggle**:
Use persistent **Typing Style State** as the canonical behavior. Tapping bold, italic, or underline with no selection applies that style to subsequent typing until toggled off.

**Large Document Handling**:
Use failure-on-write **Document Size Policy** as the canonical behavior. v1 sets no hard per-document character cap and only blocks persistence when local storage write actually fails, with a clear warning.

**Archive List Ordering**:
Use most-recently-archived-first **Archive Ordering** as the canonical behavior.

**Permanent Delete Action**:
Use immediate **Permanent Delete Safeguard** behavior in v1. Permanent Delete executes without confirmation or undo.

**Global Data Reset**:
Include **Clear All Data** in v1 as a settings-level action that removes all active and archived Documents.

**Clear-All Safeguard**:
Use **Destructive Confirmation Phrase** as the canonical safeguard for Clear All Data. The action executes only after the required phrase is typed correctly.

**Export Privacy Behavior**:
Use plain versioned JSON backup with **Export Privacy Notice** as the canonical behavior in v1. Backup files are not password-protected.

**Import Mode Policy**:
Use additive-only **Import Mode** as the canonical behavior in v1. Import does not replace existing local data.

**Post-Clear Title Handling**:
Use fallback-label **Title Clear Behavior** as the canonical behavior. Clearing a Document Title is allowed, and the Document List continues using first body line fallback labeling.

**Whitespace Empty Cleanup**:
Use trimmed **Empty Content Check** as the canonical behavior. A Document with empty title and body containing only whitespace is treated as empty and removed on exit for newly created documents.

**Empty Heading Enter Behavior**:
Use downgrade-on-empty **Empty Heading Exit** as the canonical behavior. Pressing Enter on an empty H1, H2, or H3 block creates a Normal paragraph block.

**Mobile Toolbar Layout**:
Use single-row-scroll **Toolbar Overflow Strategy** as the canonical behavior. The formatting toolbar stays one row and supports horizontal scrolling on narrow screens.

**Open Focus Behavior**:
Use neutral **Editor Initial Focus** as the canonical behavior. Opening a Document Editor does not auto-focus title or body.

**Editor Open Keyboard State**:
Use closed-by-default **Keyboard Launch Behavior** as the canonical behavior. The keyboard opens only after explicit user tap in title or body.

**Open Interaction Mode**:
Use editable **Editor Mode on Open** as the canonical behavior. Document Editor opens with editing controls available, without forced focus.

**Install Trigger Behavior**:
Use explicit-action **Install Prompt Strategy** as the canonical behavior in v1. Install is shown only when the user taps an Install action.

**Toolbar Label Style**:
Use text-first **Toolbar Control Labeling** as the canonical behavior in v1. Formatting controls are shown with text labels.

**Block Style Scope**:
Use whole-block **Block Style Targeting** as the canonical behavior. Applying Normal, H1, H2, or H3 affects the entire current block.

**Selection-Spanning Block Style**:
Use full-selection **Multi-Block Style Application** as the canonical behavior. Applying a block style converts all selected blocks.

**Selection-Spanning Inline Style**:
Use range-only **Multi-Block Inline Application** as the canonical behavior. Applying bold, italic, or underline affects only selected text ranges, including across block boundaries.

**External Paste Handling**:
Use constrained **Paste Normalization** as the canonical behavior. Pasted content retains only supported block and inline styles, and unsupported formatting is removed.

**Hyperlink Policy**:
Use text-only **Link Paste Handling** as the canonical behavior in v1. Pasted hyperlinks keep display text and drop link behavior.

**Paste Paragraph Structure**:
Use paragraph-based **Paste Block Mapping** as the canonical behavior. Pasted paragraphs map to separate Normal blocks and preserve blank-line paragraph breaks.

**Undo and Redo Behavior**:
Use native-session **Undo Scope** as the canonical behavior in v1. Undo/redo applies within the current live editor session and does not persist across app restarts.

**Keyboard Shortcut Behavior**:
Use native-only **Shortcut Policy** as the canonical behavior in v1. The app does not add custom shortcut handling and relies on browser/editor defaults.

**Active List Empty Experience**:
Use single-primary **Active Empty State CTA** as the canonical behavior. The empty active list shows one dominant `New Document` action.

**Active Empty CTA Label**:
Use explicit **Primary Create CTA Label** as the canonical behavior in v1. The main empty-state action is labeled `Create Document`.

**Empty Active CTA Scope**:
Use create-only **Empty Active Action Scope** as the canonical behavior in v1. The empty active state shows `Create Document` only.

**Archive Empty Experience**:
Use return-primary **Archive Empty State CTA** as the canonical behavior. The empty Archive List shows a message with one action to return to the active Document List.

**Archive Empty CTA Text**:
Use explicit **Archive Empty CTA Label** as the canonical behavior in v1. The action is labeled `Back to Active List`.

**Import Access Location**:
Use settings-only **Import Entry Point** as the canonical behavior in v1.

**Export Access Location**:
Use settings-only **Export Entry Point** as the canonical behavior in v1.

**Install Access Location**:
Use settings-only **Install Entry Point** as the canonical behavior in v1.

**Settings Navigation Entry**:
The single UI entry point used to access import/export/install and app-level actions.
_Avoid_: Persistent nav bar, floating action menu

**Clear-All Location**:
The section destination used to house the Clear All Data action.
_Avoid_: App section placement, duplicate action placement

**App Section**:
The non-document section in Settings used for app behavior and installation controls.
_Avoid_: Documents section, backup section

**App Section Scope**:
The content scope for items shown in the App section.
_Avoid_: Full app info panel, diagnostic dump

**App Section Order**:
The ordering of items inside the App section.
_Avoid_: Combined-row layout, update-first ordering

**App Update Row**:
The separate row used to surface app update state in the App section.
_Avoid_: Hidden subtext status, combined install/update row

**App Update Label**:
The text label used for the App update row depending on update availability.
_Avoid_: Always-on update wording, hidden state-only display

**App Update Trigger**:
The interaction behavior that runs when the user taps the App update row action.
_Avoid_: Multi-step confirmation chain, hidden side-effect timing

**App Update Failure State**:
The row behavior shown when starting an app update fails.
_Avoid_: Silent failure masking, indefinite retry spinner

**App Update Error Visibility**:
The lifetime rule for how long inline app update failure messaging remains visible.
_Avoid_: Rapid auto-dismiss, sticky global error history

**App Update In-Progress Interaction**:
The tap behavior of the App update row while an update attempt is actively running.
_Avoid_: Duplicate concurrent starts, ambiguous retry semantics

**App Update Ready State**:
The row state shown after update download succeeds but before relaunch applies the new app shell.
_Avoid_: Silent completion, misleading up-to-date state

**App Update Ready Interaction**:
The tap behavior used when the row shows update-ready relaunch status.
_Avoid_: Dead-end ready state, multi-step relaunch friction

**Post-Relaunch Settings State**:
The initial Settings screen state after triggering an update relaunch.
_Avoid_: Hidden restored context, stale pre-relaunch UI state

**Relaunch Failure Handling**:
The user-facing behavior when an attempted app relaunch cannot be completed.
_Avoid_: Blocking failure modal, noisy transient errors

**Relaunch Failure Row State**:
The update row label/state retained after a relaunch attempt fails.
_Avoid_: False up-to-date signal, lost retry affordance

**App Update Timestamp Display**:
The rule for whether last successful update time is shown in the App section.
_Avoid_: Missing update recency context, verbose timestamp diagnostics

**App Update Timestamp Format**:
The display format used for last successful update time text.
_Avoid_: Dense absolute datetime strings, dual-format cognitive load

**App Update Timestamp Refresh**:
The refresh cadence for relative update-time text while Settings is open.
_Avoid_: Constant live churn, stale never-refreshed relative text

**App Update Timestamp State Scope**:
The update-row states in which last successful update time is shown.
_Avoid_: Single-state-only timestamp visibility, inconsistent metadata presence

**App Update Timestamp Empty-State**:
The behavior of timestamp metadata when no successful update has occurred yet.
_Avoid_: Placeholder-only metadata noise, false update-history text

**App Update Timestamp Placement**:
The visual placement of last-success update metadata within the App section.
_Avoid_: Detached section footer metadata, ambiguous ownership of timestamp text

**App Update Timestamp Emphasis**:
The visual emphasis level for last-success update metadata text.
_Avoid_: Primary-label visual weight, competing hierarchy

**App Update Timestamp Narrow Layout**:
The behavior of timestamp text on narrow screens when horizontal space is constrained.
_Avoid_: Multi-line expansion, layout instability

**App Update Timestamp Truncation Direction**:
The side of timestamp text preserved when truncation is applied.
_Avoid_: Ambiguous clipping behavior, inconsistent left/right truncation

**App Update Timestamp Interaction**:
The interaction behavior for truncated timestamp metadata text.
_Avoid_: Hidden long-press affordance, unexpected tap-only expansion

**App Update Timestamp In-Progress Visibility**:
The visibility rule for timestamp metadata while the update row is in `Updating...` state.
_Avoid_: Stale timestamp during active update, conflicting in-progress cues

**App Update Timestamp Post-Update Transition**:
The timestamp visibility behavior when state transitions from `Updating...` to `Update ready (restart app)`.
_Avoid_: Delayed metadata return, state-dependent timestamp lag

**App Update Timestamp Failure Transition**:
The timestamp visibility behavior when an in-progress update fails and row state reverts.
_Avoid_: Persistently hidden metadata after failure, reopen-only timestamp recovery

**App Update Timestamp Success Moment**:
The exact event that sets the last-successful-update timestamp.
_Avoid_: Relaunch-only timestamp updates, delayed success-time attribution

**App Update Timestamp Rollback Policy**:
The rule for whether a newly set success timestamp is reverted when relaunch fails afterward.
_Avoid_: False rollback after successful download, oscillating success metadata

**App Update Timestamp Wording**:
The copy style used in timestamp text to distinguish downloaded vs applied update state.
_Avoid_: Ambiguous "updated" phrasing, applied-state implication before relaunch

**App Update Timestamp Wording Scope**:
The rule for whether timestamp text changes wording across history states.
_Avoid_: Contextual wording switches, mixed timestamp verb semantics

**App Update Timestamp Prefix**:
The rule for whether timestamp text includes a static descriptive prefix label.
_Avoid_: Redundant label verbosity, repeated noun-prefix clutter

**App Update Timestamp Casing**:
The capitalization style used for timestamp line copy text.
_Avoid_: Title-case timestamp phrases, inconsistent sentence-level casing

**App Update Timestamp Unit Style**:
The unit format style used in relative timestamp text.
_Avoid_: Verbose full-word units, mixed short/long unit styles

**App Update Timestamp Near-Zero Text**:
The wording used for very recent timestamp values near zero elapsed time.
_Avoid_: Mixed near-zero wording, jittery immediate-time labels

**App Update Timestamp Near-Zero Threshold**:
The elapsed-time threshold for switching from near-zero wording to minute-based wording.
_Avoid_: Ambiguous transition boundary, inconsistent threshold application

**Settings Screen Form**:
The presentation style used when opening the settings destination.
_Avoid_: Sheet-only action hub, popover-only menu

**Settings Back Destination**:
The navigation target used when leaving the Settings screen.
_Avoid_: Forced active-list return, exit-app behavior

**Settings Section Routing**:
The navigation behavior for direct-entry targets inside Settings.
_Avoid_: Deep links, query-param scrolling routes

**Settings Section Layout**:
The visual organization pattern used within the flat Settings screen.
_Avoid_: Ungrouped action dump, multi-screen settings flow

**Settings Section Presentation**:
The visual treatment used for grouped sections inside the flat Settings screen.
_Avoid_: Card panels, accordion rows

**Settings Section Actions**:
The interactive control style used for actions inside Settings sections.
_Avoid_: Primary button clusters, icon-only actions

**Destructive Settings Styling**:
The visual treatment used for destructive actions inside Settings.
_Avoid_: Neutral treatment, button-heavy danger styling

**Danger Section Grouping**:
The grouping rule for destructive actions inside Settings.
_Avoid_: Combined danger zone, hidden destructive items

**Settings Section Separator**:
The visual divider style used between grouped Settings sections.
_Avoid_: Card borders, accordion expanders

**Settings Section Subtitle**:
The short explanatory line shown under a Settings section header.
_Avoid_: Paragraph help text, hidden-only explanation

**Settings Subtitle Style**:
The tone and length of the explanatory line under Settings section headers.
_Avoid_: Full sentences, verbose guidance

**Settings Subtitle Visibility**:
The responsive rule for when Settings subtitles appear on screen.
_Avoid_: Conditional visibility, tooltip-only subtitles

**Settings Subtitle Color**:
The visual emphasis used for Settings subtitles relative to the section header.
_Avoid_: Equal-contrast subtitles, overpowering secondary text

**Settings Menu Placement**:
Use single-entry **Settings Navigation Entry** as the canonical behavior in v1. Import, export, and install remain accessible from one settings/menu entry point.

**Clear-All Settings Placement**:
Use settings-based **Clear-All Location** as the canonical behavior in v1. Clear All Data lives in Settings.

**App Section Existence**:
Use dedicated **App Section** as the canonical behavior in v1. Settings includes an App section for install/update controls.

**App Section Content**:
Use install/update-only **App Section Scope** as the canonical behavior in v1. The App section shows only install and update controls.

**App Item Ordering**:
Use install-first **App Section Order** as the canonical behavior in v1. `Install App` appears before update info.

**App Install Visibility**:
Use hide-after-install **App Install Row** as the canonical behavior in v1. `Install App` is hidden once the app is already installed.

**App Update Visibility**:
Use separate-row **App Update Row** as the canonical behavior in v1. App update state appears as its own row.

**App Update Detail**:
The amount of version information shown in the App update row.
_Avoid_: Version number noise, diagnostic-only update state

**App Update Text**:
Use conditional **App Update Label** as the canonical behavior in v1. When an update is available, the row is labeled `Update App`; otherwise it reads `Up to date`.

**App Update Row Detail**:
Use state-only **App Update Detail** as the canonical behavior in v1. The update row shows availability state only, without version numbers.

**App Update Idle Visibility**:
Use persistent-row **App Update Idle State** as the canonical behavior in v1. When the app is up to date, the update row stays visible and reads `Up to date`.

**App Update Tap Behavior**:
Use direct-start **App Update Trigger** as the canonical behavior in v1. Tapping `Update App` starts the update flow immediately without a confirmation step.

**App Update Failure Behavior**:
Use revert-with-inline-error **App Update Failure State** as the canonical behavior in v1. If update start fails, the row returns to `Update App` and shows a brief inline error.

**App Update Error Lifetime**:
Use clear-on-settings-exit **App Update Error Visibility** as the canonical behavior in v1. Inline update failure messaging stays visible until the user leaves Settings.

**App Update In-Progress Label**:
Use updating-ellipsis **App Update Label** as the canonical behavior in v1. While update attempt is in progress, the row label reads `Updating...`.

**App Update In-Progress Tap State**:
Use disabled-while-running **App Update In-Progress Interaction** as the canonical behavior in v1. While the row shows `Updating...`, taps are disabled until the current attempt finishes.

**App Update Post-Download Label**:
Use ready-restart **App Update Ready State** as the canonical behavior in v1. After update download succeeds, the row shows `Update ready (restart app)` until relaunch.

**App Update Ready Tap Behavior**:
Use immediate-relaunch **App Update Ready Interaction** as the canonical behavior in v1. Tapping `Update ready (restart app)` relaunches the app immediately.

**Post-Update Relaunch Settings Behavior**:
Use fresh-top **Post-Relaunch Settings State** as the canonical behavior in v1. After relaunch, Settings opens fresh at the top and does not restore prior scroll/state.

**Update Relaunch Failure UX**:
Use silent-stay **Relaunch Failure Handling** as the canonical behavior in v1. If relaunch fails, the app remains open with no user-facing message.

**Update Relaunch Failure Row Behavior**:
Use keep-ready **Relaunch Failure Row State** as the canonical behavior in v1. After relaunch failure, the row keeps `Update ready (restart app)` so the user can retry.

**App Update Timestamp Visibility**:
Use show-last-success **App Update Timestamp Display** as the canonical behavior in v1. The App section shows the last successful update time under the update row.

**App Update Timestamp Style**:
Use relative-only **App Update Timestamp Format** as the canonical behavior in v1. Last successful update time is shown in relative format only.

**App Update Timestamp Refresh Policy**:
Use refresh-on-reopen **App Update Timestamp Refresh** as the canonical behavior in v1. Relative update time text refreshes when Settings is reopened.

**App Update Timestamp State Visibility**:
Use all-states **App Update Timestamp State Scope** as the canonical behavior in v1. Last successful update time is shown under the row in all update states.

**App Update Timestamp First-Success Visibility**:
Use hidden-until-first-success **App Update Timestamp Empty-State** as the canonical behavior in v1. The timestamp line is hidden until the first successful update.

**App Update Timestamp Positioning**:
Use under-update-row **App Update Timestamp Placement** as the canonical behavior in v1. The timestamp line appears directly under the update row label.

**App Update Timestamp Text Style**:
Use muted-secondary **App Update Timestamp Emphasis** as the canonical behavior in v1. The timestamp line uses muted secondary text styling.

**App Update Timestamp Narrow-Screen Behavior**:
Use truncate-ellipsis **App Update Timestamp Narrow Layout** as the canonical behavior in v1. On narrow screens, timestamp text truncates with ellipsis.

**App Update Timestamp Truncation Side**:
Use locale-aware-side **App Update Timestamp Truncation Direction** as the canonical behavior in v1. Truncation keeps the end of the text and places ellipsis by text direction (leading in LTR, trailing in RTL).

**App Update Timestamp Truncation Strategy**:
Use character-based **App Update Timestamp Truncation Rule** as the canonical behavior in v1. Truncation is applied by character count rather than token-aware grouping.

**App Update Timestamp Partial-Token Handling**:
Use allow-partial-fragments **App Update Timestamp Truncation Rule** as the canonical behavior in v1. Character truncation may show partial unit fragments (for example, `…w ago`) rather than enforcing a minimum width fallback.

**App Update Timestamp Ellipsis Glyph**:
Use single-glyph-ellipsis **App Update Timestamp Truncation Mark** as the canonical behavior in v1. Truncated text uses the single-character ellipsis (`…`) instead of three periods (`...`).

**App Update Timestamp Truncation Interaction**:
Use non-interactive **App Update Timestamp Interaction** as the canonical behavior in v1. Truncated timestamp text does not expand on tap or long-press.

**App Update Timestamp Accessibility Label**:
Use full-untruncated-a11y-text **App Update Timestamp Accessibility** as the canonical behavior in v1. Screen readers receive the full untruncated timestamp text even when the visual label is truncated.

**App Update Timestamp Updating-State Behavior**:
Use hide-while-updating **App Update Timestamp In-Progress Visibility** as the canonical behavior in v1. The timestamp line is hidden while the row shows `Updating...`.

**App Update Timestamp Ready-State Reappearance**:
Use immediate-reappear **App Update Timestamp Post-Update Transition** as the canonical behavior in v1. When `Updating...` completes and the row changes to `Update ready (restart app)`, the timestamp line reappears immediately.

**App Update Timestamp Failure-State Reappearance**:
Use immediate-reappear-on-failure **App Update Timestamp Failure Transition** as the canonical behavior in v1. If an update attempt fails and the row returns to `Update App`, the timestamp line reappears immediately.

**App Update Timestamp Success Timing**:
Use set-on-download-complete **App Update Timestamp Success Moment** as the canonical behavior in v1. The timestamp updates when download completes successfully, before relaunch.

**App Update Timestamp Post-Relaunch-Failure Handling**:
Use keep-new-timestamp **App Update Timestamp Rollback Policy** as the canonical behavior in v1. If relaunch fails after a successful download, the new timestamp remains.

**App Update Timestamp Copy Style**:
Use explicit-downloaded **App Update Timestamp Wording** as the canonical behavior in v1. Timestamp text uses wording like `Downloaded 2m ago`.

**App Update Timestamp Verb Presence**:
Use always-include-downloaded **App Update Timestamp Wording** as the canonical behavior in v1. The timestamp never drops the `Downloaded` verb.

**App Update Timestamp Wording Consistency**:
Use downloaded-only **App Update Timestamp Wording Scope** as the canonical behavior in v1. Timestamp text does not switch to `Last checked` wording.

**App Update Timestamp Suffix Policy**:
Use always-ago **App Update Timestamp Wording** as the canonical behavior in v1. Relative timestamp text always includes `ago`.

**App Update Timestamp Prefix Style**:
Use no-prefix **App Update Timestamp Prefix** as the canonical behavior in v1. Timestamp text remains concise, e.g. `Downloaded 2m ago`.

**App Update Timestamp Case Style**:
Use sentence-case **App Update Timestamp Casing** as the canonical behavior in v1. Timestamp text uses sentence case, e.g. `Downloaded 2m ago`.

**App Update Timestamp Unit Format**:
Use abbreviated-units **App Update Timestamp Unit Style** as the canonical behavior in v1. Relative timestamp text uses abbreviated units such as `m` and `h`.

**App Update Timestamp Locale Policy**:
Use localized-units **App Update Timestamp Unit Style** as the canonical behavior in v1. Relative values are localized by device language rather than fixed English abbreviations.

**App Update Timestamp Locale Fallback**:
Use english-abbrev-fallback **App Update Timestamp Unit Style** as the canonical behavior in v1. If localization data is unavailable, fallback uses English abbreviated units.

**App Update Timestamp Numeral System**:
Use locale-native-digits **App Update Timestamp Format** as the canonical behavior in v1. Localized output uses locale-specific numeral digits.

**App Update Timestamp Fallback Numeral Policy**:
Use preserve-locale-digits **App Update Timestamp Format** as the canonical behavior in v1. English fallback keeps locale-specific digits rather than forcing Latin digits.

**App Update Timestamp Fallback Near-Zero Text**:
Use fallback-0m-ago **App Update Timestamp Near-Zero Text** as the canonical behavior in v1. In fallback mode, near-zero wording is `0m ago`.

**App Update Timestamp Fallback Near-Zero Threshold**:
Use fallback-threshold-parity **App Update Timestamp Near-Zero Threshold** as the canonical behavior in v1. Fallback mode uses the same 60-second transition from `0m ago` to `1m ago`.

**App Update Timestamp Immediate Wording**:
Use zero-minute **App Update Timestamp Near-Zero Text** as the canonical behavior in v1. Very recent downloads are shown as `0m ago`.

**App Update Timestamp Immediate Transition**:
Use 60-second-threshold **App Update Timestamp Near-Zero Threshold** as the canonical behavior in v1. The line switches from `0m ago` to `1m ago` at 60 seconds.

**App Update Timestamp Long-Range Format**:
Use relative-weeks-after-7d **App Update Timestamp Format** as the canonical behavior in v1. For times over 24 hours, the line stays relative and switches to week units after 7 days (for example, `Downloaded 2w ago`).

**App Update Timestamp Week Rounding**:
Use floor-weeks **App Update Timestamp Format** as the canonical behavior in v1. Week values round down (for example, `13d` displays as `1w`).

**App Update Timestamp One-Week Label**:
Use one-w **App Update Timestamp Format** as the canonical behavior in v1. At the one-week boundary, the label is `1w`.

**App Update Timestamp Week Precision**:
Use integer-weeks-only **App Update Timestamp Format** as the canonical behavior in v1. Week values do not use decimals.

**App Update Timestamp Maximum Range**:
Use cap-52w-plus **App Update Timestamp Format** as the canonical behavior in v1. Very large ages are capped at `52w+`.

**App Update Timestamp Cap Spacing**:
Use no-space-plus **App Update Timestamp Format** as the canonical behavior in v1. The capped form is rendered as `52w+` with no space.

**App Update Timestamp Unit Spacing**:
Use no-space-number-unit **App Update Timestamp Format** as the canonical behavior in v1. Relative values render without spacing between number and unit (for example, `2w`).

**App Update Timestamp Singular Unit Policy**:
Use consistent-abbrev-singular **App Update Timestamp Unit Style** as the canonical behavior in v1. Singular values keep abbreviated units (for example, `1m`, `1h`, `1d`, `1w`).

**App Update Timestamp Cap Boundary**:
Use exact-52-shows-52w **App Update Timestamp Format** as the canonical behavior in v1. At exactly 52 weeks, the line shows `52w`; `52w+` is used only above that boundary.

**Settings Screen Design**:
Use dedicated-screen **Settings Screen Form** as the canonical behavior in v1. The settings entry opens a full Settings screen.

**Settings Back Behavior**:
Use navigation-stack **Settings Back Destination** as the canonical behavior in v1. Leaving Settings returns to the previous screen.

**Settings Flat Screen**:
Use no-route **Settings Section Routing** as the canonical behavior in v1. Settings remains a single flat screen with no deep links into subsections.

**Settings Grouped Sections**:
Use header-plus-inline-action **Settings Section Presentation** as the canonical behavior in v1. Settings sections are simple headers with inline actions beneath.

**Settings Section Grouping**:
Use grouped **Settings Section Layout** as the canonical behavior in v1. Settings is a flat screen with visible sections for app, backup, and destructive actions.

**Settings Backup-App Order**:
Use app-first **Settings Primary Section Order** as the canonical behavior in v1. The App section appears before the Backup section.

**Settings Section Order**:
Use app-before-destructive **Settings Section Sequence** as the canonical behavior in v1. The App section stays above the destructive section.

**Settings Divider Style**:
Use simple-divider **Settings Section Separator** as the canonical behavior in v1. Sections are separated by simple dividers.

**Settings Header Subtitles**:
Use short **Settings Section Subtitle** text as the canonical behavior in v1. Section headers include concise subtitles.

**Settings Action Style**:
Use simple-link **Settings Section Actions** as the canonical behavior in v1. Section actions appear as simple text links.

**Settings Warning Styling**:
Use warning-colored **Destructive Settings Styling** as the canonical behavior in v1. Destructive settings actions remain text links but are visually emphasized in warning style.

**Destructive Section Layout**:
Use separate-section **Danger Section Grouping** as the canonical behavior in v1. Clear All Data and Permanent Delete remain in separate settings sections.

**Settings Subtitle Tone**:
Use plain-phrase **Settings Subtitle Style** as the canonical behavior in v1. Subtitles are short descriptive phrases, not sentences.

**Settings Subtitle Presence**:
Use always-visible **Settings Subtitle Visibility** as the canonical behavior in v1. Subtitles appear under every section header on all supported screen sizes.

**Settings Subtitle Emphasis**:
Use muted **Settings Subtitle Color** as the canonical behavior in v1. Subtitles render in a muted secondary text color.

**Backup Settings Labels**:
Use qualifier-based **Settings Action Labels** as the canonical behavior in v1. Settings buttons read `Export Backup` and `Import Backup`.

**Clear-All Settings Label**:
Use explicit **Clear-All Action Label** as the canonical behavior in v1. The destructive settings action is labeled `Clear All Data`.

**List Action Discoverability**:
Use explicit-control **List Action Interaction** as the canonical behavior in v1. Row actions are triggered through visible controls, not swipe-only gestures.

**Row Action Layout**:
Use overflow-menu **Row Action Surface** as the canonical behavior in v1. Each row exposes one visible overflow trigger that contains row actions.

**Active Row Menu Scope**:
Use minimal **Active Row Action Set** as the canonical behavior in v1. Active row menu actions are `Open` and `Archive` only.

**Archive Row Menu Scope**:
Use complete **Archive Row Action Set** as the canonical behavior in v1. Archive row menu actions are `Open`, `Restore`, and `Permanent Delete`.

**Archived Document Editor Mode**:
Use read-only **Archived Open Mode** as the canonical behavior. Archived Documents open in read-only state until restored.

**Archived Read View Restore**:
Include direct **Archived View Restore Access** as the canonical behavior. The archived read-only view exposes a `Restore` action.

**Restore In-View Continuation**:
Use in-place **Post-Restore Transition** as the canonical behavior. Restoring from archived read-only view keeps the user on the same Document and switches to editable mode.

**Post-Restore Back Behavior**:
Use active-list **Restored Back Destination** as the canonical behavior. After restore and edit, Back returns to the active Document List with preserved list state.

**Autosave Timing Policy**:
Use debounced **Autosave Cadence** as the canonical behavior in v1, with an immediate **Exit Save Flush** when leaving the editor.

**Save Failure Reporting**:
Use silent-ui **Save Failure Visibility** as the canonical behavior for now. Save failures are logged to console only and are not surfaced in the UI.

**Exit-Save Failure Behavior**:
Use allow-exit **Exit Save Failure Outcome** as the canonical behavior in v1. If exit-save fails, navigation proceeds and failure is logged to console.

**Document Identity Generation**:
Use random-opaque **Document ID Strategy** as the canonical behavior in v1.

**Recency Ordering Timestamp**:
Use millisecond **Recency Timestamp Policy** as the canonical behavior in v1. Documents store `createdAt` and `updatedAt` as Unix epoch milliseconds from local runtime and order by `updatedAt` descending.

**Recency Tie-Break Behavior**:
Use deterministic **Recency Tie-Break Rule** as the canonical behavior in v1. Equal `updatedAt` values are ordered by Document identifier ascending.

**Import Timestamp Behavior**:
Use mixed-field **Import Timestamp Mapping** as the canonical behavior in v1. Import preserves `createdAt` and rewrites `updatedAt` to import time.

**Restore Timestamp Behavior**:
Use update-on-restore **Restore Timestamp Policy** as the canonical behavior in v1. Restoring a Document sets `updatedAt` to restore time.

**Archive Timestamp Behavior**:
Use update-on-archive **Archive Timestamp Policy** as the canonical behavior in v1. Archiving a Document sets `updatedAt` to archive time.

**Creation Timestamp Behavior**:
Use same-moment **Creation Timestamp Policy** as the canonical behavior in v1. Instant Creation sets `createdAt` and `updatedAt` to the same creation-time millisecond.

**Open-Without-Change Behavior**:
Use no-touch **Read-Only Timestamp Policy** as the canonical behavior in v1. Opening or reading a Document without changes leaves `updatedAt` unchanged.

**Title-Only Edit Behavior**:
Use update-on-title-edit **Title Edit Timestamp Policy** as the canonical behavior in v1. Changing only the Document Title updates `updatedAt`.

**CreatedAt Immutability**:
Use immutable **Creation Origin Invariant** as the canonical behavior in v1. `createdAt` never changes after initial creation.

**Import Completion Summary**:
Use count-based **Import Result Feedback** as the canonical behavior in v1. Import completion shows concise counts for imported documents and ID remaps.

**Backup Export Naming**:
Use timestamped **Export Filename Pattern** as the canonical behavior in v1. Export files use `documents-backup-YYYYMMDD-HHmmss.json`.

**Backup Filename Time Basis**:
Use local-time **Export Filename Timezone** as the canonical behavior in v1.

**Backup Metadata Versioning**:
Use full **Backup Version Metadata** as the canonical behavior in v1. Export includes both `schemaVersion` and `appVersion`.

**Backup Snapshot Metadata**:
Include **Backup Snapshot Timestamp** as the canonical behavior in v1. Export writes `exportedAt` as UTC epoch milliseconds.

**Future Schema Import Policy**:
Use reject-on-newer **Unsupported Schema Handling** as the canonical behavior in v1. Backups with unsupported newer schema versions are rejected atomically.

**Older Schema Import Policy**:
Use migrate-supported **Older Schema Migration** as the canonical behavior in v1. Known older schema versions are migrated to current schema during import.

**Migration Failure Policy**:
Use atomic-abort **Migration Failure Outcome** as the canonical behavior in v1. If migration fails, import writes nothing.

**Import Failure UX**:
Use concise-actionable **Import Error Messaging** as the canonical behavior in v1. User-facing errors show a clear reason and one next step.

**Import Success Destination**:
Use return-to-active-list **Post-Import Navigation** as the canonical behavior in v1. After successful import, the app navigates to the active Document List.

**Import List Highlighting**:
Use summary-only **Import Visual Emphasis** as the canonical behavior in v1. Imported documents are not visually highlighted in list views.

**Import Summary Detail Level**:
Use total-only **Import Summary Granularity** as the canonical behavior in v1.

**Operation Summary Retention**:
Use ephemeral-only **Operation History Retention** as the canonical behavior in v1. Import/export summaries are not retained after dismissal.

**Export Start Behavior**:
Use direct-start **Export Preflight Detail** as the canonical behavior in v1. Export begins without pre-export size estimate.

**Export Content Scope**:
Use full-state **Export Scope Policy** as the canonical behavior in v1. Export always includes active and archived Documents.

**Settings Backup Context Display**:
Use action-only **Settings Count Visibility** as the canonical behavior in v1. Settings does not display active, archived, or total document counts.

**Clear-All Prompt Flow**:
Use direct-confirmation **Clear-All Pre-Reminder** as the canonical behavior in v1. Clear All moves directly to typed confirmation without backup reminder.

**Clear-All Phrase Format**:
Use fixed **Clear-All Phrase Policy** as the canonical behavior in v1.

**Clear-All Phrase Validation**:
Use normalized **Clear-All Phrase Matching** as the canonical behavior in v1. Phrase matching is trim-normalized and case-insensitive.

**Clear-All Confirmation Detail**:
Use generic-warning **Clear-All Warning Detail** as the canonical behavior in v1. Clear-all confirmation shows a general irreversible warning without document counts.

**Clear-All Success Destination**:
Use return-to-active-empty **Post-Clear-All Navigation** as the canonical behavior in v1. After clear-all succeeds, the app navigates to the active list empty state.

**Clear-All Success Feedback**:
Use no-message **Post-Clear-All Messaging** as the canonical behavior in v1. No success message is shown after clear-all completion.

**Clear-All Data Scope**:
Use document-only **Clear-All Scope Boundary** as the canonical behavior in v1. Clear All removes document data only and does not reset app-level preferences/state.

**Backup Data Scope**:
Use document-only **Backup Payload Scope** as the canonical behavior in v1. Backup bundles include documents only and exclude app-level preferences/state.

**Export Operation Scope**:
Use full-bundle-only **Export Granularity** as the canonical behavior in v1.

**Import Payload Contract**:
Use full-bundle-only **Import Payload Shape** as the canonical behavior in v1. Import accepts only valid full-bundle backups and rejects partial payloads.

**Import File Acceptance**:
Use content-first **Import File Type Check** as the canonical behavior in v1. Valid bundle JSON content is accepted regardless of file extension.

**Import Size Handling**:
Use no-precheck **Import Size Gate** as the canonical behavior in v1. Import attempts parsing regardless of file size.

**Import Timeout Behavior**:
Use fail-on-timeout **Import Parse Timeout** as the canonical behavior in v1. If parse exceeds timeout, import aborts with a clear error and no writes.

**Import Timeout Setting**:
Use 20-second **Import Timeout Threshold** as the canonical behavior in v1.

**Import Retry Action**:
Use same-flow **Import Retry Flow** as the canonical behavior in v1. After timeout, the user can retry import immediately from the same settings flow.

**Import Retry Re-Pick**:
Use fresh-selection **Import Retry Selection State** as the canonical behavior in v1. After timeout, retry clears the previous file selection and prompts the user to choose again.

**Import Timeout Fixed Value**:
Use fixed **Import Timeout Configuration** as the canonical behavior in v1. The import timeout remains fixed at 20 seconds.

## Example Dialogue

Developer: When a user opens a Document from the Document List, do they see the Document Editor immediately?

Domain expert: Yes. The Document Editor shows the Document Title and the Document Body.

Developer: Does the Document Editor show markup tokens to the user?

Domain expert: No. The app uses Visual Editing and hides the storage format.

Developer: Is the Document Body stored as HTML?

Domain expert: No. It is stored as Lightweight Markup Source.

Developer: Are heading levels part of the content model or just display choices?

Domain expert: They are Block Styles inside the Document Body.

Developer: And bold, italic, and underline?

Domain expert: Those are Inline Styles applied inside the Document Body.

Developer: What happens when the user presses Enter inside an H2 block?

Domain expert: The next block stays H2 until the user changes the Block Style.

Developer: Does the Formatting Toolbar hide to save space?

Domain expert: No. The Formatting Toolbar stays visible so non-technical users always see the available formatting actions.

Developer: Does the user need to press Save before leaving the Document Editor?

Domain expert: No. The app uses Autosave, so recent changes are already persisted.

Developer: What does delete mean in the Document List?

Domain expert: The first removal action archives the Document. Only a second removal action permanently deletes it.

Developer: Do archived Documents stay mixed into the main Document List?

Domain expert: No. Active Documents appear in the Document List, and archived Documents appear in a separate Archive List.

Developer: What happens when the user taps New Document?

Domain expert: The app uses Instant Creation. It creates a blank Document immediately and opens the Document Editor with focus on the Document Title.

Developer: What appears in each Document List Row?

Domain expert: Only the Document Title. The list does not show timestamps or body previews in v1.

Developer: How are Documents ordered in the Document List?

Domain expert: The Document List uses most-recently-edited-first ordering, so edited Documents move to the top.

Developer: What happens when the user returns from the Document Editor to the Document List?

Domain expert: The app restores the previous Document List scroll position.

Developer: What does the Document List show when the Document Title is empty?

Domain expert: The Document List Row uses the first line of the Document Body as the List Label.

Developer: What happens when a newly created Document is left completely empty?

Domain expert: The app removes it automatically when the user exits the Document Editor.

Developer: What happens if a text selection is mixed for bold and the user taps Bold?

Domain expert: The app applies bold across the full selection.

Developer: Can users archive multiple Documents in one action?

Domain expert: No. In v1, list actions target one Document at a time.

Developer: Is search available in v1 list views?

Domain expert: No. v1 excludes List Search and uses recency plus scrolling.

Developer: What does pinnable mean for this app?

Domain expert: It must be an installable PWA that runs offline and launches in standalone mode from the home screen.

Developer: Where does a restored Document appear in the active Document List?

Domain expert: It appears at the top of the list.

Developer: What does offline caching include?

Domain expert: Only static app shell assets are cached by the service worker. Document data remains in local storage.

Developer: When does a downloaded app update become active?

Domain expert: The current editing session stays stable. The update applies on next launch.

Developer: What happens if the same Document is edited in two tabs?

Domain expert: v1 uses last-write-wins. The most recent write overwrites earlier writes.

Developer: How do users move Documents to a new device?

Domain expert: v1 provides manual export and import for all Documents, including archived Documents.

Developer: Can a user apply bold, italic, and underline to the same text at once?

Domain expert: Yes. Inline styles can be combined freely, and heading selection remains block-level.

Developer: What happens immediately after restoring a Document from Archive?

Domain expert: The user stays in the Archive List.

Developer: How are import conflicts handled when incoming identifiers already exist locally?

Domain expert: Local Documents stay unchanged. Conflicting imported Documents are added with new identifiers.

Developer: What happens to archived state during import?

Domain expert: Imported Documents keep their original active or archived state.

Developer: What format is used for export and import files?

Domain expert: A versioned JSON bundle is the standard format.

Developer: What happens when an import file is invalid or unsupported?

Domain expert: Import is rejected and no data is changed.

Developer: Can multiple Documents have the same title?

Domain expert: Yes. Titles can repeat, and Document identity comes from the identifier.

Developer: What happens when style buttons are tapped with no selected text?

Domain expert: The corresponding style is applied to newly typed text until toggled off.

Developer: How does v1 handle very large documents near local storage limits?

Domain expert: v1 does not impose a hard character cap. It warns only if a storage write fails.

Developer: How are archived Documents ordered in the Archive List?

Domain expert: The Archive List shows most recently archived Documents first.

Developer: What safeguard is required before Permanent Delete?

Domain expert: None. Permanent Delete executes immediately in v1.

Developer: Is there a global way to remove all local Documents?

Domain expert: Yes. v1 includes a Clear All Data action that removes active and archived Documents.

Developer: What confirmation is required for Clear All Data?

Domain expert: The user must type the required confirmation phrase before the action executes.

Developer: Does Clear All require any second confirmation or cooldown after phrase entry?

Domain expert: No. It executes immediately after the correct phrase is entered.

Developer: Is the required Clear All phrase shown plainly or hidden on the confirmation screen?

Domain expert: It is shown plainly in text.

Developer: Is clear-all input normalized while typing or only on submit?

Domain expert: It is normalized on submit only.

Developer: Is the Clear All input prefilled or empty by default?

Domain expert: It starts empty and uses hint text only.

Developer: Does the Clear All hint show the exact phrase or only generic guidance?

Domain expert: It shows the exact required phrase.

Developer: Are backup exports encrypted or password-protected in v1?

Domain expert: No. v1 exports plain versioned JSON and shows a privacy warning.

Developer: Does import support replacing all local data?

Domain expert: No. v1 import is additive-only.

Developer: What happens if a user clears a previously set Document Title?

Domain expert: The document remains valid, and the Document List falls back to the first body line.

Developer: If title is empty and body contains only spaces or line breaks, is that document considered empty?

Domain expert: Yes. Whitespace-only body content is treated as empty for cleanup behavior.

Developer: What happens when Enter is pressed on an empty heading block?

Domain expert: The next block is Normal paragraph, not another heading.

Developer: How does the always-visible toolbar behave on narrow mobile width?

Domain expert: The toolbar stays a single row and scrolls horizontally.

Developer: Where does cursor focus go when a document opens?

Domain expert: The editor opens with no initial focus until the user taps.

Developer: Does the keyboard open automatically when a document opens?

Domain expert: No. The keyboard stays closed until the user taps into title or body.

Developer: Does a document open in read-only or editable mode?

Domain expert: It opens in editable mode with controls visible, but no field is auto-focused.

Developer: When should the app prompt users to install the PWA?

Domain expert: v1 does not auto-prompt. Install is user-triggered from an explicit action.

Developer: Are formatting controls text-labeled or icon-only?

Domain expert: v1 uses text labels for formatting controls.

Developer: What happens if a user selects one word and taps H2?

Domain expert: The app applies H2 to the entire current block.

Developer: What happens when a selection spans multiple blocks and a block style is applied?

Domain expert: All selected blocks are converted to the chosen block style.

Developer: What happens when inline style is applied across a selection that spans multiple blocks?

Domain expert: Only the selected text range is styled, even when selection crosses block boundaries.

Developer: What happens when users paste rich content with unsupported formatting?

Domain expert: v1 keeps only supported styles and strips unsupported formatting.

Developer: What happens when pasted content contains hyperlinks?

Domain expert: The visible text is kept, and link behavior is removed.

Developer: How are pasted line breaks mapped to blocks?

Domain expert: Pasted paragraphs become separate Normal blocks, and blank-line paragraph breaks are preserved.

Developer: Does undo history persist after closing and reopening the app?

Domain expert: No. Undo/redo is available only in the current live editor session.

Developer: Does v1 implement custom keyboard shortcuts for formatting?

Domain expert: No. v1 relies on native browser/editor shortcut behavior.

Developer: What CTA appears when the active Document List is empty?

Domain expert: A single primary `New Document` action.

Developer: What does the active empty-state primary CTA say?

Domain expert: `Create Document`.

Developer: Does the empty active state also show Import or Settings actions?

Domain expert: No. It shows `Create Document` only.

Developer: What appears when the Archive List is empty?

Domain expert: A message with one primary action to return to the active Document List.

Developer: What does the empty Archive List CTA say?

Domain expert: `Back to Active List`.

Developer: Where is Import Backup available in v1?

Domain expert: Import Backup is available in settings only.

Developer: Where is Export Backup available in v1?

Domain expert: Export Backup is available in settings only.

Developer: Where is Install App available in v1?

Domain expert: Install App is available in settings only.

Developer: What are the backup action labels in settings?

Domain expert: `Export Backup` and `Import Backup`.

Developer: Where does Clear All Data live?

Domain expert: It lives in Settings.

Developer: Does Settings include an App section?

Domain expert: Yes. It includes an App section for install/update controls.

Developer: What does the App section contain?

Domain expert: Only install and update controls.

Developer: Within the App section, what comes first?

Domain expert: `Install App` appears before update info.

Developer: Is update info a separate row or subtext under Install App?

Domain expert: It is a separate row.

Developer: What is the update row labeled when no update is available?

Domain expert: `Up to date`.

Developer: Does the update row show version numbers?

Domain expert: No. It shows availability state only.

Developer: Is `Install App` shown after installation?

Domain expert: No. It is hidden once the app is already installed.

Developer: What happens to the update row when no update is available?

Domain expert: It stays visible and reads `Up to date`.

Developer: When an update is available, does tapping `Update App` start immediately or ask for confirmation?

Domain expert: It starts immediately.

Developer: If update start fails, what should the row do?

Domain expert: Revert to `Update App` and show a brief inline error.

Developer: How long should that inline update error stay visible?

Domain expert: It stays visible until leaving Settings.

Developer: While an update attempt is in progress, what should the row label show?

Domain expert: `Updating...`

Developer: While it shows `Updating...`, is the row tappable?

Domain expert: No. It is disabled until the current attempt finishes.

Developer: After a successful update download, what should the row show until relaunch?

Domain expert: `Update ready (restart app)`.

Developer: When the row says `Update ready (restart app)`, what happens on tap?

Domain expert: The app relaunches immediately.

Developer: After that relaunch, does Settings restore prior UI state or open fresh at top?

Domain expert: It opens fresh at top.

Developer: If relaunch fails, should the app show an error?

Domain expert: No. Stay in app silently.

Developer: After that silent relaunch failure, what should the update row show?

Domain expert: Keep `Update ready (restart app)` so the user can try again.

Developer: Should the App section show a last successful update time?

Domain expert: Yes. Show last successful update time under the update row.

Developer: What format should that update time use?

Domain expert: Relative time only.

Developer: How often should that relative update time refresh?

Domain expert: Refresh it when Settings is reopened.

Developer: In which update states should that last successful update time be visible?

Domain expert: Show it in all update states.

Developer: What if there has never been a successful update yet?

Domain expert: Hide the timestamp line until first success.

Developer: Where should that timestamp line appear?

Domain expert: Directly under the update row label.

Developer: Should that timestamp line be muted or same emphasis as the row label?

Domain expert: Use muted secondary text.

Developer: On narrow screens, should the timestamp wrap or truncate?

Domain expert: Truncate with ellipsis.

Developer: Should truncation keep the start or the end of the timestamp text?

Domain expert: Keep the start and truncate the end.

Developer: Should truncated timestamp text expand on tap or long-press?

Domain expert: No. Keep it non-interactive.

Developer: Should the timestamp line stay visible while the row shows `Updating...`?

Domain expert: No. Hide it during `Updating...`.

Developer: After `Updating...` completes, when should the timestamp line return?

Domain expert: It returns immediately when the row becomes `Update ready (restart app)`.

Developer: If `Updating...` fails and returns to `Update App`, when should the timestamp line return?

Domain expert: It returns immediately.

Developer: Should last-success update time be set at download completion or only after relaunch?

Domain expert: Set it at download completion.

Developer: If relaunch fails after that, should the timestamp roll back?

Domain expert: No. Keep the new timestamp.

Developer: Should timestamp wording say `Downloaded` or generic `Updated`?

Domain expert: Use explicit `Downloaded` wording.

Developer: Should wording ever switch to `Last checked`?

Domain expert: No. Keep `Downloaded` wording only.

Developer: Should timestamp text include a prefix label like `Last download:`?

Domain expert: No. Keep it concise without a prefix label.

Developer: Should timestamp text use sentence case or title case?

Domain expert: Use sentence case.

Developer: Should relative time use abbreviated units or full words?

Domain expert: Use abbreviated units.

Developer: For very recent downloads, should the line say `just now` or `0m ago`?

Domain expert: Use `just now`.

Developer: At what threshold should it switch from `just now` to `1m ago`?

Domain expert: 60 seconds.

Developer: For times over 24 hours, should the line stay relative or switch to absolute date/time?

Domain expert: Keep it relative with day units.

Developer: What is the maximum relative unit before clamping?

Domain expert: Switch to weeks after 7 days.

Developer: Should week values round down or to nearest?

Domain expert: Round down.

Developer: Should very large ages cap at a max label?

Domain expert: Yes. Cap at `52w+`.

Developer: Should the plus sign include a space in the cap label?

Domain expert: No. Use `52w+` with no space.

Developer: At one week, should it display as `1w` or `7d`?

Domain expert: Use `1w`.

Developer: Should week values be integer-only or allow decimals?

Domain expert: Integer weeks only.

Developer: At exactly 52 weeks, should it show `52w` or `52w+`?

Domain expert: Show `52w` at exactly 52 weeks; use `52w+` only above.

Developer: Should relative values be localized by device language or fixed English abbreviations?

Domain expert: Localize by device language.

Developer: If localization data is unavailable, should it fallback to English abbreviations or hide the timestamp?

Domain expert: Fallback to English abbreviations.

Developer: In English fallback, should near-zero text stay `just now` or use `0m`?

Domain expert: Keep `just now`.

Developer: Should fallback use the same 60-second threshold for `just now`?

Domain expert: Yes. Use the same 60-second threshold.

Developer: Should localized output use locale-specific numeral digits or always Latin digits?

Domain expert: Use locale-specific digits.

Developer: In English fallback mode, should digits stay locale-specific or be forced Latin?

Domain expert: Keep locale-specific digits.

Developer: Should there be spacing between number and unit in localized output?

Domain expert: No spacing between number and unit.

Developer: Should singular values use abbreviations or special-case words?

Domain expert: Keep abbreviated units consistently.

Developer: Should timestamp text always include `ago`, or omit it in compact mode?

Domain expert: Always include `ago`.

Developer: Should `just now` remain as an exception, or switch to strict `0m ago` consistency?

Domain expert: Use strict `0m ago` consistency.

Developer: Should timestamp text always include `Downloaded`, or allow a compact no-verb variant?

Domain expert: Always include `Downloaded`.

Developer: When truncated on narrow screens, should truncation preserve the beginning (`Downloaded…`) or the ending (`…2w ago`)?

Domain expert: Preserve the ending (`…2w ago`).

Developer: Should truncation be character-based or token-aware to keep complete `2w ago` groups?

Domain expert: Use character-based truncation.

Developer: If truncation cuts through time text (for example, `…w ago`), allow it or enforce minimum width fallback?

Domain expert: Allow partial fragments.

Developer: For truncated timestamp text, use three-dot `...` or single-character `…` ellipsis?

Domain expert: Use single-character `…` ellipsis.

Developer: When truncation happens, should ellipsis side stay fixed or follow locale text direction?

Domain expert: Use locale-aware side based on text direction.

Developer: For accessibility labels, should a truncated timestamp expose full text or only visible truncated text?

Domain expert: Expose full untruncated text for accessibility.

Developer: Should the App section stay above the destructive section?

Domain expert: Keep it above the destructive section.

Developer: What is the Clear All settings action labeled?

Domain expert: `Clear All Data`.

Developer: Where do Import, Export, and Install live in the app shell?

Domain expert: They are accessed from one settings/menu entry point.

Developer: What kind of UI opens when the user taps Settings?

Domain expert: A dedicated Settings screen opens.

Developer: When leaving Settings, where does Back return the user?

Domain expert: Back returns to the previous screen.

Developer: Can Settings deep-link directly to sections like Backup or Clear All?

Domain expert: No. v1 keeps Settings as a flat screen with no deep links.

Developer: How is the flat Settings screen organized?

Domain expert: It uses grouped sections for app, backup, and destructive actions.

Developer: Should Backup stay above App, or should App come first?

Domain expert: App comes first.

Developer: How are the sections in Settings visually presented?

Domain expert: As section headers with inline actions beneath.

Developer: How are grouped Settings sections separated visually?

Domain expert: With simple dividers.

Developer: Do Settings section headers include subtitles?

Domain expert: Yes. They include short subtitles.

Developer: Are Settings subtitles sentence-style or plain descriptive phrases?

Domain expert: They are plain descriptive phrases.

Developer: What style do Settings section actions use?

Domain expert: They appear as simple text links.

Developer: Should destructive Settings actions use stronger warning styling?

Domain expert: No. They use the same text-link style as other actions.

Developer: Are Clear All Data and Permanent Delete grouped into one Danger Zone section?

Domain expert: No. They remain in separate sections.

Developer: Are Settings subtitles always visible or only on larger screens?

Domain expert: They are always visible under every section header.

Developer: What color treatment do Settings subtitles use?

Domain expert: They use muted secondary text color.

Developer: Are row actions swipe-only or explicit controls?

Domain expert: v1 uses explicit visible controls for row actions.

Developer: Are row actions shown as separate buttons or a single row menu trigger?

Domain expert: Each row uses one visible overflow trigger with actions in a menu.

Developer: Which actions are available in an active document row menu?

Domain expert: `Open` and `Archive` only.

Developer: Which actions are available in an archived document row menu?

Domain expert: `Open`, `Restore`, and `Permanent Delete`.

Developer: What happens when an archived document is opened?

Domain expert: It opens in read-only mode until explicitly restored.

Developer: Can users restore directly from the archived read-only view?

Domain expert: Yes. The view includes a direct `Restore` action.

Developer: What happens immediately after restore from archived read-only view?

Domain expert: The same view stays open and switches to editable mode.

Developer: After restore and editing, where does Back go?

Domain expert: Back returns to the active Document List with preserved state.

Developer: How is autosave timed during typing and on exit?

Domain expert: v1 uses debounced autosave during edits and forces an immediate save when leaving the editor.

Developer: What does the user see when save fails?

Domain expert: For now, save failure is silent in the UI and logged only to console.

Developer: What happens if exit-save fails when leaving the editor?

Domain expert: The app still allows exit and logs the failure to console.

Developer: How are document identifiers generated?

Domain expert: v1 uses random opaque identifiers.

Developer: What timestamp precision and sort field define recency ordering?

Domain expert: v1 uses epoch milliseconds and sorts by `updatedAt` descending.

Developer: What happens when two documents have the same `updatedAt` value?

Domain expert: v1 uses a deterministic tie-break by Document identifier.

Developer: How are timestamps mapped during import?

Domain expert: Import keeps `createdAt` and rewrites `updatedAt` to import time.

Developer: Does restore update a document timestamp?

Domain expert: Yes. Restore sets `updatedAt` to restore time.

Developer: Does archive update a document timestamp?

Domain expert: Yes. Archive sets `updatedAt` to archive time.

Developer: How are timestamps initialized at instant document creation?

Domain expert: `createdAt` and `updatedAt` are both set to the creation-time millisecond.

Developer: Does opening a document without edits change recency timestamp?

Domain expert: No. `updatedAt` stays unchanged when no content or state mutation occurs.

Developer: Does changing only the title update `updatedAt`?

Domain expert: Yes. Title-only edits update `updatedAt`.

Developer: Can `createdAt` ever change after a document is created?

Domain expert: No. `createdAt` remains immutable.

Developer: What feedback appears after import completes?

Domain expert: v1 shows a concise summary with import and remap counts.

Developer: What filename pattern is used for backup export files?

Domain expert: `documents-backup-YYYYMMDD-HHmmss.json`.

Developer: What time basis is used in backup filename timestamps?

Domain expert: Backup filename timestamps use local device time.

Developer: Which version metadata fields are included in backup JSON?

Domain expert: Backup JSON includes both `schemaVersion` and `appVersion`.

Developer: Does backup JSON include an explicit snapshot export timestamp?

Domain expert: Yes. Backup JSON includes `exportedAt` in UTC epoch milliseconds.

Developer: What happens when import sees a newer unsupported schema version?

Domain expert: Import is rejected atomically as unsupported schema.

Developer: What happens when import sees a supported older schema version?

Domain expert: The backup is migrated to current schema during import.

Developer: What happens if migration fails for a supported older schema backup?

Domain expert: Import aborts atomically with no writes.

Developer: How detailed are import failure messages shown to users?

Domain expert: v1 shows a clear reason and one next step, without raw technical payload.

Developer: Where does the app navigate after successful import from settings?

Domain expert: It automatically returns to the active Document List.

Developer: Are imported documents visually highlighted in the list after import?

Domain expert: No. v1 relies on import summary feedback without list highlighting.

Developer: How detailed is the import summary count breakdown?

Domain expert: v1 shows total counts only.

Developer: Are import/export summaries retained after dismissal?

Domain expert: No. v1 does not retain operation history.

Developer: Does export show file-size estimate before starting?

Domain expert: No. v1 starts export directly without pre-size estimate.

Developer: Which documents are included in export scope?

Domain expert: v1 export always includes both active and archived Documents.

Developer: Does settings show document counts near backup actions?

Domain expert: No. v1 settings shows actions without document counts.

Developer: Is a backup reminder shown before Clear All confirmation?

Domain expert: No. v1 goes directly to typed confirmation.

Developer: Is the Clear All confirmation phrase fixed or dynamic?

Domain expert: v1 uses a fixed phrase.

Developer: Is the Clear All phrase match case-sensitive and whitespace-sensitive?

Domain expert: No. Matching is case-insensitive and trim-normalized.

Developer: Does clear-all confirmation show document counts?

Domain expert: No. v1 shows a generic irreversible warning without counts.

Developer: Where does the app navigate after clear-all succeeds?

Domain expert: It navigates to the active list empty state.

Developer: Is a success message shown after clear-all completion?

Domain expert: No. v1 shows no post-clear-all success message.

Developer: Does Clear All reset app preferences or only documents?

Domain expert: It clears document data only and leaves app-level state unchanged.

Developer: Does backup include app-level preferences/state?

Domain expert: No. Backup includes document data only.

Developer: Does v1 support per-document export?

Domain expert: No. v1 supports full-bundle export only.

Developer: Does v1 import accept partial or single-document backup-like payloads?

Domain expert: No. v1 import accepts full-bundle backups only.

Developer: Is import gated by `.json` extension or by actual content validity?

Domain expert: v1 accepts files based on valid bundle content, regardless of extension.

Developer: Is there a pre-parse maximum file-size rejection for import?

Domain expert: No. v1 attempts parsing regardless of file size.

Developer: What happens if import parsing takes too long?

Domain expert: Import aborts on timeout with a clear error and no writes.

Developer: What timeout threshold should import parsing use?

Domain expert: v1 uses a 20-second timeout threshold.

Developer: Can the user retry import immediately after a timeout?

Domain expert: Yes. Retry is available in the same settings flow.

Developer: After retrying import, is the previous file selection preserved?

Domain expert: No. Retry clears the previous selection and asks the user to pick a file again.

Developer: Can the import timeout be adjusted in settings?

Domain expert: No. v1 keeps a fixed 20-second timeout.
