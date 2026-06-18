import { qs } from "../../shared/dom.js";

const STORAGE_KEY = "wordprocessor_documents_v1";
const LAST_OPENED_KEY = "wordprocessor_last_opened_id";
const SAVE_DELAY = 180;
const BLOCK_TYPES = new Set(["p", "h1", "h2", "li"]);
const TAG_FOR_MARK = { b: "B", i: "I", u: "U" };

const state = {
  view: "list",
  docs: loadDocuments(),
  currentId: null,
  selectedListId: loadLastOpenedId(),
  listScrollTop: 0,
  saveTimer: 0
};

if (!state.docs.some((doc) => doc.id === state.selectedListId)) {
  state.selectedListId = null;
}

const els = {
  backBtn: qs("#back-btn"),
  toolbarLabel: qs("#toolbar-label"),
  toolbarTitle: qs("#toolbar-title"),
  newDocBtn: qs("#new-doc-btn"),
  editorControls: qs("#editor-controls"),
  blockStyle: qs("#block-style"),
  listView: qs("#list-view"),
  editorView: qs("#editor-view"),
  documentList: qs("#document-list"),
  emptyState: qs("#empty-state"),
  docCount: qs("#doc-count"),
  titleInput: qs("#title-input"),
  editorBody: qs("#editor-body")
};

bindEvents();
showListView();

function bindEvents() {
  els.newDocBtn?.addEventListener("click", () => {
    const doc = createDocument();
    state.docs.unshift(doc);
    state.selectedListId = doc.id;
    persistSoon();
    openEditor(doc.id, "title");
  });

  els.backBtn?.addEventListener("click", returnToList);

  els.titleInput?.addEventListener("input", () => {
    syncCurrentDocument(true);
    updateToolbar();
  });

  els.blockStyle?.addEventListener("change", () => {
    const block = getActiveBlock();
    if (!block) return;
    block.dataset.block = normalizeBlockType(els.blockStyle.value);
    block.focus();
    syncCurrentDocument(true);
    updateToolbar();
  });

  els.editorBody?.addEventListener("click", updateToolbar);
  els.editorBody?.addEventListener("focusin", updateToolbar);
  els.editorBody?.addEventListener("input", () => syncCurrentDocument(true));
  els.editorBody?.addEventListener("keydown", onEditorKeyDown);
  els.editorBody?.addEventListener("paste", onEditorPaste);

  document.addEventListener("selectionchange", () => {
    if (state.view === "editor") updateToolbar();
  });

  document.querySelectorAll(".mark-btn").forEach((button) => {
    button.addEventListener("click", () => toggleInlineMark(button.dataset.mark));
  });
}

function showListView() {
  state.view = "list";
  els.listView?.classList.remove("hidden");
  els.editorView?.classList.add("hidden");
  renderList();
  updateToolbar();
  requestAnimationFrame(() => {
    if (!els.listView) return;
    els.listView.scrollTop = state.listScrollTop;
    const active = els.documentList?.querySelector(`[data-id="${CSS.escape(state.selectedListId || "")}"]`);
    active?.scrollIntoView({ block: "nearest" });
  });
}

function openEditor(id, focusTarget = "body") {
  const doc = state.docs.find((item) => item.id === id);
  if (!doc) return;
  state.currentId = id;
  state.selectedListId = id;
  localStorage.setItem(LAST_OPENED_KEY, id);
  els.listView && (state.listScrollTop = els.listView.scrollTop);
  els.listView?.classList.add("hidden");
  els.editorView?.classList.remove("hidden");
  state.view = "editor";
  renderEditor(doc);
  updateToolbar();
  requestAnimationFrame(() => {
    if (focusTarget === "title") {
      els.titleInput?.focus();
      els.titleInput?.select();
      return;
    }
    getActiveBlock()?.focus();
  });
}

function returnToList() {
  flushPersist();
  syncCurrentDocument(false);
  cleanupEmptyDocument();
  state.currentId = null;
  showListView();
}

