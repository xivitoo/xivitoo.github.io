# Security Specification (`feedback` & `admins`)

## 1. Data Invariants
1. **No PII in public `feedback`**: Feedback documents never store emails, IPs, UIDs, or private fields—only `type`, `appId`, `title`, `description`, `authorName` (public alias), `status`, `statusReason`, `createdAt`, and `updatedAt`.
2. **Initial State Lock on Create**: Any visitor submitting feedback MUST create the document with `status == 'pendiente'`, `statusReason == ''`, and `createdAt == request.time && updatedAt == request.time`.
3. **Admin-Only Moderation**: Only verified admin (`request.auth.token.email == 'xivitoo14@gmail.com' && request.auth.token.email_verified == true` or `/admins/$(request.auth.uid)`) can update or delete `feedback` documents.
4. **Action-Scoped Updates & Immutable Fields**: Admin updates may ONLY modify `['status', 'statusReason', 'updatedAt']`; `type`, `appId`, `title`, `description`, `authorName`, and `createdAt` are immutable.
5. **Mandatory Reason for `inviable`**: Setting `status == 'inviable'` MUST fail unless `statusReason` is a string with `size() >= 5` and `size() <= 500`.
6. **Client Admin Escalation Lock**: `/admins/{adminUid}` cannot be created, updated, or deleted from any client SDK (`allow write: if false`).

## 2. The "Dirty Dozen" Adversarial Payloads (All MUST Yield `PERMISSION_DENIED`)
1. **Status Pre-Forging on Create**: Visitor creates feedback with `status: "resuelta"` -> Rejected (`data.status == 'pendiente'`).
2. **Inviable Without Reason on Update**: Admin sets `status: "inviable", statusReason: ""` -> Rejected (`status != 'inviable' || statusReason.size() >= 5`).
3. **Inviable With Whitespace/Too-Short Reason**: Admin sets `status: "inviable", statusReason: "no"` -> Rejected (`statusReason.size() >= 5`).
4. **Shadow Field Injection on Create**: Payload adds `isAdminApproved: true` -> Rejected (`keys().hasOnly(...)`).
5. **Shadow Field Injection on Update**: Admin updates `title` or injects `extra: 1` -> Rejected (`affectedKeys().hasOnly(['status', 'statusReason', 'updatedAt'])`).
6. **Non-Admin Update Attempt**: Authenticated non-admin user tries to mark a ticket `resuelta` -> Rejected (`isAdmin()`).
7. **Unverified Admin Email Spoof**: Account with `email == 'xivitoo14@gmail.com'` and `email_verified == false` tries to update -> Rejected (`email_verified == true`).
8. **Backdated/Spoofed Timestamp on Create**: Visitor sends `createdAt` from last year -> Rejected (`createdAt == request.time`).
9. **Immutable Timestamp Mutation on Update**: Admin tries to alter `createdAt` -> Rejected (`incoming().createdAt == existing().createdAt`).
10. **Denial-of-Wallet Oversized Description**: Visitor sends 50 KB string in `description` -> Rejected (`description.size() <= 1200`).
11. **Path ID Poisoning**: Document created with `feedbackId` containing spaces or `>128` chars -> Rejected (`isValidId(feedbackId)`).
12. **Self-Assigned Admin Escalation**: Authenticated user tries `setDoc(doc(db, 'admins', uid), { role: 'admin' })` -> Rejected (`allow write: if false`).
