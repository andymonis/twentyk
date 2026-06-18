# CRM File Targets

## Primary App Files

- `src/apps/crm/index.html` — CRM shell, header, list region, detail region, forms
- `src/apps/crm/main.js` — app state, render logic, persistence, create/edit/delete/search flows
- `src/apps/crm/style.css` — grayscale layout, responsive behavior, header chrome, list and detail styling

## Shared Utilities To Reuse First

- `src/shared/dom.js` — simple DOM helpers where they reduce repetition
- `src/shared/format.js` — only if formatting needs emerge and reuse is justified

## Storage Touchpoints

- LocalStorage key for CRM records, for example `crm_customers_v1`
- Optional localStorage key for selected record, only if it stays simple and small

## Expected Data Shape

Customer record minimum shape:

```js
{
  id: string,
  name: string,
  email: string,
  phone: string,
  handle: string,
  notes: string,
  createdAt: number,
  updatedAt: number
}
```

## Slice Mapping

### Slice 1: App Shell And Header

- Create `src/apps/crm/index.html`
- Create `src/apps/crm/style.css`
- Create `src/apps/crm/main.js`

### Slice 2: Customer Data Model And Local Persistence

- Modify `src/apps/crm/main.js`
- Optionally touch `src/shared/dom.js` only if it reduces repeated DOM code and does not add weight elsewhere

### Slice 3: Customer List And Empty State

- Modify `src/apps/crm/main.js`
- Modify `src/apps/crm/style.css`
- Modify `src/apps/crm/index.html` only if additional semantic containers are necessary

### Slice 4: Customer Detail View And Edit Flow

- Modify `src/apps/crm/main.js`
- Modify `src/apps/crm/style.css`
- Modify `src/apps/crm/index.html`

### Slice 5: Customer Creation And Duplicate Prevention

- Modify `src/apps/crm/main.js`
- Modify `src/apps/crm/style.css`
- Modify `src/apps/crm/index.html` only if create mode needs dedicated controls

### Slice 6: Search By Name

- Modify `src/apps/crm/main.js`
- Modify `src/apps/crm/style.css`
- Modify `src/apps/crm/index.html` if search markup is not already present

### Slice 7: Delete Flow, Mobile Polish, And Final Validation

- Modify `src/apps/crm/main.js`
- Modify `src/apps/crm/style.css`
- Modify `src/apps/crm/index.html` only if delete affordance placement requires structure changes

## File Target Rules

- Prefer keeping CRM app logic within `src/apps/crm/main.js` unless a shared utility is clearly justified.
- Avoid new shared modules unless reuse across apps is likely.
- Keep HTML minimal and push repeated rendering logic into JavaScript.
- Keep CSS compact and aligned with the approved grayscale direction.
- Re-check spec and requirement together if implementation adds or removes any user-visible behavior.