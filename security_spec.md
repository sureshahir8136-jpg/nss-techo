# NSS Techo – MSU Baroda Security Specification

## 1. Data Invariants

1. **Public Write, Strictly Admin-Only Read for PII**: Students may submit `volunteerApplications` and `contactMessages` without signing in, but **only** verified NSS Techo coordinators (`sureshahir8136@gmail.com` with `email_verified == true` or an entry in `/admins/{uid}`) may read, list, update, or delete any record containing student PII (`email`, `contactNumber`, `fullName`).
2. **Server Timestamp Integrity**: `createdAt` on create and `updatedAt` on update must equal `request.time`. Client-forged timestamps are rejected.
3. **Initial State Lock**: On creation, `volunteerApplications.status` must strictly equal `'pending'`, and `contactMessages.status` must strictly equal `'new'`. Applicants cannot self-approve or inject coordinator `notes`.
4. **Strict Field Allowlisting & Size Bounds**: Every document enforces exact `keys().hasAll(...)` and `keys().hasOnly(...)` checks plus string length and regex bounds matching `firebase-blueprint.json`.
5. **Path Variable Hardening**: All single-document operations (`get`, `create`, `update`, `delete`) validate document IDs via `isValidId()` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars).

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Self-Approved Application**: `{ ..., status: "approved" }` on create -> `PERMISSION_DENIED`.
2. **Shadow / Ghost Field Injection**: `{ ..., isAdmin: true }` on create -> `PERMISSION_DENIED`.
3. **Pre-Injected Coordinator Notes on Create**: `{ ..., notes: "Pre-approved" }` -> `PERMISSION_DENIED`.
4. **Forged CreatedAt Timestamp**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` -> `PERMISSION_DENIED`.
5. **Oversized String / Resource Poisoning**: `{ fullName: "A".repeat(2000), ... }` -> `PERMISSION_DENIED`.
6. **Invalid Document ID Poisoning**: `/volunteerApplications/bad$id..` -> `PERMISSION_DENIED`.
7. **Invalid Email Format**: `{ ..., email: "not-an-email" }` -> `PERMISSION_DENIED`.
8. **Invalid Phone Number Format**: `{ ..., contactNumber: "abc" }` -> `PERMISSION_DENIED`.
9. **Unauthorized Student PII Read**: Unauthenticated or non-admin `get` / `list` on `/volunteerApplications` -> `PERMISSION_DENIED`.
10. **Email Spoofing Attack**: Signed-in user with `email == 'sureshahir8136@gmail.com'` but `email_verified == false` -> `PERMISSION_DENIED`.
11. **Immutable Field Tampering on Update**: Admin or attacker attempts to alter `createdAt` or `email` during update -> `PERMISSION_DENIED`.
12. **Privilege Escalation via Admins Collection**: Non-admin user writes `/admins/{uid}` -> `PERMISSION_DENIED`.
