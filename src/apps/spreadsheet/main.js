const ROWS = 100;
const COLS = 10;
const SHEETS_KEY = 'spreadsheet_sheets';
const ACTIVE_SHEET_KEY = 'spreadsheet_active_sheet';
const LEGACY_GRID_KEY = 'spreadsheet_grid';
const LEGACY_FORMULAS_KEY = 'spreadsheet_formulas';
const SHEET_PREFIX = 'spreadsheet_data_';
const KEYBOARD_OPEN_DELTA = 120;

const state = {
  sheets: {},
  activeSheet: 'Sheet1',
  selectedCell: null,
  activeCell: null,
  editInput: null,
  formulaInput: null,
  sheetNameEl: null,
  sheetMenuEl: null,
  sheetButtonEl: null,
  gridContainer: null
};

function createEmptyGrid() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(''));
}

function createSheetData() {
  return { grid: createEmptyGrid(), formulas: {}, dependents: {} };
}

function currentSheet() {
  if (!state.sheets[state.activeSheet]) {
    state.sheets[state.activeSheet] = createSheetData();
  }
  return state.sheets[state.activeSheet];
}

function hasEditableFocus() {
  const active = document.activeElement;
  return !!active && active.matches('input, textarea, [contenteditable="true"]');
}

function updateViewportMetrics() {
  const root = document.documentElement;
  const viewport = window.visualViewport;
  const height = viewport ? viewport.height : window.innerHeight;
  const offsetTop = viewport ? viewport.offsetTop : 0;
  root.style.setProperty('--app-vh', `${Math.round(height)}px`);
  root.style.setProperty('--vv-top', `${Math.max(0, Math.round(offsetTop))}px`);
  const keyboardLikelyOpen = !!viewport && hasEditableFocus() && (window.innerHeight - viewport.height > KEYBOARD_OPEN_DELTA);
  root.classList.toggle('keyboard-open', keyboardLikelyOpen);
}

function bindViewportMetrics() {
  updateViewportMetrics();
  window.addEventListener('resize', updateViewportMetrics);
  window.addEventListener('orientationchange', updateViewportMetrics);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', updateViewportMetrics);
    window.visualViewport.addEventListener('scroll', updateViewportMetrics);
  }
  document.addEventListener('focusin', () => setTimeout(updateViewportMetrics, 40));
  document.addEventListener('focusout', () => setTimeout(updateViewportMetrics, 120));
}

function colIndexToLetter(index) {
  return String.fromCharCode(65 + index);
}

function cellAddressToCoords(address) {
  return { row: parseInt(address.slice(1), 10) - 1, col: address.charCodeAt(0) - 65 };
}

function coordsToCellAddress(row, col) {
  return `${colIndexToLetter(col)}${row + 1}`;
}

function parseStoredJson(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error(`Failed to parse ${key}`, error);
    return fallback;
  }
}

function getSheetKey(name) {
  return `${SHEET_PREFIX}${name}`;
}

function normalizeSheetName(name) {
  return name.trim().replace(/\s+/g, ' ');
}

function getSheetNames() {
  return Object.keys(state.sheets);
}

function saveSheetList() {
  localStorage.setItem(SHEETS_KEY, JSON.stringify(getSheetNames()));
}

function saveActiveSheetName() {
  localStorage.setItem(ACTIVE_SHEET_KEY, state.activeSheet);
}

function saveCurrentSheet() {
  localStorage.setItem(getSheetKey(state.activeSheet), JSON.stringify(currentSheet()));
}

function buildDependencyMap(sheet = currentSheet()) {
  sheet.dependents = {};
  Object.entries(sheet.formulas).forEach(([formulaAddr, formula]) => {
    extractCellReferences(formula).forEach((ref) => {
      if (!sheet.dependents[ref]) sheet.dependents[ref] = [];
      if (!sheet.dependents[ref].includes(formulaAddr)) sheet.dependents[ref].push(formulaAddr);
    });
  });
}

