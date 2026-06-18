# CRM Overview

## Problem Summary

Build a small, mobile-first CRM for a solo retailer to store and manage customer details locally on the device so details are not lost and records stay consistent.

## V1 Goal

Enable the retailer to create, view, edit, search, list, and delete customer records on phone first, with desktop support, using local-only persistence and a simple grayscale interface.

## In Scope

- Customer list view
- Customer detail view
- Create customer flow
- Edit customer flow
- Delete customer action with no confirmation dialog
- Search customers by name
- Standard contact fields: name, email, phone, handle
- Free-text notes per customer
- Missing field tolerance
- Mobile-first responsive behavior
- Local persistence on current device
- Header chrome visually aligned with spreadsheet or wordprocessor patterns

## Out Of Scope

- Messaging customers
- Payments
- Inventory
- Marketing campaigns
- Team accounts or multi-user support
- Device sync
- Backup
- Restore
- Account systems
- Cloud storage
- Service worker support

## Planning Constraints

- Source code must live in `src/apps/crm/`.
- App output must be built through the existing bundling flow into `dist/crm/index.html`.
- Reuse `src/shared/` utilities before adding new helpers.
- Maintain offline-only behavior and no background network calls.
- Keep v1 explicit and small enough to stay under the size budget.

## Data And Privacy Rules

- Store all CRM data locally on device.
- Use localStorage by default.
- Do not transmit customer data off-device.
- Destructive operations must be user-triggered.

## UX Direction

- Base layout: prototype option A, Pocket Desk.
- Visual direction: grayscale palette.
- Primary flow: list on one side or top, detail on the other or below, depending on viewport.
- Phone is the primary layout target; desktop is secondary.

## Acceptance Criteria Summary

- Retailer can create, edit, delete, list, search, and view customers.
- Missing details do not block saving.
- Duplicate customer names are rejected.
- Records persist after reload on the same device.
- App is usable on phone and desktop.

## Primary Open Risks

- Exact-name duplicate rejection may be too strict.
- No backup or restore means local data loss is possible.
- A no-confirm delete action must still be obvious and intentional.