function renderList() {
  const docs = state.docs.slice().sort(sortDocs);
  state.docs = docs;
  if (els.documentList) els.documentList.textContent = "";
  docs.forEach((doc) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "doc-row";
    row.dataset.id = doc.id;
    if (doc.id === state.selectedListId) row.classList.add("active");

    const label = document.createElement("span");
    label.className = "doc-label";
    label.textContent = getDocumentLabel(doc);

    const preview = document.createElement("span");
    preview.className = "doc-preview";
    preview.textContent = getDocumentPreview(doc);

    const meta = document.createElement("span");
    meta.className = "doc-meta";
    meta.textContent = new Date(doc.updatedAt).toLocaleString();

    row.append(label, preview, meta);
    row.addEventListener("click", () => {
      state.selectedListId = doc.id;
      state.listScrollTop = els.listView?.scrollTop || 0;
      openEditor(doc.id, "body");
    });
    els.documentList?.append(row);
  });

  if (els.docCount) {
    els.docCount.textContent = `${docs.length} ${docs.length === 1 ? "document" : "documents"}`;
  }
  els.emptyState?.classList.toggle("hidden", docs.length > 0);
}

function renderEditor(doc) {
  if (els.titleInput) els.titleInput.value = doc.title;
  if (!els.editorBody) return;
  els.editorBody.textContent = "";
  const blocks = parseBodySource(doc.bodySource);
  blocks.forEach((block) => els.editorBody.append(createBlock(block.type, block.html)));
  ensureEditorBlock();
}

function updateToolbar() {
  const currentDoc = getCurrentDocument();
  const inEditor = state.view === "editor" && currentDoc;
  els.backBtn?.classList.toggle("hidden", !inEditor);
  els.newDocBtn?.classList.toggle("hidden", !!inEditor);
  els.editorControls?.classList.toggle("hidden", !inEditor);
  if (!inEditor) {
    if (els.toolbarLabel) els.toolbarLabel.textContent = "Wordprocessor";
    if (els.toolbarTitle) els.toolbarTitle.textContent = "All documents";
    return;
  }
  if (els.toolbarLabel) els.toolbarLabel.textContent = "Editing";
  if (els.toolbarTitle) els.toolbarTitle.textContent = getDocumentLabel(currentDoc);
  const activeBlock = getActiveBlock();
  if (els.blockStyle && activeBlock) els.blockStyle.value = normalizeBlockType(activeBlock.dataset.block);
  updateMarkButtons(activeBlock);
}

function updateMarkButtons(block) {
  const range = getSelectionRange(block);
  document.querySelectorAll(".mark-btn").forEach((button) => {
    const mark = button.dataset.mark;
    const active = !!range && rangeHasMark(range, block, TAG_FOR_MARK[mark]);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function onEditorKeyDown(event) {
  const block = findBlock(event.target);
  if (!block) return;
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    const nextType = block.dataset.block === "li" ? "li" : block.dataset.block === "p" ? "p" : "p";
    const nextBlock = createBlock(nextType, "");
    block.after(nextBlock);
    focusBlock(nextBlock);
    syncCurrentDocument(true);
  }
}

function onEditorPaste(event) {
  const block = findBlock(event.target);
  if (!block) return;
  event.preventDefault();
  const text = (event.clipboardData?.getData("text/plain") || "").replace(/\r?\n+/g, " ");
  if (!text) return;
  document.execCommand("insertText", false, text);
}

function toggleInlineMark(mark) {
  const tagName = TAG_FOR_MARK[mark];
  const block = getActiveBlock();
  const range = getSelectionRange(block);
  if (!block || !range || range.collapsed) return;

  const apply = !rangeHasMark(range, block, tagName);
  const fragment = range.extractContents();
  const next = apply ? wrapFragment(fragment, tagName) : stripMark(fragment, tagName);
  range.insertNode(next);
  block.normalize();
  focusBlock(block);
  syncCurrentDocument(true);
  updateToolbar();
}

function syncCurrentDocument(schedule) {
  const doc = getCurrentDocument();
  if (!doc || !els.titleInput || !els.editorBody) return;
  ensureEditorBlock();
  const title = els.titleInput.value;
  const bodySource = serializeBodySource();
  if (doc.title === title && doc.bodySource === bodySource) return;
  doc.title = title;
  doc.bodySource = bodySource;
  doc.updatedAt = Date.now();
  state.selectedListId = doc.id;
  if (schedule) persistSoon();
}

function cleanupEmptyDocument() {
  const id = state.selectedListId;
  const index = state.docs.findIndex((doc) => doc.id === id);
  if (index < 0) return;
  const doc = state.docs[index];
  if (doc.title.trim() || getPlainBodyText(doc.bodySource).trim()) return;
  state.docs.splice(index, 1);
  state.selectedListId = state.docs[0]?.id || null;
  persistNow();
}

function persistSoon() {
  clearTimeout(state.saveTimer);
  state.saveTimer = window.setTimeout(persistNow, SAVE_DELAY);
}

function flushPersist() {
  if (!state.saveTimer) return;
  clearTimeout(state.saveTimer);
  state.saveTimer = 0;
  persistNow();
}

function persistNow() {
  state.saveTimer = 0;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.docs));
  if (state.selectedListId) localStorage.setItem(LAST_OPENED_KEY, state.selectedListId);
  else localStorage.removeItem(LAST_OPENED_KEY);
}