function loadSheet(name) {
  const parsed = parseStoredJson(getSheetKey(name), null);
  const sheet = createSheetData();
  if (parsed && Array.isArray(parsed.grid)) sheet.grid = parsed.grid;
  if (parsed && parsed.formulas && typeof parsed.formulas === 'object') sheet.formulas = parsed.formulas;
  if (parsed && parsed.dependents && typeof parsed.dependents === 'object') sheet.dependents = parsed.dependents;
  buildDependencyMap(sheet);
  return sheet;
}

function migrateLegacyData() {
  const legacyGrid = parseStoredJson(LEGACY_GRID_KEY, null);
  const legacyFormulas = parseStoredJson(LEGACY_FORMULAS_KEY, {});
  if (!legacyGrid) return false;
  state.sheets = { Sheet1: createSheetData() };
  state.activeSheet = 'Sheet1';
  state.sheets.Sheet1.grid = Array.isArray(legacyGrid) ? legacyGrid : createEmptyGrid();
  state.sheets.Sheet1.formulas = legacyFormulas && typeof legacyFormulas === 'object' ? legacyFormulas : {};
  buildDependencyMap(state.sheets.Sheet1);
  saveSheetList();
  saveActiveSheetName();
  localStorage.setItem(getSheetKey('Sheet1'), JSON.stringify(state.sheets.Sheet1));
  localStorage.removeItem(LEGACY_GRID_KEY);
  localStorage.removeItem(LEGACY_FORMULAS_KEY);
  return true;
}

function loadWorkbook() {
  if (migrateLegacyData()) return;
  const storedNames = parseStoredJson(SHEETS_KEY, []);
  const names = Array.isArray(storedNames) && storedNames.length ? storedNames : ['Sheet1'];
  state.sheets = {};
  names.forEach((name) => {
    state.sheets[name] = loadSheet(name);
  });
  const storedActive = localStorage.getItem(ACTIVE_SHEET_KEY);
  state.activeSheet = state.sheets[storedActive] ? storedActive : names[0];
  saveSheetList();
  saveActiveSheetName();
  saveCurrentSheet();
}

function getStoredCellValue(row, col) {
  return currentSheet().grid[row][col] || '';
}

function getCellNumericValue(row, col, seen) {
  const value = getCellDisplayValue(row, col, seen);
  if (typeof value === 'number') return value;
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function getRangeValues(startAddr, endAddr, seen) {
  const start = cellAddressToCoords(startAddr);
  const end = cellAddressToCoords(endAddr);
  const values = [];
  for (let row = Math.min(start.row, end.row); row <= Math.max(start.row, end.row); row += 1) {
    for (let col = Math.min(start.col, end.col); col <= Math.max(start.col, end.col); col += 1) {
      if (row >= 0 && row < ROWS && col >= 0 && col < COLS) {
        values.push(getCellNumericValue(row, col, seen));
      }
    }
  }
  return values;
}

function extractCellReferences(formula) {
  const refs = new Set();
  const ranges = formula.match(/([A-J]\d{1,3}):([A-J]\d{1,3})/g) || [];
  ranges.forEach((range) => {
    const [startAddr, endAddr] = range.split(':');
    const start = cellAddressToCoords(startAddr);
    const end = cellAddressToCoords(endAddr);
    for (let row = Math.min(start.row, end.row); row <= Math.max(start.row, end.row); row += 1) {
      for (let col = Math.min(start.col, end.col); col <= Math.max(start.col, end.col); col += 1) {
        if (row >= 0 && row < ROWS && col >= 0 && col < COLS) refs.add(coordsToCellAddress(row, col));
      }
    }
  });
  (formula.match(/[A-J]\d{1,3}/g) || []).forEach((ref) => {
    const { row, col } = cellAddressToCoords(ref);
    if (row >= 0 && row < ROWS && col >= 0 && col < COLS) refs.add(ref);
  });
  return Array.from(refs);
}

function parseFormulaExpression(formula, seen) {
  let expr = formula.slice(1).trim();
  expr = expr.replace(/([A-J]\d{1,3}):([A-J]\d{1,3})/g, (_, startAddr, endAddr) => JSON.stringify(getRangeValues(startAddr, endAddr, seen)));
  expr = expr.replace(/SUM\s*\(\s*(\[[^\]]*\]|[^\)]+)\s*\)/gi, (_, arg) => `(${arg}).reduce((sum,value)=>sum+(Number(value)||0),0)`);
  expr = expr.replace(/AVG\s*\(\s*(\[[^\]]*\]|[^\)]+)\s*\)/gi, (_, arg) => `((items=>items.length?items.reduce((sum,value)=>sum+(Number(value)||0),0)/items.length:0)(${arg}))`);
  expr = expr.replace(/[A-J]\d{1,3}/g, (address) => {
    const { row, col } = cellAddressToCoords(address);
    if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return '0';
    return String(getCellNumericValue(row, col, seen));
  });
  return expr;
}

