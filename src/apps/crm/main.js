const CUSTOMERS_KEY = 'crm_customers_v1';
const SELECTED_KEY = 'crm_selected_customer_v1';

const state = {
  customers: [],
  selectedId: '',
  mode: 'browse',
  error: '',
  searchQuery: ''
};

const refs = {
  app: document.querySelector('#app'),
  customersHomeBtn: document.querySelector('#customers-home-btn'),
  detailNote: document.querySelector('#detail-note'),
  detailSlot: document.querySelector('#detail-slot'),
  listNote: document.querySelector('#list-note'),
  listSlot: document.querySelector('#list-slot'),
  newCustomerBtn: document.querySelector('#new-customer-btn'),
  searchSlot: document.querySelector('#search-slot'),
  toolbarHeading: document.querySelector('#toolbar-heading')
};

function updateViewportHeight() {
  document.documentElement.style.setProperty('--app-vh', `${window.innerHeight}px`);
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

function normalizeCustomer(record) {
  if (!record || typeof record !== 'object') return null;
  const id = typeof record.id === 'string' && record.id ? record.id : `customer-${Date.now()}`;
  const name = typeof record.name === 'string' ? record.name.trim() : '';
  if (!name) return null;
  return {
    id,
    name,
    email: typeof record.email === 'string' ? record.email : '',
    phone: typeof record.phone === 'string' ? record.phone : '',
    handle: typeof record.handle === 'string' ? record.handle : '',
    notes: typeof record.notes === 'string' ? record.notes : '',
    createdAt: Number.isFinite(record.createdAt) ? record.createdAt : Date.now(),
    updatedAt: Number.isFinite(record.updatedAt) ? record.updatedAt : Date.now()
  };
}

function loadCustomers() {
  const stored = parseStoredJson(CUSTOMERS_KEY, []);
  if (!Array.isArray(stored)) return [];
  return stored.map(normalizeCustomer).filter(Boolean);
}

function persistCustomers() {
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(state.customers));
}

function persistSelectedId() {
  if (state.selectedId) {
    localStorage.setItem(SELECTED_KEY, state.selectedId);
    return;
  }
  localStorage.removeItem(SELECTED_KEY);
}

function getCustomerIndex(customerId) {
  return state.customers.findIndex((customer) => customer.id === customerId);
}

function getSelectedCustomer() {
  if (!state.customers.length) return null;
  const selected = state.customers.find((customer) => customer.id === state.selectedId);
  if (selected) return selected;
  state.selectedId = state.customers[0].id;
  persistSelectedId();
  return state.customers[0];
}

function hasDuplicateName(name, currentId = '') {
  return state.customers.some((customer) => customer.id !== currentId && customer.name === name);
}

