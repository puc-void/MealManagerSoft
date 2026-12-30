# SmartMeal — Development Roadmap

## Phase 1: Project Setup (Current)
- Initialize `SmartMeal/frontend` (React + Vite + TypeScript + Tailwind CSS + shadcn/ui)
- Initialize `SmartMeal/backend` (Node.js + Express + TypeScript + Prisma)
- Configure NeonDB connection variables & generate Prisma Client
- Verify frontend & backend startup

## Phase 2: Database Architecture
- Finalize 21-model `schema.prisma`
- Run initial Prisma migration against NeonDB
- Create & run `prisma/seed.ts` (roles, permissions, default categories, demo mess)

## Phase 3: Authentication & RBAC
- Registration, login, logout, refresh token rotation (HTTP-only cookies)
- Password reset, email verification, profile & avatar upload
- Auth + RBAC + Mess-isolation middleware

## Phase 4: Multi-Mess & Member Management
- Create/edit/switch messes, invitation codes, join/leave mess
- Member CRUD, activation/deactivation, historical preservation

## Phase 5: Two-Meal System (Lunch & Dinner)
- Daily ON/OFF toggles, cutoff enforcement (`Asia/Dhaka`), admin override with audit log
- Member meal cards, Admin daily table, Meal Calendar, bulk entry

## Phase 6: Financial Management
- Deposits (Cash, Bank, bKash, Nagad, Rocket) with receipt upload & approval workflow
- Bazar trips & multi-item entry with backend total calculation
- Expenses with allocation modes (`MEAL_RATE`, `EQUAL`, `INDIVIDUAL`, `CUSTOM`)

## Phase 7: Financial Calculation Engine & Settlements
- Decimal-precision meal rate, individual cost, and balance engine
- Monthly settlement calculation, approval, locking, reopening, and carry-forward

## Phase 8: Dashboards, Reports & Exports
- Admin & Member dashboards with Recharts visualizations
- Daily, monthly, financial, and member reports with PDF, Excel, CSV, and print exports

## Phase 9: Advanced Features
- Socket.IO real-time notifications & announcements
- Audit logs, smart search, English/Bangla i18n, Light/Dark/System themes, PWA offline meal queue

## Phase 10: Testing & Production Readiness
- Backend unit/integration tests (auth, RBAC, 2-meal constraints, financial math, multi-mess isolation)
- Frontend component/flow tests, production builds, security audit