function evaluateFormula(formula, row, col, seen = new Set()) {
  const address = coordsToCellAddress(row, col);
  if (seen.has(address)) return '#CYCLE';
  const nextSeen = new Set(seen);
  nextSeen.add(address);
  try {
    const result = new Function(`return ${parseFormulaExpression(formula, nextSeen)}`)();
    if (typeof result === 'number' && !Number.isFinite(result)) return '#INF';
    if (Number.isNaN(result)) return '#NAN';
    return result;
  } catch (error) {
    return '#ERROR';
  }
}

function getCellDisplayValue(row, col, seen = new Set()) {
  const stored = getStoredCellValue(row, col);
  if (stored.startsWith('=')) return evaluateFormula(stored, row, col, seen);
  const numeric = parseFloat(stored);
  return stored !== '' && Number.isFinite(numeric) && String(numeric) === stored.trim() ? numeric : stored;
}

function setCellValue(row, col, value) {
  const normalized = value.trim();
  const sheet = currentSheet();
  const address = coordsToCellAddress(row, col);
  sheet.grid[row][col] = normalized;
  if (normalized.startsWith('=')) {
    sheet.formulas[address] = normalized;
  } else {
    delete sheet.formulas[address];
  }
  buildDependencyMap(sheet);
  saveCurrentSheet();
}

function updateSheetHeader() {
  state.sheetNameEl.textContent = state.activeSheet;
}

function updateFormulaBar(fromActiveInput = false) {
  if (!state.formulaInput) return;
  if (!state.selectedCell) {
    state.formulaInput.value = '';
    state.formulaInput.disabled = true;
    state.formulaInput.placeholder = 'Select a cell to edit';
    return;
  }
  state.formulaInput.disabled = false;
  const { row, col } = state.selectedCell;
  const address = coordsToCellAddress(row, col);
  state.formulaInput.placeholder = address;
  state.formulaInput.value = fromActiveInput && state.editInput ? state.editInput.value : getStoredCellValue(row, col);
}

function renderSheetMenu() {
  const list = document.getElementById('sheet-list');
  list.innerHTML = '';
  getSheetNames().forEach((name) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    if (name === state.activeSheet) button.classList.add('active');
    button.addEventListener('click', () => switchSheet(name));
    list.appendChild(button);
  });
  const deleteButton = document.getElementById('sheet-delete-btn');
  deleteButton.disabled = getSheetNames().length === 1;
}

function closeSheetMenu() {
  state.sheetMenuEl.classList.add('hidden');
  state.sheetMenuEl.setAttribute('aria-hidden', 'true');
  state.sheetButtonEl.setAttribute('aria-expanded', 'false');
}

function openSheetMenu() {
  renderSheetMenu();
  state.sheetMenuEl.classList.remove('hidden');
  state.sheetMenuEl.setAttribute('aria-hidden', 'false');
  state.sheetButtonEl.setAttribute('aria-expanded', 'true');
}

