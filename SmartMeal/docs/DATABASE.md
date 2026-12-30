# SmartMeal — Database Design (NeonDB PostgreSQL)

## 1. Connection Strategy
- **Pooled Connection (`DATABASE_URL`)**: Used by Prisma Client at runtime via Neon's PgBouncer pooler for high concurrency.
- **Direct Connection (`DIRECT_URL`)**: Used by Prisma Migrate (`prisma migrate dev` / `prisma migrate deploy`) for schema DDL operations.

## 2. Design Standards
- **Primary Keys**: `UUID` (`@id @default(uuid())`) across all 21 models.
- **Monetary Fields**: `Decimal(12, 2)` (stored as `NUMERIC(12,2)` in PostgreSQL) — never `Float` or JS `number` for financial math.
- **Timestamps**: `createdAt` and `updatedAt` in UTC; meal dates stored as `@db.Date` evaluated against the mess's configured timezone (default `Asia/Dhaka`).
- **Soft & Historical Integrity**: Leaving a mess sets `MessMember.isActive = false` and `leftAt`, preserving historical meals, deposits, expenses, and settlements.

## 3. Models Summary (21 Models)
1. `User` — Global user accounts, credentials, profile, email verification, password reset.
2. `RefreshToken` — Rotatable refresh token store with revocation and expiry.
3. `Mess` — Tenant entity representing a mess/hostel/apartment.
4. `MessSettings` — Timezone (`Asia/Dhaka`), lunch cutoff (`10:00`), dinner cutoff (`17:00`), currency (`BDT`), carry-forward rules.
5. `Role` — System/mess role definitions (`SUPER_ADMIN`, `MESS_ADMIN`, `MEAL_MANAGER`, `MEMBER`).
6. `Permission` — Granular permission keys mapped to roles.
7. `MessMember` — Join table linking `User` to `Mess` with role, status, joining/leaving dates.
8. `Invitation` — Invite tokens/codes for joining a mess with expiry and role assignment.
9. `Meal` — Daily meal entries (`LUNCH` or `DINNER`, `ON` or `OFF`) with `@@unique([memberId, mealDate, mealType])`.
10. `MealMenu` — Optional daily menu descriptions for Lunch and Dinner.
11. `Deposit` — Member deposit submissions with payment method, receipt URL, transaction ref, and approval workflow.
12. `BazarTrip` — Shopping trip header (date, buyer, shop, total amount, receipt).
13. `BazarItem` — Line items belonging to a `BazarTrip` (name, category, qty, unit, unitPrice, totalPrice).
14. `ExpenseCategory` — Mess-configurable and default expense categories.
15. `Expense` — Mess expenses with allocation type (`MEAL_RATE`, `EQUAL`, `INDIVIDUAL`, `CUSTOM`) and approval status.
16. `Transaction` — Immutable financial ledger entries linking deposits, expenses, settlements, and refunds.
17. `MonthlySettlement` — Monthly closing summary (total lunch, dinner, meals, expenses, meal rate, lock status).
18. `SettlementItem` — Per-member snapshot for a `MonthlySettlement` (lunch, dinner, cost, deposit, balance, carry-forward).
19. `Notification` — Real-time & persisted user notifications with read state.
20. `Announcement` — Mess-wide announcements from admins.
21. `AuditLog` — Immutable audit trail with actor, mess, entity, action, before/after JSON snapshots.

