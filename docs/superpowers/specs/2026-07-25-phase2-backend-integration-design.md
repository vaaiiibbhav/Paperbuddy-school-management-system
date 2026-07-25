# FeeFlow — Phase 2: Supabase Backend, Live API, WhatsApp, and Auth

Status: Approved
Date: 2026-07-25

## Goal

Replace Phase 1's static, in-memory mock-data layer with a real Supabase-backed database, Next.js API routes serving live data, a real (simulated-send) WhatsApp notification system with a persisted delivery log, and Supabase Auth gating the entire `(dashboard)` route group. Priority order: **a clean, bug-free, well-documented foundation that teammates can extend independently** — matching Phase 1's per-area separability — over maximal feature breadth. UI polish from Phase 1 is preserved exactly; this phase changes where data comes from, not how it looks.

Out of scope for this phase: real WhatsApp provider integration (Twilio/Meta — the send path is built provider-agnostic so this is a later swap), Attendance/Academic dashboards (still Phase 1 placeholders), public user signup (single admin account, seeded), report/PDF generation, RLS-based client-side data access (the browser never holds a Supabase key).

## Architecture

Next.js Route Handlers under `app/api/*` are the only code that talks to Supabase, using the service-role key (server-only env var). Every table has RLS enabled with no permissive policies — "deny by default" — since the service role bypasses RLS entirely and the browser never gets a Supabase key of its own. Client components are unchanged in shape: Zustand stores keep their current names and actions, but actions now `fetch()` a Route Handler instead of mutating an in-memory array, and a new `useReferenceDataStore` replaces the static `lib/mock-data` imports (`schools`, `classes`, `students`, `transactions`) that were previously read directly by components. Supabase Auth (email/password) plus `middleware.ts` (via `@supabase/ssr`) protects `(dashboard)/*`; there is no public signup, the one admin account is created by a seed script.

## Global Constraints