function toggleSheetMenu() {
  if (state.sheetMenuEl.classList.contains('hidden')) {
    openSheetMenu();
  } else {
    closeSheetMenu();
  }
}

function renderGrid() {
  const container = state.gridContainer;
  container.innerHTML = '';
  const table = document.createElement('table');
  table.className = 'grid-table';
  const headerRow = document.createElement('tr');
  headerRow.className = 'header-row';
  const cornerCell = document.createElement('th');
  headerRow.appendChild(cornerCell);
  for (let col = 0; col < COLS; col += 1) {
    const heading = document.createElement('th');
    heading.className = 'col-header';
    heading.textContent = colIndexToLetter(col);
    headerRow.appendChild(heading);
  }
  table.appendChild(headerRow);
  for (let row = 0; row < ROWS; row += 1) {
    const rowEl = document.createElement('tr');
    const rowHeader = document.createElement('th');
    rowHeader.className = 'row-header';
    rowHeader.textContent = row + 1;
    rowEl.appendChild(rowHeader);
    for (let col = 0; col < COLS; col += 1) {
      const cell = document.createElement('td');
      const display = getCellDisplayValue(row, col);
      cell.className = 'cell';
      if (typeof display === 'string' && display.startsWith('#')) cell.classList.add('error');
      if (state.selectedCell && state.selectedCell.row === row && state.selectedCell.col === col) cell.classList.add('selected');
      if (state.activeCell && state.activeCell.row === row && state.activeCell.col === col) cell.classList.add('editing');
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.textContent = display;
      cell.addEventListener('click', () => beginCellEdit(row, col));
      rowEl.appendChild(cell);
    }
    table.appendChild(rowEl);
  }
  container.appendChild(table);
  updateSheetHeader();
  updateFormulaBar();
}

function commitActiveEdit() {
  if (!state.editInput || !state.activeCell) return false;
  const { row, col } = state.activeCell;
  setCellValue(row, col, state.editInput.value);
  state.editInput = null;
  state.activeCell = null;
  renderGrid();
  return true;
}

function cancelActiveEdit() {
  if (!state.activeCell) return;
  state.editInput = null;
  state.activeCell = null;
  renderGrid();
}

function beginCellEdit(row, col) {
  if (state.activeCell && (state.activeCell.row !== row || state.activeCell.col !== col)) {
    commitActiveEdit();
  }
  state.selectedCell = { row, col };
  state.activeCell = { row, col };
  renderGrid();
  const cell = document.querySelector(`td[data-row="${row}"][data-col="${col}"]`);
  if (!cell) return;
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'cell-input';
  input.value = getStoredCellValue(row, col);
  cell.textContent = '';
  cell.appendChild(input);
  state.editInput = input;
  updateFormulaBar(true);
  input.focus();
  input.select();
  input.addEventListener('input', () => updateFormulaBar(true));
  input.addEventListener('keydown', (event) => handleCellKeydown(event, row, col));
}

function moveSelection(row, col, editCell) {
  state.selectedCell = { row: Math.max(0, Math.min(ROWS - 1, row)), col: Math.max(0, Math.min(COLS - 1, col)) };
  if (editCell) {
    beginCellEdit(state.selectedCell.row, state.selectedCell.col);
  } else {
    state.activeCell = null;
    state.editInput = null;
    renderGrid();
  }
}

function handleCellKeydown(event, row, col) {
  if (event.key === 'Escape') {
    event.preventDefault();
    cancelActiveEdit();
    return;
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    commitActiveEdit();
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    commitActiveEdit();
    moveSelection(row, col + (event.shiftKey ? -1 : 1), true);
    return;
  }
  const moves = {
    ArrowUp: [-1, 0],
    ArrowDown: [1, 0],
    ArrowLeft: [0, -1],
    ArrowRight: [0, 1]
  };
  if (moves[event.key]) {
    event.preventDefault();
    commitActiveEdit();
    const [rowDelta, colDelta] = moves[event.key];
    moveSelection(row + rowDelta, col + colDelta, true);
  }
}