function createCustomerId() {
  return `customer-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function pickNextSelectedId(removedId) {
  if (!state.customers.length) return '';
  const previousVisibleIds = getVisibleCustomers().map((customer) => customer.id).filter((id) => id !== removedId);
  if (previousVisibleIds.length) return previousVisibleIds[0];
  return state.customers[0].id;
}

function getVisibleCustomers() {
  const query = state.searchQuery.trim().toLowerCase();
  if (!query) return state.customers;
  return state.customers.filter((customer) => customer.name.toLowerCase().includes(query));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getDraftValue(value) {
  return escapeHtml(value || '');
}

function renderSearch() {
  if (!state.customers.length) {
    refs.searchSlot.classList.add('is-hidden');
    refs.searchSlot.setAttribute('aria-hidden', 'true');
    refs.searchSlot.innerHTML = '';
    return;
  }
  refs.searchSlot.classList.remove('is-hidden');
  refs.searchSlot.setAttribute('aria-hidden', 'false');
  const visibleCount = getVisibleCustomers().length;
  refs.searchSlot.innerHTML = `
    <form class="search-form" data-action="search-form">
      <label for="customer-search">Search customers</label>
      <div class="search-row">
        <input id="customer-search" name="search" type="search" value="${getDraftValue(state.searchQuery)}" placeholder="Filter by name" autocomplete="off">
        ${state.searchQuery ? '<button class="ghost-btn" type="button" data-action="clear-search">Clear</button>' : ''}
      </div>
      <div class="search-meta">${state.searchQuery ? `${visibleCount} match${visibleCount === 1 ? '' : 'es'}` : `${state.customers.length} total customer${state.customers.length === 1 ? '' : 's'}`}</div>
    </form>
  `;
}

function renderEmptyList() {
  renderSearch();
  refs.listNote.textContent = 'No local records';
  refs.toolbarHeading.textContent = 'Local CRM';
  refs.listSlot.innerHTML = `
    <article class="empty-state">
      <div>
        <strong>No customers yet</strong>
        <p>No saved customers on this device yet.</p>
      </div>
      <button class="empty-action" type="button" data-action="enter-create">Start a new customer</button>
    </article>
    <article class="placeholder-card muted-card">
      <strong>Persistence is ready</strong>
      <p>Saved records will appear here automatically.</p>
    </article>
  `;
}

function renderListWithSelection() {
  const visibleCustomers = getVisibleCustomers();
  const selected = visibleCustomers.find((customer) => customer.id === state.selectedId) || visibleCustomers[0] || null;
  if (selected && selected.id !== state.selectedId) {
    state.selectedId = selected.id;
    persistSelectedId();
  }
  renderSearch();
  refs.listNote.textContent = state.searchQuery ? `${visibleCustomers.length} match${visibleCustomers.length === 1 ? '' : 'es'}` : `${state.customers.length} stored`;
  refs.toolbarHeading.textContent = selected ? selected.name : 'Local CRM';
  refs.listSlot.innerHTML = `
    ${selected ? `
      <article class="notes-shell mobile-selection-card">
        <div>
          <div class="panel-label">Selected customer</div>
          <strong>${escapeHtml(selected.name)}</strong>
          <p>${escapeHtml(selected.phone || selected.email || 'Missing details allowed')}</p>
        </div>
        <div class="inline-actions">
          <button class="ghost-btn" type="button" data-action="enter-edit">Edit customer</button>
          <button class="ghost-btn danger-btn" type="button" data-action="delete-customer">Delete now</button>
        </div>
      </article>
    ` : ''}
    <div class="customer-list">
      ${visibleCustomers.map((customer) => `
        <button class="customer-row ${customer.id === state.selectedId ? 'is-selected' : ''}" type="button" data-customer-id="${escapeHtml(customer.id)}">
          <div class="customer-row-head">
            <strong>${escapeHtml(customer.name)}</strong>
            <span>${customer.id === state.selectedId ? 'Selected' : state.searchQuery ? 'Match' : 'Stored'}</span>
          </div>
          <p>${escapeHtml(customer.phone || customer.email || 'Missing details allowed')}</p>
        </button>
      `).join('')}
    </div>
  `;
}

function renderNoResultsList() {
  renderSearch();
  refs.listNote.textContent = 'No matches';
  refs.toolbarHeading.textContent = 'Local CRM';
  refs.listSlot.innerHTML = `
    <article class="empty-state no-results">
      <div>
        <strong>No customers match this search</strong>
        <p>Search only checks customer names. Clear to restore the full list.</p>
      </div>
      <button class="empty-action" type="button" data-action="clear-search">Clear search</button>
    </article>
  `;
}

function renderCustomerFormDetail(customer, mode) {
  const isCreate = mode === 'create';
  refs.detailNote.textContent = isCreate ? 'Create customer' : 'Edit customer';
  refs.detailSlot.innerHTML = `
    <form class="detail-form" data-action="${isCreate ? 'save-create' : 'save-edit'}">
      <article class="hero-card">
        <p class="hero-kicker">${isCreate ? 'Create mode' : 'Edit mode'}</p>
        <h3 class="detail-title">${escapeHtml(isCreate ? 'New customer' : customer.name)}</h3>
        <p class="detail-copy">${escapeHtml(isCreate ? 'Create a local customer record.' : 'Update this customer and save locally.')}</p>
      </article>
      <div class="detail-grid">
        <label class="input-shell">
          <span>Name</span>
          <input name="name" type="text" value="${getDraftValue(customer.name)}" autocomplete="off" required>
        </label>
        <label class="input-shell">
          <span>Email</span>
          <input name="email" type="email" value="${getDraftValue(customer.email)}" autocomplete="off">
        </label>
        <label class="input-shell">
          <span>Phone</span>
          <input name="phone" type="text" value="${getDraftValue(customer.phone)}" autocomplete="off">
        </label>
        <label class="input-shell">
          <span>Handle</span>
          <input name="handle" type="text" value="${getDraftValue(customer.handle)}" autocomplete="off">
        </label>
      </div>
      <label class="input-shell">
        <span>Notes</span>
        <textarea name="notes">${getDraftValue(customer.notes)}</textarea>
      </label>
      <div class="notes-shell">
        <div class="panel-label">Save rules</div>
        <p>Name is required. Other fields may be empty. Exact duplicate names are blocked.</p>
        ${state.error ? `<p class="error-text">${escapeHtml(state.error)}</p>` : ''}
        <div class="inline-actions">
          <button class="primary-btn" type="submit">${isCreate ? 'Save customer' : 'Save changes'}</button>
          <button class="ghost-btn" type="button" data-action="${isCreate ? 'cancel-create' : 'cancel-edit'}">Cancel</button>
        </div>
      </div>
    </form>
  `;
}

function renderCreateDetail() {
  renderCustomerFormDetail({ name: '', email: '', phone: '', handle: '', notes: '' }, 'create');
}

function renderEditDetail() {
  renderCustomerFormDetail(getSelectedCustomer(), 'edit');
}

function renderEmptyDetail() {
  refs.detailNote.textContent = 'Empty list';
  refs.detailSlot.innerHTML = `
    <article class="hero-card">
      <p class="hero-kicker">App boot</p>
      <p class="hero-copy">The CRM loaded, but there are no saved customers yet.</p>
    </article>
    <div class="detail-grid">
      <div class="field-shell">
        <span>Name</span>
        <strong>Waiting for first record</strong>
      </div>
      <div class="field-shell">
        <span>Email</span>
        <strong>Missing details stay valid</strong>
      </div>
      <div class="field-shell">
        <span>Phone</span>
        <strong>Missing details stay valid</strong>
      </div>
      <div class="field-shell">
        <span>Handle</span>
        <strong>Missing details stay valid</strong>
      </div>
    </div>
    <div class="notes-shell">
      <div class="panel-label">Notes</div>
      <p>Create or edit a customer to use this panel.</p>
    </div>
  `;
}

function renderSelectedDetail() {
  const visibleCustomers = getVisibleCustomers();
  const customer = visibleCustomers.find((entry) => entry.id === state.selectedId) || visibleCustomers[0] || null;
  if (!customer) {
    renderNoResultsDetail();
    return;
  }
  refs.detailNote.textContent = 'Selected customer';
  refs.detailSlot.innerHTML = `
    <article class="hero-card">
      <p class="hero-kicker">Persisted after reload</p>
      <h3 class="detail-title">${escapeHtml(customer.name)}</h3>
      <p class="detail-copy">This record was loaded from local storage.</p>
    </article>
    <div class="detail-grid">
      <div class="field-shell">
        <span>Name</span>
        <strong>${escapeHtml(customer.name)}</strong>
      </div>
      <div class="field-shell">
        <span>Email</span>
        <strong>${escapeHtml(customer.email || 'Not provided')}</strong>
      </div>
      <div class="field-shell">
        <span>Phone</span>
        <strong>${escapeHtml(customer.phone || 'Not provided')}</strong>
      </div>
      <div class="field-shell">
        <span>Handle</span>
        <strong>${escapeHtml(customer.handle || 'Not provided')}</strong>
      </div>
    </div>
    <div class="notes-shell">
      <div class="panel-label">Notes</div>
      <p>${escapeHtml(customer.notes || 'No notes saved for this customer yet.')}</p>
      <div class="inline-actions">
        <button class="ghost-btn" type="button" data-action="enter-edit">Edit customer</button>
        <button class="ghost-btn danger-btn" type="button" data-action="delete-customer">Delete now</button>
      </div>
    </div>
  `;
}

function renderNoResultsDetail() {
  refs.detailNote.textContent = 'No search results';
  refs.detailSlot.innerHTML = `
    <article class="hero-card">
      <p class="hero-kicker">Search active</p>
      <h3 class="detail-title">No visible customer</h3>
      <p class="detail-copy">This filter does not match any saved customer.</p>
    </article>
    <div class="notes-shell">
      <div class="panel-label">Next step</div>
      <p>Change the query or clear search to restore the list.</p>
      <div class="inline-actions">
        <button class="ghost-btn" type="button" data-action="clear-search">Clear search</button>
      </div>
    </div>
  `;
}

function render() {
  refs.app.dataset.mode = state.mode;
  if (state.mode === 'create') {
    if (!state.customers.length) {
      renderEmptyList();
    } else {
      renderListWithSelection();
    }
    renderCreateDetail();
    return;
  }
  if (state.mode === 'edit') {
    renderListWithSelection();
    renderEditDetail();
    return;
  }
  if (!state.customers.length) {
    renderEmptyList();
    renderEmptyDetail();
    return;
  }
  if (state.searchQuery && !getVisibleCustomers().length) {
    renderNoResultsList();
    renderNoResultsDetail();
    return;
  }
  renderListWithSelection();
  renderSelectedDetail();
}

function boot() {
  state.customers = loadCustomers();
  state.selectedId = localStorage.getItem(SELECTED_KEY) || '';
  state.mode = 'browse';
  if (state.customers.length) {
    getSelectedCustomer();
    persistCustomers();
    persistSelectedId();
  } else {
    persistSelectedId();
  }
  render();
}

function saveEditedCustomer(form) {
  const customer = getSelectedCustomer();
  if (!customer) return;
  const formData = new FormData(form);
  const name = String(formData.get('name') || '').trim();
  if (!name) {
    state.error = 'Name is required to save this customer.';
    render();
    return;
  }
  if (hasDuplicateName(name, customer.id)) {
    state.error = 'A customer with this exact name already exists.';
    render();
    return;
  }
  const index = getCustomerIndex(customer.id);
  if (index === -1) return;
  state.customers[index] = {
    ...customer,
    name,
    email: String(formData.get('email') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    handle: String(formData.get('handle') || '').trim(),
    notes: String(formData.get('notes') || '').trim(),
    updatedAt: Date.now()
  };
  state.error = '';
  state.mode = 'browse';
  persistCustomers();
  render();
}

function saveCreatedCustomer(form) {
  const formData = new FormData(form);
  const name = String(formData.get('name') || '').trim();
  if (!name) {
    state.error = 'Name is required to save this customer.';
    render();
    return;
  }
  if (hasDuplicateName(name)) {
    state.error = 'A customer with this exact name already exists.';
    render();
    return;
  }
  const now = Date.now();
  const customer = {
    id: createCustomerId(),
    name,
    email: String(formData.get('email') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    handle: String(formData.get('handle') || '').trim(),
    notes: String(formData.get('notes') || '').trim(),
    createdAt: now,
    updatedAt: now
  };
  state.customers.unshift(customer);
  state.selectedId = customer.id;
  state.error = '';
  state.mode = 'browse';
  persistCustomers();
  persistSelectedId();
  render();
}

function deleteSelectedCustomer() {
  const selectedId = state.selectedId;
  if (!selectedId) return;
  const index = getCustomerIndex(selectedId);
  if (index === -1) return;
  state.customers.splice(index, 1);
  state.selectedId = pickNextSelectedId(selectedId);
  state.error = '';
  state.mode = 'browse';
  persistCustomers();
  persistSelectedId();
  render();
}

refs.listSlot.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]');
  if (action) {
    if (action.dataset.action === 'enter-create') {
      state.error = '';
      state.mode = 'create';
      render();
      return;
    }
    if (action.dataset.action === 'enter-edit') {
      state.error = '';
      state.mode = 'edit';
      render();
      return;
    }
    if (action.dataset.action === 'delete-customer') {
      deleteSelectedCustomer();
      return;
    }
    if (action.dataset.action === 'clear-search') {
      state.searchQuery = '';
      state.error = '';
      state.mode = 'browse';
      render();
    }
    return;
  }
  const row = event.target.closest('[data-customer-id]');
  if (!row) return;
  state.mode = 'browse';
  state.error = '';
  state.selectedId = row.dataset.customerId;
  persistSelectedId();
  render();
});

refs.detailSlot.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]');
  if (!action) return;
  if (action.dataset.action === 'clear-search') {
    state.searchQuery = '';
    state.error = '';
    state.mode = 'browse';
    render();
    return;
  }
  if (action.dataset.action === 'cancel-create') {
    state.error = '';
    state.mode = 'browse';
    render();
    return;
  }
  if (action.dataset.action === 'enter-edit') {
    state.error = '';
    state.mode = 'edit';
    render();
    return;
  }
  if (action.dataset.action === 'delete-customer') {
    deleteSelectedCustomer();
    return;
  }
  if (action.dataset.action === 'cancel-edit') {
    state.error = '';
    state.mode = 'browse';
    render();
  }
});

refs.detailSlot.addEventListener('submit', (event) => {
  const editForm = event.target.closest('[data-action="save-edit"]');
  if (editForm) {
    event.preventDefault();
    saveEditedCustomer(editForm);
    return;
  }
  const createForm = event.target.closest('[data-action="save-create"]');
  if (!createForm) return;
  event.preventDefault();
  saveCreatedCustomer(createForm);
});

refs.searchSlot.addEventListener('input', (event) => {
  const field = event.target.closest('#customer-search');
  if (!field) return;
  state.searchQuery = field.value;
  state.mode = 'browse';
  state.error = '';
  render();
});

refs.searchSlot.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action="clear-search"]');
  if (!action) return;
  state.searchQuery = '';
  state.mode = 'browse';
  state.error = '';
  render();
});

refs.newCustomerBtn.addEventListener('click', () => {
  state.error = '';
  state.mode = 'create';
  render();
});

refs.customersHomeBtn.addEventListener('click', () => {
  state.error = '';
  state.mode = 'browse';
  render();
});

updateViewportHeight();
boot();
window.addEventListener('resize', updateViewportHeight);
window.addEventListener('orientationchange', updateViewportHeight);