- Every Supabase access happens server-side only, inside `app/api/*` Route Handlers, using `SUPABASE_SERVICE_ROLE_KEY` (never exposed to the client). RLS is enabled on every table with zero permissive policies.
- All existing UI components, their prop interfaces, and the dark-glassmorphic aesthetic from Phase 1 are preserved unchanged. This phase is a data-source swap, not a redesign.
- Zustand stores keep their Phase 1 action names (`addFee`, `deleteFee`, `dismissAlert`, etc.); their implementations change from local-array mutation to `fetch()` + response-driven state update.
- `studentsInScope` and every existing `useMemo` scoping/filter computation in `app/(dashboard)/fees/page.tsx` and `app/(dashboard)/page.tsx` are reused unchanged — they filter whichever array is now in a store, exactly as they filtered a static array before.
- WhatsApp sending is simulated behind a `WhatsAppProvider` interface (`lib/whatsapp/provider.ts`) — no real message leaves the server this phase, but the API routes, database table, and status lifecycle are all real and swapping in Twilio/Meta later touches exactly one file.
- No public signup UI. One admin account, created by `scripts/seed-admin.ts` using the Supabase Admin API.
- API routes return a consistent error shape `{ error: string }` with the appropriate HTTP status (400 validation, 401 unauthorized, 404 not found, 500 server error); every mutation-triggering UI action gets a paired success/error toast (Phase 1 only had success toasts, since mock actions couldn't fail).
- Package manager: npm. New dependencies: `@supabase/supabase-js`, `@supabase/ssr`.

## A. Database Schema

```sql
schools           id uuid pk default gen_random_uuid(), name text not null

classes            id uuid pk default gen_random_uuid(),
                    school_id uuid not null references schools(id),
                    name text not null, section text not null

students            id uuid pk default gen_random_uuid(),
                    school_id uuid not null references schools(id),
                    class_id uuid not null references classes(id),
                    name text not null, guardian_contact text not null

fee_categories       id uuid pk default gen_random_uuid(),
                    name text not null,
                    type text not null check (type in ('tuition','transport','late','custom')),
                    amount numeric not null,
                    applies_to text not null check (applies_to in ('all','class','student')),
                    target_ids uuid[] not null default '{}',
                    discount_percent numeric, penalty_percent numeric,
                    due_date date not null

fee_assignments      id uuid pk default gen_random_uuid(),
                    student_id uuid not null references students(id),
                    fee_category_id uuid not null references fee_categories(id),
                    amount_due numeric not null, amount_paid numeric not null default 0,
                    due_date date not null
                    -- "Defaulter" is a query over this table + transactions, not a
                    -- stored table: amount_paid < amount_due AND due_date < today.

transactions         id uuid pk default gen_random_uuid(),
                    student_id uuid not null references students(id),
                    fee_assignment_id uuid references fee_assignments(id),
                    mode text not null check (mode in ('upi','cash','cheque')),
                    amount numeric not null, date date not null,
                    status text not null check (status in ('success','pending','failed')),
                    receipt_id text not null unique

ai_alerts            id uuid pk default gen_random_uuid(),
                    message text not null,
                    severity text not null check (severity in ('high','medium')),
                    created_at timestamptz not null default now(),
                    dismissed_at timestamptz

whatsapp_logs         id uuid pk default gen_random_uuid(),
                    recipient_student_id uuid not null references students(id),
                    message_type text not null check (message_type in ('fee_reminder','attendance_alert')),
                    status text not null check (status in ('queued','sent','delivered','read','failed')),
                    sent_at timestamptz, delivered_at timestamptz, read_at timestamptz,
                    created_at timestamptz not null default now()
```

Defaulter derivation (server-side, in `GET /api/defaulters`): for each `fee_assignments` row where `amount_paid < amount_due` and `due_date < current_date`, compute `daysOverdue = current_date − due_date` and `urgency` via the exact same `>90 / >30 / >5` thresholds as Phase 1's tested `deriveUrgency`, moved to a shared, still-pure, still-unit-tested function.

## B. Data Loading & State Architecture

- **`lib/store/use-reference-data-store.ts` (new):** holds `schools`, `classes`, `students`, `transactions`, plus `status: 'idle' | 'loading' | 'error' | 'ready'` and a `loadReferenceData()` action that fires once from `app/(dashboard)/layout.tsx` on mount. Replaces every static `lib/mock-data` import of these four arrays across all components with a store selector — no other code in the consuming components changes.
- **`useFeeStore`:** same three actions, now backed by `GET/POST /api/fees`, `PATCH/DELETE /api/fees/[id]`.
- **`useDefaulterStore`:** single `defaulters` field, now populated by `GET /api/defaulters`.
- **`useAlertStore`:** extended to also hold fetched `alerts: Insight[]` (was previously read from a static import in the page); `dismissAlert` now also `PATCH`es `/api/alerts/[id]/dismiss` before updating local `dismissedIds`.
- **Loading/error UI:** `(dashboard)/layout.tsx` renders a glass-styled full-shell skeleton while `useReferenceDataStore`'s `status === 'loading'`, and a retry-capable error card on `'error'` — this is the one new piece of "empty state" handling this phase needs, since Phase 1 never had a loading state (data was always synchronously available).
- **`classesForSchool(schoolId)`** (currently a plain function in `lib/store/use-filter-store.ts` that filters a statically-imported `classes` array) becomes `classesForSchool(classes, schoolId)`, taking the store's `classes` array as an explicit parameter instead of importing it — callers (`GlobalFilters`) pass `useReferenceDataStore((s) => s.classes)` at the call site. This is the one small signature change in the migration; every other consumer keeps its current call shape.

## C. API Route Inventory

`schoolId`/`classId` query params on `/api/classes` and `/api/students` below are supported by the route for future/teammate use, but `useReferenceDataStore.loadReferenceData()` always calls them with no params (fetch-all) — filtering stays entirely client-side via the existing `studentsInScope`/`classesForSchool` functions, now filtering the store's arrays instead of a static import, per the Global Constraints.

```
GET    /api/schools
GET    /api/classes?schoolId=       (optional filter; store always fetches all)
GET    /api/students?schoolId=&classId=  (optional filter; store always fetches all)
GET    /api/transactions
GET    /api/fees
POST   /api/fees
PATCH  /api/fees/[id]
DELETE /api/fees/[id]
GET    /api/defaulters
GET    /api/alerts
PATCH  /api/alerts/[id]/dismiss
GET    /api/whatsapp/logs
POST   /api/whatsapp/send
POST   /api/whatsapp/bulk
POST   /api/auth/login
POST   /api/auth/logout
```

Every route validates its input (body shape, required fields) and returns `{ error }` + appropriate status on failure; every route other than `/api/auth/*` requires a valid session (enforced by `middleware.ts`, not re-checked per-route, since middleware runs first for all matched paths).

## D. WhatsApp Notification System

- **`lib/whatsapp/provider.ts`:** `interface WhatsAppProvider { send(recipientContact: string, message: string): Promise<{ externalId: string }> }` and `class SimulatedWhatsAppProvider implements WhatsAppProvider` (resolves immediately with a fake `externalId`). A real Twilio/Meta implementation later is a new file implementing the same interface, swapped in one line.
- **`POST /api/whatsapp/send`** — body `{ studentId, messageType }`. Inserts a `whatsapp_logs` row (`status: 'sent'`, `sent_at: now`), calls the provider, then — since there's no real delivery webhook to wait for — synchronously computes and writes the rest of the simulated lifecycle before responding: `delivered_at = sent_at + ~2s`, and (weighted random, ~70%) `read_at = delivered_at + ~5s`, updating `status` to `'delivered'` or `'read'` accordingly. No background job or queue needed — the whole lifecycle resolves within the one request/response.
- **`POST /api/whatsapp/bulk`** — body `{ studentIds: string[], messageType }`. Same per-recipient lifecycle as `/send`, looped; returns a summary (`{ sent: number, logs: WhatsAppLogEntry[] }`). This is what a future "Send WhatsApp Alert" bulk button (e.g. on the Defaulter Board) calls.
- **`GET /api/whatsapp/logs`** — replaces the static `whatsappLog` mock array feeding the AI Insights sheet's WhatsApp tab; the UI code there is otherwise unchanged.

## E. Authentication & Route Protection

- **Supabase Auth, email/password.** No public signup. `scripts/seed-admin.ts` creates the one admin account via the Supabase Admin API (`supabase.auth.admin.createUser`), with a placeholder email/password documented in the script for the team to change.
- **`app/login/page.tsx` (new, outside the `(dashboard)` group):** a single glass-styled email/password form, dark aesthetic matching the rest of the app, posting to `POST /api/auth/login`.
- **`middleware.ts` (new, repo root):** uses `@supabase/ssr`'s `createServerClient` to read the session cookie on every request. Unauthenticated request to any `(dashboard)/*` or `/api/*` (excluding `/api/auth/*`) path → redirect to `/login` (or `401 { error }` for API routes). Authenticated request to `/login` → redirect to `/`.
- **`POST /api/auth/logout`:** signs out via Supabase, clears the session cookie.
- **Topbar avatar menu:** the existing static `Avatar`/`AvatarFallback` in `components/layout/topbar.tsx` gains a real `DropdownMenu` (shadcn component, installed but unused in Phase 1) with a single "Log out" action calling `/api/auth/logout` then redirecting to `/login`.

## F. Error Handling

- Every store action that can fail (all of them, now that they hit the network) wraps its `fetch()` in a try/catch; on failure, state is left unchanged and the calling component shows an error toast (`toast.error(...)`) alongside the existing success-toast pattern.
- API routes never throw uncaught — each Route Handler wraps its Supabase call and returns `{ error }` + status on any failure, so the client's `!response.ok` branch always has a message to surface.

## G. Testing Strategy

- Pure logic stays Vitest-unit-tested exactly as Phase 1 did: the moved defaulter-derivation function, WhatsApp lifecycle timing helpers (delivered/read offset + read-probability, tested with an injected RNG for determinism), and any new validation helpers.
- Zustand store tests mock `global.fetch` (`vi.fn()`) to verify state transitions from a mocked success/error response, without a real network call — same testing philosophy as Phase 1's store tests, extended to cover the new failure paths.
- API routes and the Supabase schema itself are verified manually against the real (seeded) database via `npm run dev` + curl, the same verification style Phase 1 used for UI composition — a full integration-test harness against a live database is out of scope for this phase's time budget.