function applyFormulaBarValue() {
  if (!state.selectedCell) return;
  if (state.editInput) {
    state.editInput.value = state.formulaInput.value;
    commitActiveEdit();
    return;
  }
  const { row, col } = state.selectedCell;
  setCellValue(row, col, state.formulaInput.value);
  renderGrid();
}

function handleFormulaBarKeydown(event) {
  if (!state.selectedCell) return;
  const { row, col } = state.selectedCell;
  if (event.key === 'Escape') {
    event.preventDefault();
    updateFormulaBar();
    return;
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    applyFormulaBarValue();
    state.formulaInput.focus();
    state.formulaInput.select();
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    applyFormulaBarValue();
    moveSelection(row, col + (event.shiftKey ? -1 : 1), false);
    state.formulaInput.focus();
    state.formulaInput.select();
  }
}

function switchSheet(name) {
  commitActiveEdit();
  if (!state.sheets[name]) state.sheets[name] = loadSheet(name);
  state.activeSheet = name;
  state.selectedCell = null;
  state.activeCell = null;
  state.editInput = null;
  saveActiveSheetName();
  renderGrid();
  renderSheetMenu();
  closeSheetMenu();
}

function createSheet() {
  commitActiveEdit();
  const requested = window.prompt('Name the new sheet', `Sheet${getSheetNames().length + 1}`);
  if (!requested) return;
  const name = normalizeSheetName(requested);
  if (!name) return;
  if (state.sheets[name]) {
    window.alert('A sheet with that name already exists.');
    return;
  }
  state.sheets[name] = createSheetData();
  localStorage.setItem(getSheetKey(name), JSON.stringify(state.sheets[name]));
  saveSheetList();
  switchSheet(name);
}

function deleteCurrentSheet() {
  const names = getSheetNames();
  if (names.length === 1) {
    window.alert('At least one sheet is required.');
    return;
  }
  if (!window.confirm(`Delete ${state.activeSheet}?`)) return;
  const current = state.activeSheet;
  delete state.sheets[current];
  localStorage.removeItem(getSheetKey(current));
  const next = getSheetNames()[0];
  saveSheetList();
  state.activeSheet = next;
  saveActiveSheetName();
  state.selectedCell = null;
  state.activeCell = null;
  state.editInput = null;
  renderGrid();
  renderSheetMenu();
}

function handleDocumentClick(event) {
  if (!state.sheetMenuEl.contains(event.target) && !state.sheetButtonEl.contains(event.target)) {
    closeSheetMenu();
  }
}

function initToolbar() {
  state.formulaInput = document.getElementById('formula-bar');
  state.sheetNameEl = document.getElementById('sheet-name');
  state.sheetMenuEl = document.getElementById('sheet-menu');
  state.sheetButtonEl = document.getElementById('sheet-manager-btn');
  state.sheetButtonEl.addEventListener('click', toggleSheetMenu);
  document.getElementById('sheet-create-btn').addEventListener('click', createSheet);
  document.getElementById('sheet-delete-btn').addEventListener('click', deleteCurrentSheet);
  state.formulaInput.addEventListener('focus', () => {
    if (state.editInput) commitActiveEdit();
  });
  state.formulaInput.addEventListener('input', () => {
    if (state.editInput) state.editInput.value = state.formulaInput.value;
  });
  state.formulaInput.addEventListener('keydown', handleFormulaBarKeydown);
  document.addEventListener('click', handleDocumentClick);
}

document.addEventListener('DOMContentLoaded', () => {
  state.gridContainer = document.getElementById('grid-container');
  bindViewportMetrics();
  initToolbar();
  loadWorkbook();
  renderGrid();
  renderSheetMenu();
});