function getCurrentDocument() {
  return state.docs.find((doc) => doc.id === state.currentId) || null;
}

function createDocument() {
  const now = Date.now();
  return { id: `${now}-${Math.random().toString(36).slice(2, 8)}`, title: "", bodySource: "p|", createdAt: now, updatedAt: now };
}

function sortDocs(a, b) {
  return b.updatedAt - a.updatedAt;
}

function loadDocuments() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeDocument).sort(sortDocs);
  } catch {
    return [];
  }
}

function loadLastOpenedId() {
  return localStorage.getItem(LAST_OPENED_KEY) || null;
}

function normalizeDocument(doc) {
  const now = Date.now();
  return {
    id: typeof doc?.id === "string" ? doc.id : `${now}-${Math.random().toString(36).slice(2, 8)}`,
    title: typeof doc?.title === "string" ? doc.title : "",
    bodySource: typeof doc?.bodySource === "string" ? doc.bodySource : "p|",
    createdAt: Number(doc?.createdAt) || now,
    updatedAt: Number(doc?.updatedAt) || now
  };
}

function getDocumentLabel(doc) {
  const title = doc.title.trim();
  if (title) return title;
  const firstLine = getPlainBodyText(doc.bodySource).split("\n").find((line) => line.trim());
  return firstLine?.trim() || "Untitled";
}

function getDocumentPreview(doc) {
  const text = getPlainBodyText(doc.bodySource).trim();
  return text || "Blank document";
}

function ensureEditorBlock() {
  if (!els.editorBody) return;
  if (els.editorBody.children.length > 0) return;
  els.editorBody.append(createBlock("p", ""));
}

function createBlock(type, html) {
  const block = document.createElement("div");
  block.className = "editor-block";
  block.dataset.block = normalizeBlockType(type);
  block.contentEditable = "true";
  block.spellcheck = true;
  block.innerHTML = html;
  if (!block.textContent && !block.querySelector("br")) block.innerHTML = "";
  return block;
}

function parseBodySource(source) {
  const lines = typeof source === "string" && source ? source.split("\n") : [];
  const blocks = lines.map((line) => {
    const idx = line.indexOf("|");
    const type = normalizeBlockType(idx < 0 ? "p" : line.slice(0, idx));
    const markup = idx < 0 ? line : line.slice(idx + 1);
    return { type, html: markupToHtml(markup) };
  }).filter((block) => block.html || block.type);
  return blocks.length ? blocks : [{ type: "p", html: "" }];
}

function serializeBodySource() {
  if (!els.editorBody) return "p|";
  const lines = Array.from(els.editorBody.children)
    .map((block) => `${normalizeBlockType(block.dataset.block)}|${nodeToMarkup(block)}`)
    .filter((line) => line !== "p|" || els.editorBody.children.length === 1 || line.trim() !== "");
  return lines.join("\n") || "p|";
}

function nodeToMarkup(node) {
  if (node.nodeType === Node.TEXT_NODE) return escapeMarkup(node.nodeValue || "");
  if (node.nodeType !== Node.ELEMENT_NODE) return "";
  const tag = node.nodeName;
  if (tag === "BR") return "\\n";
  const children = Array.from(node.childNodes).map(nodeToMarkup).join("");
  if (tag === "B" || tag === "STRONG") return `[b]${children}[/b]`;
  if (tag === "I" || tag === "EM") return `[i]${children}[/i]`;
  if (tag === "U") return `[u]${children}[/u]`;
  return children;
}

