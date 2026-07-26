# Phase 3: Analytics, Risk Scoring, Notification Center & Exports — Design Spec

**Goal:** Layer a real-time analytics engine, an AI-style risk scoring/recommendation system, a WhatsApp notification center with templating, and CSV/PDF export utilities on top of Phase 2's live Supabase-backed app — without touching Phase 1/2's existing UI, stores, or API contracts.

## Subsystems (each gets its own implementation plan)

1. **Real-time Dashboard Analytics Engine** — `docs/superpowers/plans/2026-07-25-phase3-analytics-dashboard.md` (this plan is written; the rest are written just-in-time as we reach them, per the user's "start with Step 1" instruction).
2. **AI Insights & Risk Scoring System** — risk-tier utility + recommendation strings + `DefaulterRiskTable`/`AIInsightCard`.
3. **WhatsApp Notification Center & Messaging Queue** — templated bulk/individual send, rate-limit/queue simulation, `NotificationCenter` page.
4. **Export & Report Generator** — CSV (and PDF) export of defaulters, monthly collection summary, and receipts.

## Deviations from the literal request (and why)

The request describes this as a "multi-tenant" SaaS with a broader payment/fee taxonomy than what Phase 1/2 actually built. Rather than silently guessing, here are the concrete gaps and the default taken for each — flag if any of these defaults are wrong:

- **No multi-tenancy exists.** There is one Supabase project, one admin auth account (`scripts/seed-admin.ts`), and multiple `schools` rows scoped by a client-side `schoolId` filter (`useFilterStore`) — not by authenticated-tenant binding or RLS-per-tenant. "Aggregate data for the authenticated tenant/school" is implemented as **aggregate for the `schoolId` (+ optional `classId`) query param**, exactly like every existing `/api/*` route (`/api/classes`, `/api/students`, `/api/defaulters`, etc.). No new auth/tenancy model is introduced in Phase 3.
- **Payment modes are `upi | cash | cheque`** (see `PaymentMode` in `lib/types/index.ts` and the DB check constraint on `transactions.mode`). "Bank Transfer, Card" from the request don't exist in the schema and aren't added — adding them would mean a migration plus touching `TransactionLog`, `ReconciliationChart`, `fee-crud-modal`, and the seed script, none of which the analytics work needs. Payment method breakdown reports on the three real modes.
- **Fee category types are `tuition | transport | late | custom`** (see `FeeType`). "Admin, Exam" from the request aren't in the schema; fee category distribution reports on the four real types instead.
- **Academic year = April 1 – March 31**, the standard Indian school fiscal year (matches the `en-IN`/₹ formatting and `+91` guardian contacts already used throughout). If today's month is April (index 3) or later, the academic year starts April 1 of the current year; otherwise it started April 1 of the previous year.
- **Demo data is single-month.** `scripts/seed.ts` only seeds transactions dated across July 2026, so a 6–12 month trend chart will show real nonzero data for the current month and zero for the rest. This is expected until/unless the seed script is extended — not a bug in the analytics code.

## Subsystem 1 Architecture: Dashboard Analytics Engine

- A pure, unit-tested selector (`lib/selectors/dashboard-analytics.ts`, mirroring the existing `derive-defaulter.ts` / `overview-stats.ts` pattern) takes plain row arrays + a `today` param and returns a `DashboardAnalytics` object. All date-window and aggregation logic lives here so it's testable without Supabase.
- `GET /api/analytics/dashboard?schoolId=&classId=` (Route Handler, service-role client only, same as every other Phase 2 route) resolves `schoolId`/`classId` to a student-ID set, fetches that scope's `fee_assignments` (joined to `fee_categories(type)`) and `transactions`, maps snake_case → camelCase, and delegates to the selector. `schoolId` is required (400 if missing) since an analytics payload with no school scope is meaningless.
- `useAnalyticsStore` (Zustand) follows the `idle/loading/error/ready` status pattern already used by `useReferenceDataStore`, so the UI can show loading skeletons and a retry path.
- `MetricCard` is a new component (not a rename of the existing `StatCard`) because it needs a `isLoading` skeleton state that `StatCard` doesn't have; both share the same `GlassCard` visual language.
- `CollectionTrendChart` (Area chart) and `FeeDistributionChart` (Donut, styled like the existing `ReconciliationChart`) render off the store's `analytics` state. A new `/analytics` page and sidebar nav entry host them.
