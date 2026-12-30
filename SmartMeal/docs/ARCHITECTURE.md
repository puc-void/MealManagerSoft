# SmartMeal — System Architecture

## 1. Overview
SmartMeal is a multi-tenant Meal & Mess Management SaaS platform built for bachelor messes, university students, shared apartments, hostels, and residential communities. It enforces a strict **Two-Meal System** (Lunch = 1, Dinner = 1, max 2 meals/day/member) with backend-driven financial calculations using PostgreSQL `DECIMAL` precision.

## 2. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           Client (Browser / PWA)                        │
│  React 19 + Vite + TypeScript + Tailwind CSS + shadcn/ui + Recharts     │
│  TanStack Query (Server State) | React Hook Form + Zod | Socket.IO-client│
└───────────────────────────────┬─────────────────────┬───────────────────┘
                                │ HTTPS / REST (/api) │ WebSocket (Socket.IO)
                                ▼                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      Backend API Server (Node.js)                       │
│  Express.js + TypeScript + Helmet + CORS + Rate Limiter + Multer        │
│  Middleware: Auth (JWT) -> RBAC -> Mess Membership -> Zod Validation    │
│  Services: Auth | Mess | Meal | Deposit | Bazar | Expense | Finance |   │
│            Settlement | Report | Notification | Audit                   │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ Prisma ORM (Pooled) / Migrations (Direct)
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                  NeonDB (Serverless PostgreSQL)                       │
│  21 Normalized Models | UUID PKs | Decimal(12,2) | Transactions | Indexes│
└─────────────────────────────────────────────────────────────────────────┘
```

## 3. Core Architectural Principles
1. **Strict Mess Isolation**: Every mess-scoped query and mutation validates `MessMember` membership and role permissions on the backend. Cross-mess data access is impossible.
2. **Backend-Only Financial Math**: All meal rates, meal costs, additional charges, and member balances are computed on the backend using `Prisma.Decimal` inside `$transaction` blocks.
3. **Two-Meal Constraint**: Enforced at both the service layer and database level via `@@unique([memberId, mealDate, mealType])` with `MealType` enum (`LUNCH | DINNER`).
4. **Security-First**: Short-lived JWT access tokens, HTTP-only refresh token cookies with rotation, Argon2/bcrypt password hashing, Helmet, CORS, rate limiting, Zod validation, and immutable `AuditLog` entries.
5. **Minimalist UI**: Neutral monochrome-first shadcn/ui aesthetic with restrained semantic accents (success/warning/destructive only where meaningful), responsive across mobile, tablet, and desktop.

