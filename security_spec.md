# Firestore Security Specification — HiperReforço

## 1. Data Invariants
1. **Default-Deny Baseline:** Every unspecified Firestore path is denied for both read and write (`match /{document=**} { allow read, write: if false; }`).
2. **Strict Tenant Isolation (`users/{userId}`):** Only the authenticated, email-verified user whose `request.auth.uid == userId` may read, list, create, update, or delete their own account document or saved PEE simulations.
3. **Master Gate Parent Integrity:** A `PeeSimulation` document in `/users/{userId}/peeSimulations/{simulationId}` can only be created or updated when the parent `/users/{userId}` document exists and its `ownerId == request.auth.uid`.
4. **Zero Student PII / Zero Shadow Fields:** Documents strictly accept only the allowlisted fields declared in `firebase-blueprint.json`. No `email`, `phone`, `role`, `isAdmin`, `cid`, `diagnostico`, or arbitrary ghost fields are permitted.
5. **Immutable Identity & Server Timestamps:** `ownerId` and `createdAt` are immutable after creation; `createdAt` (on create) and `updatedAt` (on create/update) must strictly equal `request.time`.
6. **Bounded Strings, IDs & Allowlisted Arrays:** All document IDs match `^[a-zA-Z0-9_-]+$` (`<= 128` chars); strings enforce explicit min/max sizes; `supports` is bounded to `<= 4` items belonging strictly to the static allowlist `['mediacao_humana', 'reducao_distracoes', 'atividade_impressa', 'turma_inteira']`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Read:** Unauthenticated `get` on `/users/userA/peeSimulations/sim1`.
2. **Cross-Tenant Read (PII/Data Isolation):** `userB` attempting `get` or `list` on `/users/userA/peeSimulations`.
3. **Unverified Email Write:** Authenticated user with `email_verified: false` attempting `create` on `/users/userA`.
4. **Identity Spoofing on Create:** `userA` writing `{ "ownerId": "userB", ... }` under `/users/userA/peeSimulations/sim1`.
5. **Orphaned Subcollection Write (Master Gate Bypass):** `userA` creating `/users/userA/peeSimulations/sim1` when parent `/users/userA` does not exist.
6. **Shadow Field Injection (Ghost Key):** `userA` creating `/users/userA` with an extra field `{ "isAdmin": true }` or `{ "role": "specialist" }`.
7. **ID Poisoning:** `userA` creating a document with ID `"../../admin"` or a 200-character junk string.
8. **Client Timestamp Forgery:** `userA` creating a simulation with a backdated `createdAt` not equal to `request.time`.
9. **Immutable Field Tampering:** `userA` updating `ownerId` or `createdAt` on an existing `PeeSimulation`.
10. **Value Poisoning (Oversized String):** `userA` updating `title` to a 500-character string (`> 80` maxLength).
11. **Invalid Enum Injection:** `userA` writing `{ "nature": "clinico" }` or `{ "stage": 99 }`.
12. **Array Overflow / Arbitrary Element Injection:** `userA` writing `supports: ["mediacao_humana", "x1", "x2", "x3", "x4"]` (`size > 4` or non-allowlisted element).
