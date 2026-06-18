# CRM

Clear, mobile-first customer record keeping for a solo retailer. The app stores and manages customer details locally on the device so the retailer loses fewer details and keeps records consistent.

App Name: crm

## Metadata
- Requirement ID: REQ-20260617-001
- Status: DRAFT
- Created Date: 2026-06-17
- Last Updated: 2026-06-17

## Problem Statement

A solo retailer needs a simple way to manage customer details on their phone, with desktop also available, so customer information is not lost or scattered across notes or memory.

## Expected Outcome

The retailer should lose fewer customer details and keep customer information stored consistently in one place.

## Scope

Included in v1:
- Create a customer record
- Edit a customer record
- Delete a customer record
- Show a list of all customers
- Search customers by name
- View saved customer details
- Store standard contact details such as name, email, phone, and handle
- Store free-text notes per customer
- Run primarily on phone, with desktop support
- Store data locally on the current device
- Where a header is required, for navigation use a similar header to the one in spreadsheet or wordprocessor 

## Non-goals

Explicitly out of scope for v1:
- Messaging customers
- Payments
- Inventory
- Marketing campaigns
- Team accounts or multi-user support
- Sync across devices
- Backup
- Restore
- Accounts or cloud-based storage
- Service worker support

## Actors / Personas / Systems Affected

- Solo retailer as the only direct user

## Acceptance Criteria

- The retailer can create a customer record from the app.
- The retailer can edit an existing customer record.
- The retailer can delete a customer record without a confirmation warning.
- The retailer can view a list of all customers.
- The retailer can search customers by name.
- The retailer can open a customer record and view saved details.
- A customer record may be saved with missing fields such as phone or email.
- The app prevents creation of duplicate customers by customer name.
- Customer data remains available on the same device after reload.
- The app is usable on a phone as the primary device and also works on desktop.

## Key Scenarios

- Happy path: the retailer creates a customer, fills in name and contact details, adds notes, saves, and later finds that customer from the list or search.
- Missing details: the retailer creates a customer with only a name and saves successfully.
- Duplicate prevention: the retailer attempts to create another customer with the same name and the app blocks it.
- Deletion flow: the retailer deletes a customer and the record is removed immediately without a warning prompt.
- Mobile-first use: the retailer looks up and updates customer details on their phone during day-to-day work.
- Offline use: the retailer can use the app without network connectivity because data is stored locally.

## Business / Domain Rules

- Duplicate customer records are defined by the same customer name.
- Missing customer details are allowed.
- Data is stored only on the current device.
- No account, sync, backup, or restore behavior is included in v1.
- The app should remain simple and lightweight.

## Dependencies / Impacts

- Local browser storage on the current device
- No external systems or backend dependencies
- Basic HTML implementation with no service worker

## NFRs

- Fast to load on phone
- Simple to use
- Works offline through local-only browser storage
- Basic HTML implementation
- No service worker requirement

## Validation Plan

- Verify a customer can be created, edited, listed, searched, and deleted.
- Verify records persist after page reload on the same device.
- Verify duplicate names are rejected.
- Verify missing fields do not block saving.
- Verify the app is usable on a phone-sized viewport.
- Verify the app works without network access once loaded.

## Open Questions / Risks

- Duplicate detection is based only on customer name, which may block legitimate cases where two different customers share the same name.
- No backup or restore means customer data can be lost if the device or browser storage is cleared.

## Notes for Delivery

- Primary device is phone; desktop is secondary.
- Keep the implementation local-first and lightweight.
- Use basic HTML and avoid service worker-based offline features.
- Confirmed UX direction: use prototype option A (Pocket Desk) as the base layout.
- Visual direction: use a grayscale palette for the CRM UI.