function markupToHtml(markup) {
  const root = document.createElement("div");
  const stack = [root];
  let index = 0;
  let text = "";

  const flush = () => {
    if (!text) return;
    stack[stack.length - 1].append(document.createTextNode(text));
    text = "";
  };

  while (index < markup.length) {
    const char = markup[index];
    if (char === "\\") {
      const next = markup[index + 1];
      text += next === "n" ? "\n" : next === "p" ? "|" : next || "";
      index += 2;
      continue;
    }
    const token = matchToken(markup, index);
    if (!token) {
      text += char;
      index += 1;
      continue;
    }
    flush();
    if (token.close) {
      if (stack.length > 1 && stack[stack.length - 1].dataset.mark === token.name) stack.pop();
    } else {
      const el = document.createElement(token.name);
      el.dataset.mark = token.name;
      stack[stack.length - 1].append(el);
      stack.push(el);
    }
    index += token.length;
  }

  flush();
  return root.innerHTML;
}

function matchToken(markup, index) {
  const tokens = ["[b]", "[/b]", "[i]", "[/i]", "[u]", "[/u]"];
  const token = tokens.find((item) => markup.startsWith(item, index));
  if (!token) return null;
  return {
    name: token.includes("b") ? "b" : token.includes("i") ? "i" : "u",
    close: token[1] === "/",
    length: token.length
  };
}

function escapeMarkup(text) {
  return text.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\|/g, "\\p").replace(/\[/g, "\\[").replace(/\]/g, "\\]");
}

function getPlainBodyText(source) {
  const lines = typeof source === "string" && source ? source.split("\n") : [];
  return lines.map((line) => plainFromMarkup(line.includes("|") ? line.slice(line.indexOf("|") + 1) : line)).join("\n");
}

function plainFromMarkup(markup) {
  let text = "";
  for (let index = 0; index < markup.length; index += 1) {
    if (markup[index] === "\\") {
      const next = markup[index + 1];
      text += next === "n" ? "\n" : next === "p" ? "|" : next || "";
      index += 1;
      continue;
    }
    const token = matchToken(markup, index);
    if (token) {
      index += token.length - 1;
      continue;
    }
    text += markup[index];
  }
  return text;
}

function normalizeBlockType(type) {
  return BLOCK_TYPES.has(type) ? type : "p";
}

function findBlock(node) {
  return node instanceof Element ? node.closest(".editor-block") : node?.parentElement?.closest(".editor-block") || null;
}

function getActiveBlock() {
  const selection = document.getSelection();
  return findBlock(selection?.anchorNode) || qs(".editor-block", els.editorBody || undefined);
}

function getSelectionRange(block) {
  const selection = document.getSelection();
  if (!selection || !selection.rangeCount) return null;
  const range = selection.getRangeAt(0);
  if (!block) return null;
  const startBlock = findBlock(range.startContainer);
  const endBlock = findBlock(range.endContainer);
  if (startBlock !== block || endBlock !== block) return null;
  return range;
}

function rangeHasMark(range, block, tagName) {
  return getIntersectingTextNodes(block, range).some((node) => hasAncestorTag(node, block, tagName));
}

function getIntersectingTextNodes(block, range) {
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let node = walker.nextNode();
  while (node) {
    if (node.nodeValue && range.intersectsNode(node)) nodes.push(node);
    node = walker.nextNode();
  }
  return nodes;
}

function hasAncestorTag(node, root, tagName) {
  let current = node.parentNode;
  while (current && current !== root) {
    if (current.nodeName === tagName) return true;
    current = current.parentNode;
  }
  return false;
}

function wrapFragment(fragment, tagName) {
  const el = document.createElement(tagName.toLowerCase());
  el.append(fragment);
  return el;
}

function stripMark(fragment, tagName) {
  const out = document.createDocumentFragment();
  Array.from(fragment.childNodes).forEach((node) => out.append(stripMarkNode(node, tagName)));
  return out;
}

function stripMarkNode(node, tagName) {
  if (node.nodeType === Node.TEXT_NODE) return node.cloneNode(true);
  if (node.nodeType !== Node.ELEMENT_NODE) return document.createDocumentFragment();
  const isTarget = node.nodeName === tagName;
  const wrap = !isTarget && ["B", "I", "U"].includes(node.nodeName);
  const container = wrap ? document.createElement(node.nodeName.toLowerCase()) : document.createDocumentFragment();
  Array.from(node.childNodes).forEach((child) => container.append(stripMarkNode(child, tagName)));
  return container;
}

function focusBlock(block) {
  block.focus();
  const selection = document.getSelection();
  const range = document.createRange();
  range.selectNodeContents(block);
  range.collapse(false);
  selection?.removeAllRanges();
  selection?.addRange(range);
}