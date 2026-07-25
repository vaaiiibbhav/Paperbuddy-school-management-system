# Phase 2: Supabase Backend, Live API, WhatsApp & Auth — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Phase 1's static mock-data layer with a real Supabase database, live Next.js API routes, a simulated-send WhatsApp notification system with a persisted log, and Supabase Auth gating the `(dashboard)` route group — while keeping every existing UI component and its props unchanged.

**Architecture:** Next.js Route Handlers under `app/api/*` are the only code that talks to Supabase (service-role key, server-only). Zustand stores keep their Phase 1 names/actions but call `fetch()` instead of mutating in-memory arrays; a new `useReferenceDataStore` replaces static `lib/mock-data` imports. Supabase Auth + `middleware.ts` (via `@supabase/ssr`) protect `(dashboard)/*`.

**Tech Stack:** Next.js 16 (App Router, Route Handlers), `@supabase/supabase-js`, `@supabase/ssr`, Supabase Postgres, existing Zustand/Vitest/Tailwind stack from Phase 1.

## Global Constraints

- Every Supabase access happens server-side only, inside `app/api/*` Route Handlers, using `SUPABASE_SERVICE_ROLE_KEY` (never exposed to the client). RLS is enabled on every table with zero permissive policies.
- All existing UI components, prop interfaces, and the dark-glassmorphic aesthetic from Phase 1 are preserved unchanged — this is a data-source swap, not a redesign.
- Zustand stores keep their Phase 1 action names (`addFee`, `deleteFee`, `dismissAlert`, etc.); implementations change from local-array mutation to `fetch()` + response-driven state update.
- `studentsInScope` and every existing `useMemo` scoping computation in `app/(dashboard)/fees/page.tsx` and `app/(dashboard)/page.tsx` are reused unchanged.
- WhatsApp sending is simulated behind a `WhatsAppProvider` interface (`lib/whatsapp/provider.ts`) — no real message leaves the server this phase.
- No public signup UI. One admin account, created by `scripts/seed-admin.ts`.
- API routes return `{ error: string }` + appropriate HTTP status on failure; every mutation gets a paired success/error toast.
- Package manager: npm. Next.js Route Handlers in this codebase (Next 16) type dynamic `params` as `Promise<{...}>` and require `await params` — every route in this plan uses that signature.
- `@supabase/ssr`'s `createServerClient` requires both `getAll()` and `setAll()` cookie methods — omitting `setAll` produces silent session-refresh bugs, so every client factory in this plan implements both.
- Spec reference: `docs/superpowers/specs/2026-07-25-phase2-backend-integration-design.md`

---

### Task 1: Supabase Project, Client Helpers & Dependencies

**Files:**
- Create: `lib/supabase/service-client.ts`
- Create: `lib/supabase/server-client.ts`
- Create: `.env.local.example`
- Modify: `package.json` (add `@supabase/supabase-js`, `@supabase/ssr`)

**Interfaces:**
- Consumes: nothing (foundational).
- Produces: `createServiceClient(): SupabaseClient` from `@/lib/supabase/service-client` — used by every data-access Route Handler (Tasks 4, 6, 7, 8, 10) via the service-role key, no user session involved. `createServerClient(): Promise<SupabaseClient>` from `@/lib/supabase/server-client` — used only by the auth routes (Task 11) via the anon key + request cookies. `env.SUPABASE_URL`, `env.SUPABASE_SERVICE_ROLE_KEY`, `env.NEXT_PUBLIC_SUPABASE_URL`, `env.NEXT_PUBLIC_SUPABASE_ANON_KEY`.

This task has a hard external dependency the plan cannot script: a live Supabase project's URL, anon key, and service-role key. Do not attempt to guess or fabricate these.

- [ ] **Step 1: Obtain Supabase project credentials**

Check whether `.env.local` already exists with `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` set. If it does not, STOP and report NEEDS_CONTEXT to the controller — do not proceed by inventing placeholder credentials. The controller will either provision a project via the Supabase MCP server (requires the human to complete an OAuth flow in a browser) or ask the human to paste an existing project's credentials directly.

Once credentials are available, create `.env.local` (already covered by the project's `.gitignore` via `.env*`) with:
```
SUPABASE_URL=<project-url>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
NEXT_PUBLIC_SUPABASE_URL=<project-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
```

- [ ] **Step 2: Install dependencies**

Run:
```bash
npm install @supabase/supabase-js @supabase/ssr
```

- [ ] **Step 3: Create the `.env.local.example` template**

Create `.env.local.example`:
```
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

- [ ] **Step 4: Create the service-role client (data-access routes)**

Create `lib/supabase/service-client.ts`:
```ts
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export function createServiceClient(): SupabaseClient {
  return createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
```

- [ ] **Step 5: Create the session-aware server client (auth routes)**

Create `lib/supabase/server-client.ts`:
```ts
import { createServerClient as createSupabaseServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createServerClient() {
  const cookieStore = await cookies()

  return createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        },
      },
    }
  )
}
```

- [ ] **Step 6: Verify the project still compiles and boots**

Run:
```bash
npx tsc --noEmit
npm run dev &
DEV_PID=$!
sleep 6
curl -sf http://localhost:3000 > /dev/null && echo "DEV SERVER OK"
kill $DEV_PID
```
Expected: `tsc` exits 0, `DEV SERVER OK` printed. (No route uses the new clients yet — this only confirms nothing broke.)

- [ ] **Step 7: Commit**

```bash
git add lib/supabase package.json package-lock.json .env.local.example
git commit -m "Add Supabase client helpers and dependencies"
```

---

### Task 2: Database Schema Migration & Seed Script

**Files:**
- Create: `supabase/migrations/0001_init.sql`
- Create: `scripts/seed.ts`
- Modify: `package.json` (add `"seed": "tsx scripts/seed.ts"` script and `tsx` dev dependency)

**Interfaces:**
- Consumes: `createServiceClient` (Task 1); Phase 1's deterministic mock-data generators (`lib/mock-data/schools.ts`, `classes.ts`, `students.ts`, `fee-categories.ts`, `ai-insights.ts` — read-only, not modified) as the exact source of seed content.
- Produces: the 7 tables below, live in Supabase, plus `fee_assignments` rows derived from Phase 1's `defaulters.ts` cycle so the live app shows the same demo defaulters Phase 1 did.

- [ ] **Step 1: Write the schema migration**

Create `supabase/migrations/0001_init.sql`:
```sql
create extension if not exists "pgcrypto";

create table schools (
  id uuid primary key default gen_random_uuid(),
  name text not null
);

create table classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  name text not null,
  section text not null
);

create table students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references schools(id) on delete cascade,
  class_id uuid not null references classes(id) on delete cascade,
  name text not null,
  guardian_contact text not null
);

create table fee_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null check (type in ('tuition','transport','late','custom')),
  amount numeric not null,
  applies_to text not null check (applies_to in ('all','class','student')),
  target_ids uuid[] not null default '{}',
  discount_percent numeric,
  penalty_percent numeric,
  due_date date not null
);

create table fee_assignments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(id) on delete cascade,
  fee_category_id uuid not null references fee_categories(id) on delete cascade,
  amount_due numeric not null,
  amount_paid numeric not null default 0,
  due_date date not null
);

create table transactions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(id) on delete cascade,
  fee_assignment_id uuid references fee_assignments(id) on delete set null,
  mode text not null check (mode in ('upi','cash','cheque')),
  amount numeric not null,
  date date not null,
  status text not null check (status in ('success','pending','failed')),
  receipt_id text not null unique
);

create table ai_alerts (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  severity text not null check (severity in ('high','medium')),
  created_at timestamptz not null default now(),
  dismissed_at timestamptz
);

create table whatsapp_logs (
  id uuid primary key default gen_random_uuid(),
  recipient_student_id uuid not null references students(id) on delete cascade,
  message_type text not null check (message_type in ('fee_reminder','attendance_alert')),
  status text not null check (status in ('queued','sent','delivered','read','failed')),
  sent_at timestamptz,
  delivered_at timestamptz,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

alter table schools enable row level security;
alter table classes enable row level security;
alter table students enable row level security;
alter table fee_categories enable row level security;
alter table fee_assignments enable row level security;
alter table transactions enable row level security;
alter table ai_alerts enable row level security;
alter table whatsapp_logs enable row level security;
```

- [ ] **Step 2: Apply the migration to the live Supabase project**

Use the Supabase MCP server's SQL-execution tool (or, if unavailable in this environment, the Supabase dashboard's SQL editor) to run the contents of `supabase/migrations/0001_init.sql` against the project from Task 1. Confirm all 8 tables exist via a `select table_name from information_schema.tables where table_schema = 'public';` query before continuing.

- [ ] **Step 3: Install `tsx` and add the seed script command**

Run:
```bash
npm install -D tsx
```
Add to `package.json`'s `"scripts"`: `"seed": "tsx scripts/seed.ts"`.

- [ ] **Step 4: Write the seed script**

Create `scripts/seed.ts`:
```ts
import { createClient } from '@supabase/supabase-js'
import { schools } from '../lib/mock-data/schools'
import { classes } from '../lib/mock-data/classes'
import { students } from '../lib/mock-data/students'
import { feeCategories } from '../lib/mock-data/fee-categories'
import { aiInsights } from '../lib/mock-data/ai-insights'

const DAYS_OVERDUE_CYCLE = [6, 15, 32, 45, 91, 120, 8, 35, 95, 20]

async function main() {
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

  const schoolIdMap = new Map<string, string>()
  for (const school of schools) {
    const { data, error } = await supabase.from('schools').insert({ name: school.name }).select('id').single()
    if (error) throw error
    schoolIdMap.set(school.id, data.id)
  }

  const classIdMap = new Map<string, string>()
  for (const schoolClass of classes) {
    const { data, error } = await supabase
      .from('classes')
      .insert({
        school_id: schoolIdMap.get(schoolClass.schoolId),
        name: schoolClass.name,
        section: schoolClass.section,
      })
      .select('id')
      .single()
    if (error) throw error
    classIdMap.set(schoolClass.id, data.id)
  }

  const studentIdMap = new Map<string, string>()
  for (const student of students) {
    const { data, error } = await supabase
      .from('students')
      .insert({
        school_id: schoolIdMap.get(student.schoolId),
        class_id: classIdMap.get(student.classId),
        name: student.name,
        guardian_contact: student.guardianContact,
      })
      .select('id')
      .single()
    if (error) throw error
    studentIdMap.set(student.id, data.id)
  }

  const feeCategoryIdMap = new Map<string, string>()
  for (const fee of feeCategories) {
    const { data, error } = await supabase
      .from('fee_categories')
      .insert({
        name: fee.name,
        type: fee.type,
        amount: fee.amount,
        applies_to: fee.appliesTo,
        target_ids: fee.targetIds.map((id) => classIdMap.get(id)).filter(Boolean),
        discount_percent: fee.discountPercent ?? null,
        penalty_percent: fee.penaltyPercent ?? null,
        due_date: fee.dueDate,
      })
      .select('id')
      .single()
    if (error) throw error
    feeCategoryIdMap.set(fee.id, data.id)
  }

  const tuitionFeeId = feeCategoryIdMap.get('fee-tuition')!
  const defaulterStudents = students.filter((_, index) => index % 4 === 0)
  const today = new Date()

  for (const [i, student] of defaulterStudents.entries()) {
    const daysOverdue = DAYS_OVERDUE_CYCLE[i % DAYS_OVERDUE_CYCLE.length]
    const dueDate = new Date(today)
    dueDate.setDate(dueDate.getDate() - daysOverdue)
    const amountDue = 1000 + ((i * 317) % 6000)

    const { error } = await supabase.from('fee_assignments').insert({
      student_id: studentIdMap.get(student.id),
      fee_category_id: tuitionFeeId,
      amount_due: amountDue,
      amount_paid: 0,
      due_date: dueDate.toISOString().slice(0, 10),
    })
    if (error) throw error
  }

  const paidStudents = students.filter((_, index) => index % 4 !== 0).slice(0, 60)
  const modes = ['upi', 'cash', 'cheque'] as const
  for (const [i, student] of paidStudents.entries()) {
    const amount = 1000 + ((i * 271) % 8000)
    const day = (i % 28) + 1
    const { error } = await supabase.from('transactions').insert({
      student_id: studentIdMap.get(student.id),
      mode: modes[i % modes.length],
      amount,
      date: `2026-07-${day.toString().padStart(2, '0')}`,
      status: 'success',
      receipt_id: `RCPT-2026-${(1000 + i).toString()}`,
    })
    if (error) throw error
  }

  for (const insight of aiInsights) {
    const { error } = await supabase.from('ai_alerts').insert({
      message: insight.text,
      severity: insight.category === 'fees' && insight.text.includes('dropped') ? 'high' : 'medium',
      created_at: insight.timestamp,
    })
    if (error) throw error
  }

  console.log(
    `Seeded ${schools.length} schools, ${classes.length} classes, ${students.length} students, ${feeCategories.length} fee categories, ${defaulterStudents.length} fee assignments, ${paidStudents.length} transactions, ${aiInsights.length} AI alerts.`
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
```

- [ ] **Step 5: Run the seed script against the live database**

Run:
```bash
npm run seed
```
Expected: prints the summary line with non-zero counts for every entity, exits 0.

- [ ] **Step 6: Verify seeded data via a spot-check query**

Use the Supabase MCP server (or dashboard SQL editor) to run `select count(*) from students;` and `select count(*) from fee_assignments;` — both should return non-zero counts matching the seed script's summary line.

- [ ] **Step 7: Commit**

```bash
git add supabase scripts package.json package-lock.json
git commit -m "Add database schema migration and seed script"
```

---

### Task 3: Defaulter Derivation Logic

**Files:**
- Create: `lib/selectors/derive-defaulter.ts`
- Test: `lib/selectors/derive-defaulter.test.ts`

**Interfaces:**
- Consumes: `deriveUrgency(daysOverdue: number): UrgencyTier` from `@/lib/mock-data/urgency` (unchanged from Phase 1).
- Produces: `interface FeeAssignmentRow { id, studentId, amountDue, amountPaid, dueDate }`, `interface DerivedDefaulter { id, studentId, amountDue, daysOverdue, urgency }`, `deriveDefaulters(assignments: FeeAssignmentRow[], today?: Date): DerivedDefaulter[]` from `@/lib/selectors/derive-defaulter` — consumed by Task 7's `GET /api/defaulters`.

- [ ] **Step 1: Write the failing tests**

Create `lib/selectors/derive-defaulter.test.ts`:
```ts
import { describe, it, expect } from 'vitest'
import { deriveDefaulters } from './derive-defaulter'

describe('deriveDefaulters', () => {
  const today = new Date('2026-07-25')

  it('excludes assignments that are fully paid', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 1000, dueDate: '2026-06-01' }],
      today
    )
    expect(result).toHaveLength(0)
  })

  it('excludes assignments not yet due', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 0, dueDate: '2026-08-01' }],
      today
    )
    expect(result).toHaveLength(0)
  })

  it('computes outstanding amount as amountDue minus amountPaid', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 400, dueDate: '2026-06-01' }],
      today
    )
    expect(result[0].amountDue).toBe(600)
  })

  it('assigns high urgency for more than 90 days overdue', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 0, dueDate: '2026-01-01' }],
      today
    )
    expect(result[0].urgency).toBe('high')
  })

  it('assigns low urgency and the correct day count for a few days overdue', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-20' }],
      today
    )
    expect(result[0].urgency).toBe('low')
    expect(result[0].daysOverdue).toBe(5)
  })
})
```

- [ ] **Step 2: Run the tests and confirm they fail**

Run: `npx vitest run lib/selectors/derive-defaulter.test.ts`
Expected: FAIL — `derive-defaulter.ts` does not exist yet.

- [ ] **Step 3: Implement `deriveDefaulters`**

Create `lib/selectors/derive-defaulter.ts`:
```ts
import { deriveUrgency } from '@/lib/mock-data/urgency'
import type { UrgencyTier } from '@/lib/types'

export interface FeeAssignmentRow {
  id: string
  studentId: string
  amountDue: number
  amountPaid: number
  dueDate: string
}

export interface DerivedDefaulter {
  id: string
  studentId: string
  amountDue: number
  daysOverdue: number
  urgency: UrgencyTier
}

export function deriveDefaulters(assignments: FeeAssignmentRow[], today: Date = new Date()): DerivedDefaulter[] {
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const defaulters: DerivedDefaulter[] = []

  for (const assignment of assignments) {
    const outstanding = assignment.amountDue - assignment.amountPaid
    if (outstanding <= 0) continue

    const due = new Date(assignment.dueDate)
    const dueMidnight = new Date(due.getFullYear(), due.getMonth(), due.getDate())
    const daysOverdue = Math.floor((todayMidnight.getTime() - dueMidnight.getTime()) / (1000 * 60 * 60 * 24))
    if (daysOverdue <= 0) continue

    defaulters.push({
      id: assignment.id,
      studentId: assignment.studentId,
      amountDue: outstanding,
      daysOverdue,
      urgency: deriveUrgency(daysOverdue),
    })
  }

  return defaulters
}
```

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `npx vitest run lib/selectors/derive-defaulter.test.ts`
Expected: PASS (5 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/selectors/derive-defaulter.ts lib/selectors/derive-defaulter.test.ts
git commit -m "Add server-side defaulter derivation logic"
```

---

### Task 4: Reference Data API Routes

**Files:**
- Create: `app/api/schools/route.ts`
- Create: `app/api/classes/route.ts`
- Create: `app/api/students/route.ts`
- Create: `app/api/transactions/route.ts`

**Interfaces:**
- Consumes: `createServiceClient` (Task 1).
- Produces: `GET /api/schools` → `School[]`, `GET /api/classes[?schoolId=]` → `SchoolClass[]`, `GET /api/students[?schoolId=&classId=]` → `Student[]`, `GET /api/transactions` → `Transaction[]` — JSON shapes matching `lib/types/index.ts` exactly (camelCase), consumed by Task 5's `useReferenceDataStore`.

- [ ] **Step 1: Create the schools route**

Create `app/api/schools/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase.from('schools').select('id, name').order('name')

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data.map((row) => ({ id: row.id, name: row.name })))
}
```

- [ ] **Step 2: Create the classes route**

Create `app/api/classes/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const schoolId = searchParams.get('schoolId')

  const supabase = createServiceClient()
  let query = supabase.from('classes').select('id, school_id, name, section').order('name')
  if (schoolId) query = query.eq('school_id', schoolId)

  const { data, error } = await query
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(
    data.map((row) => ({ id: row.id, schoolId: row.school_id, name: row.name, section: row.section }))
  )
}
```

- [ ] **Step 3: Create the students route**

Create `app/api/students/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const schoolId = searchParams.get('schoolId')
  const classId = searchParams.get('classId')

  const supabase = createServiceClient()
  let query = supabase.from('students').select('id, school_id, class_id, name, guardian_contact')
  if (schoolId) query = query.eq('school_id', schoolId)
  if (classId) query = query.eq('class_id', classId)

  const { data, error } = await query
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(
    data.map((row) => ({
      id: row.id,
      schoolId: row.school_id,
      classId: row.class_id,
      name: row.name,
      guardianContact: row.guardian_contact,
    }))
  )
}
```

- [ ] **Step 4: Create the transactions route**

Create `app/api/transactions/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('transactions')
    .select('id, student_id, mode, amount, date, status, receipt_id')
    .order('date', { ascending: false })

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(
    data.map((row) => ({
      id: row.id,
      studentId: row.student_id,
      mode: row.mode,
      amount: row.amount,
      date: row.date,
      status: row.status,
      receiptId: row.receipt_id,
    }))
  )
}
```

- [ ] **Step 5: Manually verify against the live, seeded database**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 6
curl -s http://localhost:3000/api/schools | head -c 300
echo
curl -s http://localhost:3000/api/students | head -c 300
echo
curl -s "http://localhost:3000/api/classes?schoolId=$(curl -s http://localhost:3000/api/schools | node -e "process.stdin.on('data', d => console.log(JSON.parse(d)[0].id))")" | head -c 300
echo
curl -s http://localhost:3000/api/transactions | head -c 300
kill $DEV_PID
```
Expected: each response is a non-empty JSON array with the camelCase shape above (e.g. `[{"id":"...","name":"Greenwood International School"}...]`).

- [ ] **Step 6: Type-check**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 7: Commit**

```bash
git add app/api/schools app/api/classes app/api/students app/api/transactions
git commit -m "Add reference data API routes (schools, classes, students, transactions)"
```

---

### Task 5: Reference Data Store & Consumer Migration

**Files:**
- Create: `lib/store/use-reference-data-store.ts`
- Modify: `app/(dashboard)/layout.tsx` (becomes a Client Component with a loading/error shell)
- Modify: `lib/store/use-filter-store.ts`
- Modify: `lib/store/use-filter-store.test.ts`
- Modify: `lib/selectors/overview-stats.ts`
- Modify: `lib/selectors/overview-stats.test.ts`
- Modify: `components/layout/global-filters.tsx`
- Modify: `components/fees/defaulter-card.tsx`
- Modify: `components/fees/transaction-log.tsx`
- Modify: `components/fees/receipt-preview-modal.tsx`
- Modify: `app/(dashboard)/page.tsx`
- Modify: `app/(dashboard)/fees/page.tsx`

**Interfaces:**
- Consumes: `GET /api/schools`, `/api/classes`, `/api/students`, `/api/transactions` (Task 4).
- Produces: `useReferenceDataStore` (`schools: School[]`, `classes: SchoolClass[]`, `students: Student[]`, `transactions: Transaction[]`, `status: 'idle'|'loading'|'error'|'ready'`, `error: string | null`, `loadReferenceData(): Promise<void>`) from `@/lib/store/use-reference-data-store`; `classesForSchool(classes: SchoolClass[], schoolId: string): SchoolClass[]` (signature changed — now takes `classes` explicitly); `studentsInScope(students: Student[], schoolId: string, classId: string | null): Student[]` and `computeOverviewStats(scopedStudents, transactions, defaulters, activeAlerts?): OverviewStats` (both signatures changed — `students`/`transactions`/`defaulters` are now explicit parameters, not static imports) — consumed by Task 6-8's page-level wiring.

This is the largest single-file-count task in the plan, but every change is the same mechanical pattern repeated: replace a static `lib/mock-data` import with a `useReferenceDataStore` selector at the call site. Do them in the order below so nothing is left importing an array a prior step already removed.

- [ ] **Step 1: Create the reference data store**

Create `lib/store/use-reference-data-store.ts`:
```ts
import { create } from 'zustand'
import type { School, SchoolClass, Student, Transaction } from '@/lib/types'

interface ReferenceDataState {
  schools: School[]
  classes: SchoolClass[]
  students: Student[]
  transactions: Transaction[]
  status: 'idle' | 'loading' | 'error' | 'ready'
  error: string | null
  loadReferenceData: () => Promise<void>
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error ?? `Request to ${url} failed with status ${response.status}`)
  }
  return response.json()
}

export const useReferenceDataStore = create<ReferenceDataState>((set) => ({
  schools: [],
  classes: [],
  students: [],
  transactions: [],
  status: 'idle',
  error: null,
  loadReferenceData: async () => {
    set({ status: 'loading', error: null })
    try {
      const [schools, classes, students, transactions] = await Promise.all([
        fetchJson<School[]>('/api/schools'),
        fetchJson<SchoolClass[]>('/api/classes'),
        fetchJson<Student[]>('/api/students'),
        fetchJson<Transaction[]>('/api/transactions'),
      ])
      set({ schools, classes, students, transactions, status: 'ready' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : 'Failed to load data' })
    }
  },
}))
```

- [ ] **Step 2: Update `use-filter-store.ts` to stop importing static schools/classes**

Replace the full contents of `lib/store/use-filter-store.ts`:
```ts
import { create } from 'zustand'
import type { SchoolClass } from '@/lib/types'

interface DateRange {
  from: string | null
  to: string | null
}

interface FilterState {
  schoolId: string
  classId: string | null
  dateRange: DateRange
  setSchool: (schoolId: string) => void
  setClass: (classId: string | null) => void
  setDateRange: (range: DateRange) => void
  resetFilters: () => void
}

export const useFilterStore = create<FilterState>((set) => ({
  schoolId: '',
  classId: null,
  dateRange: { from: null, to: null },
  setSchool: (schoolId) => set({ schoolId, classId: null }),
  setClass: (classId) => set({ classId }),
  setDateRange: (dateRange) => set({ dateRange }),
  resetFilters: () => set({ schoolId: '', classId: null, dateRange: { from: null, to: null } }),
}))

export function classesForSchool(classes: SchoolClass[], schoolId: string) {
  return classes.filter((c) => c.schoolId === schoolId)
}
```
(`schoolId` starts empty because schools now load asynchronously — Step 3 sets a real default once the reference data store resolves. There is no more `DEFAULT_SCHOOL_ID` constant.)

- [ ] **Step 3: Update `app/(dashboard)/layout.tsx` to load data and gate rendering**

Replace the full contents of `app/(dashboard)/layout.tsx`:
```tsx
'use client'

import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'
import { Sidebar } from '@/components/layout/sidebar'
import { Topbar } from '@/components/layout/topbar'
import { AIInsightsSheet } from '@/components/layout/ai-insights-sheet'
import { TooltipProvider } from '@/components/ui/tooltip'
import { GlassCard } from '@/components/shared/glass-card'
import { Button } from '@/components/ui/button'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { useFilterStore } from '@/lib/store/use-filter-store'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const status = useReferenceDataStore((state) => state.status)
  const error = useReferenceDataStore((state) => state.error)
  const loadReferenceData = useReferenceDataStore((state) => state.loadReferenceData)

  useEffect(() => {
    loadReferenceData().then(() => {
      const { schools } = useReferenceDataStore.getState()
      const filterState = useFilterStore.getState()
      if (!filterState.schoolId && schools.length > 0) {
        filterState.setSchool(schools[0].id)
      }
    })
  }, [loadReferenceData])

  if (status === 'idle' || status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <GlassCard className="text-sm text-slate-400">Loading FeeFlow…</GlassCard>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <GlassCard className="flex max-w-sm flex-col items-center gap-3 text-center">
          <AlertCircle className="h-8 w-8 text-rose-400" />
          <p className="text-sm text-slate-300">{error ?? 'Something went wrong loading FeeFlow.'}</p>
          <Button onClick={() => loadReferenceData()}>Retry</Button>
        </GlassCard>
      </div>
    )
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">{children}</main>
        </div>
        <AIInsightsSheet />
      </div>
    </TooltipProvider>
  )
}
```

- [ ] **Step 4: Update `overview-stats.ts` to take students/transactions/defaulters explicitly**

Replace the full contents of `lib/selectors/overview-stats.ts`:
```ts
import { attendanceSummary, alerts } from '@/lib/mock-data'
import type { Alert } from '@/lib/mock-data/alerts'
import type { Student, Transaction, Defaulter } from '@/lib/types'

export interface OverviewStats {
  revenueMTD: number
  pendingFees: number
  attendancePercent: number
  activeAlertsCount: number
}

export function studentsInScope(students: Student[], schoolId: string, classId: string | null): Student[] {
  return students.filter(
    (student) => student.schoolId === schoolId && (classId ? student.classId === classId : true)
  )
}

/**
 * `activeAlerts` defaults to the full seed list, but callers pass the alerts that are
 * still undismissed (see `useAlertStore`) so the "Active Alerts" stat card matches the
 * alert strip.
 */
export function computeOverviewStats(
  scopedStudents: Student[],
  transactions: Transaction[],
  defaulters: Defaulter[],
  activeAlerts: Alert[] = alerts
): OverviewStats {
  const scopedStudentIds = new Set(scopedStudents.map((student) => student.id))
  const scopedTransactions = transactions.filter((txn) => scopedStudentIds.has(txn.studentId))
  const scopedDefaulters = defaulters.filter((defaulter) => scopedStudentIds.has(defaulter.studentId))

  return {
    revenueMTD: scopedTransactions.reduce((sum, txn) => sum + txn.amount, 0),
    pendingFees: scopedDefaulters.reduce((sum, defaulter) => sum + defaulter.amountDue, 0),
    attendancePercent: attendanceSummary.overallPercent,
    activeAlertsCount: activeAlerts.length,
  }
}
```
(`attendanceSummary` and the default `alerts` stay mocked — Attendance is still a Phase 1 placeholder and Task 8 handles the alerts pipeline separately.)

- [ ] **Step 5: Rewrite the store/selector tests for the new signatures**

Replace the full contents of `lib/store/use-filter-store.test.ts`:
```ts
import { describe, it, expect } from 'vitest'
import { useFilterStore, classesForSchool } from './use-filter-store'
import type { SchoolClass } from '@/lib/types'

const testClasses: SchoolClass[] = [
  { id: 'c1', schoolId: 'sch-1', name: 'Grade 1', section: 'A' },
  { id: 'c2', schoolId: 'sch-2', name: 'Grade 1', section: 'A' },
]

describe('classesForSchool', () => {
  it('returns only classes belonging to the given school', () => {
    expect(classesForSchool(testClasses, 'sch-1')).toEqual([testClasses[0]])
  })
})

describe('useFilterStore', () => {
  it('resets classId when the school changes', () => {
    useFilterStore.getState().setClass('some-class-id')
    useFilterStore.getState().setSchool('sch-2')
    const state = useFilterStore.getState()
    expect(state.schoolId).toBe('sch-2')
    expect(state.classId).toBeNull()
  })

  it('resetFilters clears school, class, and date range', () => {
    useFilterStore.getState().setSchool('sch-3')
    useFilterStore.getState().setDateRange({ from: '2026-01-01', to: '2026-01-31' })
    useFilterStore.getState().resetFilters()
    const state = useFilterStore.getState()
    expect(state.schoolId).toBe('')
    expect(state.classId).toBeNull()
    expect(state.dateRange).toEqual({ from: null, to: null })
  })
})
```

Replace the full contents of `lib/selectors/overview-stats.test.ts`:
```ts
import { describe, it, expect } from 'vitest'
import { computeOverviewStats, studentsInScope } from './overview-stats'
import type { Student, Transaction, Defaulter } from '@/lib/types'

const testStudents: Student[] = [
  { id: 's1', schoolId: 'sch-1', classId: 'c1', name: 'A', guardianContact: '+91' },
  { id: 's2', schoolId: 'sch-1', classId: 'c2', name: 'B', guardianContact: '+91' },
  { id: 's3', schoolId: 'sch-2', classId: 'c3', name: 'C', guardianContact: '+91' },
]

describe('studentsInScope', () => {
  it('filters students by school', () => {
    const result = studentsInScope(testStudents, 'sch-1', null)
    expect(result).toHaveLength(2)
    expect(result.every((student) => student.schoolId === 'sch-1')).toBe(true)
  })

  it('further filters by class when provided', () => {
    expect(studentsInScope(testStudents, 'sch-1', 'c1')).toEqual([testStudents[0]])
  })
})

describe('computeOverviewStats', () => {
  const transactions: Transaction[] = [
    { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-01', status: 'success', receiptId: 'R1' },
    { id: 't2', studentId: 's3', mode: 'cash', amount: 500, date: '2026-07-02', status: 'success', receiptId: 'R2' },
  ]
  const defaulters: Defaulter[] = [
    { id: 'd1', studentId: 's1', amountDue: 200, daysOverdue: 10, urgency: 'low' },
    { id: 'd2', studentId: 's3', amountDue: 300, daysOverdue: 40, urgency: 'medium' },
  ]

  it('sums revenue and pending fees only for the scoped students', () => {
    const scoped = studentsInScope(testStudents, 'sch-1', null)
    const stats = computeOverviewStats(scoped, transactions, defaulters)
    expect(stats.revenueMTD).toBe(1000)
    expect(stats.pendingFees).toBe(200)
  })

  it('excludes transactions and defaulters outside the scope', () => {
    const scoped = studentsInScope(testStudents, 'sch-2', null)
    const stats = computeOverviewStats(scoped, transactions, defaulters)
    expect(stats.revenueMTD).toBe(500)
    expect(stats.pendingFees).toBe(300)
  })

  it('uses the provided activeAlerts length for the alert count', () => {
    const scoped = studentsInScope(testStudents, 'sch-1', null)
    const stats = computeOverviewStats(scoped, transactions, defaulters, [
      { id: 'a1', message: 'test', severity: 'high' },
    ])
    expect(stats.activeAlertsCount).toBe(1)
  })
})
```

- [ ] **Step 6: Run the updated tests and confirm they pass**

Run: `npx vitest run lib/store/use-filter-store.test.ts lib/selectors/overview-stats.test.ts`
Expected: PASS (2 + 4 tests).

- [ ] **Step 7: Rewire `GlobalFilters` to read schools/classes from the store**

Replace the full contents of `components/layout/global-filters.tsx`:
```tsx
'use client'

import { useState } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { Button } from '@/components/ui/button'
import { CalendarIcon } from 'lucide-react'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { useFilterStore, classesForSchool } from '@/lib/store/use-filter-store'
import { formatDateRangeLabel } from '@/lib/format'
import type { DateRange } from 'react-day-picker'

export function GlobalFilters() {
  const schools = useReferenceDataStore((state) => state.schools)
  const classes = useReferenceDataStore((state) => state.classes)
  const schoolId = useFilterStore((state) => state.schoolId)
  const classId = useFilterStore((state) => state.classId)
  const dateRange = useFilterStore((state) => state.dateRange)
  const setSchool = useFilterStore((state) => state.setSchool)
  const setClass = useFilterStore((state) => state.setClass)
  const setDateRange = useFilterStore((state) => state.setDateRange)

  const [calendarValue, setCalendarValue] = useState<DateRange | undefined>(undefined)
  const availableClasses = classesForSchool(classes, schoolId)

  function handleCalendarSelect(range: DateRange | undefined) {
    setCalendarValue(range)
    setDateRange({
      from: range?.from ? range.from.toISOString() : null,
      to: range?.to ? range.to.toISOString() : null,
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select value={schoolId} onValueChange={setSchool}>
        <SelectTrigger className="w-[180px] border-white/10 bg-white/5 text-slate-200">
          <SelectValue placeholder="School" />
        </SelectTrigger>
        <SelectContent>
          {schools.map((school) => (
            <SelectItem key={school.id} value={school.id}>
              {school.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={classId ?? 'all'} onValueChange={(value) => setClass(value === 'all' ? null : value)}>
        <SelectTrigger className="w-[150px] border-white/10 bg-white/5 text-slate-200">
          <SelectValue placeholder="Class" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All classes</SelectItem>
          {availableClasses.map((schoolClass) => (
            <SelectItem key={schoolClass.id} value={schoolClass.id}>
              {schoolClass.name} - {schoolClass.section}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-[220px] justify-start border-white/10 bg-white/5 text-slate-200 hover:bg-white/10">
            <CalendarIcon className="mr-2 h-4 w-4" />
            {formatDateRangeLabel(dateRange.from, dateRange.to)}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto border-white/10 bg-[#0B0F19] p-0" align="start">
          <Calendar mode="range" selected={calendarValue} onSelect={handleCalendarSelect} numberOfMonths={2} />
        </PopoverContent>
      </Popover>
    </div>
  )
}
```

- [ ] **Step 8: Rewire `DefaulterCard` and `ReceiptPreviewModal` to look up students from the store**

Replace the full contents of `components/fees/defaulter-card.tsx`:
```tsx
'use client'

import { GlassCard } from '@/components/shared/glass-card'
import { formatCurrency } from '@/lib/format'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import type { Defaulter } from '@/lib/types'

interface DefaulterCardProps {
  defaulter: Defaulter
}

export function DefaulterCard({ defaulter }: DefaulterCardProps) {
  const student = useReferenceDataStore((state) => state.students.find((s) => s.id === defaulter.studentId))

  return (
    <GlassCard className="p-4">
      <p className="text-sm font-semibold text-slate-100">{student?.name ?? 'Unknown student'}</p>
      <p className="mt-1 text-lg font-semibold text-slate-100">{formatCurrency(defaulter.amountDue)}</p>
      <p className="mt-1 text-xs text-slate-400">{defaulter.daysOverdue} days overdue</p>
    </GlassCard>
  )
}
```

Replace the full contents of `components/fees/receipt-preview-modal.tsx`:
```tsx
'use client'

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { formatCurrency, formatDate } from '@/lib/format'
import type { Transaction, PaymentMode } from '@/lib/types'

const MODE_LABEL: Record<PaymentMode, string> = { upi: 'UPI', cash: 'Cash', cheque: 'Cheque' }

interface ReceiptPreviewModalProps {
  transaction: Transaction | null
  onOpenChange: (open: boolean) => void
}

export function ReceiptPreviewModal({ transaction, onOpenChange }: ReceiptPreviewModalProps) {
  const student = useReferenceDataStore((state) =>
    transaction ? state.students.find((s) => s.id === transaction.studentId) : undefined
  )

  return (
    <Dialog open={!!transaction} onOpenChange={onOpenChange}>
      <DialogContent className="border-white/10 bg-[#0B0F19] sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-slate-100">Payment Receipt</DialogTitle>
        </DialogHeader>
        {transaction && (
          <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Receipt ID</span><span className="text-slate-200">{transaction.receiptId}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Student</span><span className="text-slate-200">{student?.name}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Mode</span><span className="text-slate-200">{MODE_LABEL[transaction.mode]}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Date</span><span className="text-slate-200">{formatDate(transaction.date)}</span></div>
            <div className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold"><span className="text-slate-300">Amount</span><span className="text-slate-100">{formatCurrency(transaction.amount)}</span></div>
          </div>
        )}
        <DialogFooter>
          <Button className="gap-1.5" disabled>
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

- [ ] **Step 9: Rewire `TransactionLog` to look up students from the store**

In `components/fees/transaction-log.tsx`: remove `import { students } from '@/lib/mock-data'`, add `import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'`, and inside `TransactionLog`, add `const students = useReferenceDataStore((state) => state.students)` as the first line of the function body (before the existing `const [selected, setSelected] = useState...`). No other line in this file changes — the `students.find(...)` call inside the `.map()` already works unchanged once `students` comes from the store instead of the removed import.

- [ ] **Step 10: Rewire the Overview page**

In `app/(dashboard)/page.tsx`, add imports `useReferenceDataStore` from `@/lib/store/use-reference-data-store` and `useDefaulterStore` from `@/lib/store/use-defaulter-store`, then inside `OverviewPage`, add:
```ts
const students = useReferenceDataStore((state) => state.students)
const transactions = useReferenceDataStore((state) => state.transactions)
const defaulters = useDefaulterStore((state) => state.defaulters)
```
and change the two call sites:
```ts
const scopedStudents = studentsInScope(students, schoolId, classId)
const activeAlerts = visibleAlerts(alerts, dismissedIds)
const stats = computeOverviewStats(scopedStudents, transactions, defaulters, activeAlerts)
```
(`defaulters` here is still Phase 1's static-seeded `useDefaulterStore` — Task 7 changes what populates it, not this call site.)

- [ ] **Step 11: Rewire the Fee Management page**

In `app/(dashboard)/fees/page.tsx`: remove `import { transactions } from '@/lib/mock-data'`, add `import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'`, and inside `FeeManagementPage` add `const students = useReferenceDataStore((state) => state.students)` and `const transactions = useReferenceDataStore((state) => state.transactions)` alongside the existing `useFilterStore`/`useDefaulterStore` selectors. Update the `scopedStudentIds` memo:
```ts
const scopedStudentIds = useMemo(
  () => new Set(studentsInScope(students, schoolId, classId).map((student) => student.id)),
  [students, schoolId, classId]
)
```

- [ ] **Step 12: Manually verify against the live, seeded database**

Run:
```bash
npm run dev
```
Navigate to `http://localhost:3000` and confirm: a brief loading state appears, then the shell renders with the School filter pre-populated to the first seeded school; switching schools updates the Class dropdown and the Overview stat cards; navigating to `/fees` shows real students' names on Defaulter Board cards and the transaction log. Stop the dev server once confirmed.

- [ ] **Step 13: Run the full test suite and type-check**

Run:
```bash
npx vitest run
npx tsc --noEmit
```
Expected: all tests PASS, `tsc` exits 0.

- [ ] **Step 14: Commit**

```bash
git add lib/store/use-reference-data-store.ts "app/(dashboard)/layout.tsx" lib/store/use-filter-store.ts lib/store/use-filter-store.test.ts lib/selectors/overview-stats.ts lib/selectors/overview-stats.test.ts components/layout/global-filters.tsx components/fees/defaulter-card.tsx components/fees/transaction-log.tsx components/fees/receipt-preview-modal.tsx "app/(dashboard)/page.tsx" "app/(dashboard)/fees/page.tsx"
git commit -m "Add reference data store and migrate every static mock-data consumer"
```

---

### Task 6: Fee CRUD API Migration

**Files:**
- Create: `app/api/fees/mapper.ts`
- Create: `app/api/fees/route.ts`
- Create: `app/api/fees/[id]/route.ts`
- Modify: `lib/store/use-fee-store.ts`
- Modify: `lib/store/use-fee-store.test.ts`
- Modify: `components/fees/fee-crud-modal.tsx`
- Modify: `app/(dashboard)/fees/page.tsx`

**Interfaces:**
- Consumes: `createServiceClient` (Task 1).
- Produces: `GET/POST /api/fees`, `PATCH/DELETE /api/fees/[id]`; `useFeeStore` keeps its Phase 1 shape but `addFee`/`updateFee`/`deleteFee` are now `Promise<void>` (they can reject — callers must handle errors) and a new `loadFees(): Promise<void>` action is added.

- [ ] **Step 1: Create the shared row/DTO mapper**

Create `app/api/fees/mapper.ts`:
```ts
import type { FeeCategory } from '@/lib/types'

export function toFeeCategory(row: {
  id: string
  name: string
  type: FeeCategory['type']
  amount: number
  applies_to: FeeCategory['appliesTo']
  target_ids: string[]
  discount_percent: number | null
  penalty_percent: number | null
  due_date: string
}): FeeCategory {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    amount: row.amount,
    appliesTo: row.applies_to,
    targetIds: row.target_ids,
    discountPercent: row.discount_percent ?? undefined,
    penaltyPercent: row.penalty_percent ?? undefined,
    dueDate: row.due_date,
  }
}
```

- [ ] **Step 2: Create the collection route**

Create `app/api/fees/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'
import { toFeeCategory } from './mapper'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase.from('fee_categories').select('*').order('due_date')

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data.map(toFeeCategory))
}

export async function POST(request: Request) {
  const body = await request.json()

  if (!body.name || typeof body.name !== 'string' || !body.amount || Number(body.amount) <= 0) {
    return Response.json({ error: 'Name and a positive amount are required.' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('fee_categories')
    .insert({
      name: body.name,
      type: body.type,
      amount: body.amount,
      applies_to: body.appliesTo,
      target_ids: body.targetIds ?? [],
      discount_percent: body.discountPercent ?? null,
      penalty_percent: body.penaltyPercent ?? null,
      due_date: body.dueDate,
    })
    .select('*')
    .single()

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(toFeeCategory(data), { status: 201 })
}
```

- [ ] **Step 3: Create the single-resource route**

Create `app/api/fees/[id]/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'
import { toFeeCategory } from '../mapper'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('fee_categories')
    .update({
      ...(body.name !== undefined && { name: body.name }),
      ...(body.type !== undefined && { type: body.type }),
      ...(body.amount !== undefined && { amount: body.amount }),
      ...(body.appliesTo !== undefined && { applies_to: body.appliesTo }),
      ...(body.targetIds !== undefined && { target_ids: body.targetIds }),
      ...(body.discountPercent !== undefined && { discount_percent: body.discountPercent ?? null }),
      ...(body.penaltyPercent !== undefined && { penalty_percent: body.penaltyPercent ?? null }),
      ...(body.dueDate !== undefined && { due_date: body.dueDate }),
    })
    .eq('id', id)
    .select('*')
    .single()

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(toFeeCategory(data))
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createServiceClient()
  const { error } = await supabase.from('fee_categories').delete().eq('id', id)

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return new Response(null, { status: 204 })
}
```

- [ ] **Step 4: Migrate `useFeeStore` to call the API**

Replace the full contents of `lib/store/use-fee-store.ts`:
```ts
import { create } from 'zustand'
import type { FeeCategory } from '@/lib/types'

interface FeeState {
  feeCategories: FeeCategory[]
  loadFees: () => Promise<void>
  addFee: (fee: Omit<FeeCategory, 'id'>) => Promise<void>
  updateFee: (id: string, updates: Partial<Omit<FeeCategory, 'id'>>) => Promise<void>
  deleteFee: (id: string) => Promise<void>
}

async function parseJsonOrThrow(response: Response) {
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.error ?? `Request failed with status ${response.status}`)
  return body
}

export const useFeeStore = create<FeeState>((set) => ({
  feeCategories: [],
  loadFees: async () => {
    const feeCategories = await parseJsonOrThrow(await fetch('/api/fees'))
    set({ feeCategories })
  },
  addFee: async (fee) => {
    const created = await parseJsonOrThrow(
      await fetch('/api/fees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fee),
      })
    )
    set((state) => ({ feeCategories: [...state.feeCategories, created] }))
  },
  updateFee: async (id, updates) => {
    const updated = await parseJsonOrThrow(
      await fetch(`/api/fees/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })
    )
    set((state) => ({
      feeCategories: state.feeCategories.map((category) => (category.id === id ? updated : category)),
    }))
  },
  deleteFee: async (id) => {
    const response = await fetch(`/api/fees/${id}`, { method: 'DELETE' })
    if (!response.ok) {
      const body = await response.json().catch(() => ({}))
      throw new Error(body.error ?? `Request failed with status ${response.status}`)
    }
    set((state) => ({ feeCategories: state.feeCategories.filter((category) => category.id !== id) }))
  },
}))
```

- [ ] **Step 5: Rewrite the store test to mock `fetch`**

Replace the full contents of `lib/store/use-fee-store.test.ts`:
```ts
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useFeeStore } from './use-fee-store'
import type { FeeCategory } from '@/lib/types'

const sampleFee: FeeCategory = {
  id: 'fee-1',
  name: 'Lab Fee',
  type: 'custom',
  amount: 750,
  appliesTo: 'all',
  targetIds: [],
  dueDate: '2026-09-01',
}

describe('useFeeStore', () => {
  beforeEach(() => {
    useFeeStore.setState({ feeCategories: [] })
    vi.restoreAllMocks()
  })

  it('loadFees populates feeCategories from the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [sampleFee] }) as unknown as typeof fetch

    await useFeeStore.getState().loadFees()
    expect(useFeeStore.getState().feeCategories).toEqual([sampleFee])
  })

  it('addFee appends the created fee returned by the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => sampleFee }) as unknown as typeof fetch

    await useFeeStore.getState().addFee({
      name: 'Lab Fee',
      type: 'custom',
      amount: 750,
      appliesTo: 'all',
      targetIds: [],
      dueDate: '2026-09-01',
    })
    expect(useFeeStore.getState().feeCategories).toEqual([sampleFee])
  })

  it('updateFee replaces the matching fee with the API response', async () => {
    useFeeStore.setState({ feeCategories: [sampleFee] })
    const updated = { ...sampleFee, amount: 900 }
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => updated }) as unknown as typeof fetch

    await useFeeStore.getState().updateFee('fee-1', { amount: 900 })
    expect(useFeeStore.getState().feeCategories).toEqual([updated])
  })

  it('deleteFee removes the fee on a successful response', async () => {
    useFeeStore.setState({ feeCategories: [sampleFee] })
    global.fetch = vi.fn().mockResolvedValue({ ok: true }) as unknown as typeof fetch

    await useFeeStore.getState().deleteFee('fee-1')
    expect(useFeeStore.getState().feeCategories).toHaveLength(0)
  })

  it('addFee throws and leaves state unchanged when the API returns an error', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ error: 'Name and a positive amount are required.' }),
    }) as unknown as typeof fetch

    await expect(
      useFeeStore.getState().addFee({
        name: '',
        type: 'custom',
        amount: 0,
        appliesTo: 'all',
        targetIds: [],
        dueDate: '2026-09-01',
      })
    ).rejects.toThrow('Name and a positive amount are required.')
    expect(useFeeStore.getState().feeCategories).toHaveLength(0)
  })
})
```

- [ ] **Step 6: Run the test and confirm it passes**

Run: `npx vitest run lib/store/use-fee-store.test.ts`
Expected: PASS (5 tests).

- [ ] **Step 7: Make `FeeCrudModal`'s submit async with error handling**

In `components/fees/fee-crud-modal.tsx`, replace the `handleSubmit` function with:
```tsx
async function handleSubmit() {
  if (!form.name.trim() || !form.amount || Number(form.amount) <= 0) {
    setError('Name and a positive amount are required.')
    return
  }

  const payload = {
    name: form.name.trim(),
    type: form.type,
    amount: Number(form.amount),
    appliesTo: form.appliesTo,
    targetIds: fee?.targetIds ?? [],
    discountPercent: form.discountPercent ? Number(form.discountPercent) : undefined,
    penaltyPercent: form.penaltyPercent ? Number(form.penaltyPercent) : undefined,
    dueDate: form.dueDate || new Date().toISOString().slice(0, 10),
  }

  try {
    if (fee) {
      await updateFee(fee.id, payload)
      toast.success('Fee category updated')
    } else {
      await addFee(payload)
      toast.success('Fee category created')
    }
    onOpenChange(false)
  } catch (err) {
    toast.error(err instanceof Error ? err.message : 'Something went wrong')
  }
}
```
No other line in this file changes — `Button onClick={handleSubmit}` already works with an async handler.

- [ ] **Step 8: Load fees on mount and handle delete errors on the Fee Management page**

In `app/(dashboard)/fees/page.tsx`: change the `react` import to `import { useEffect, useMemo, useState } from 'react'`, add `const loadFees = useFeeStore((state) => state.loadFees)` alongside the existing `useFeeStore` selectors, add this effect after the `useMemo` block:
```ts
useEffect(() => {
  loadFees()
}, [loadFees])
```
and replace `handleDelete` with:
```ts
async function handleDelete(fee: FeeCategory) {
  try {
    await deleteFee(fee.id)
    toast.success(`${fee.name} deleted`)
  } catch (err) {
    toast.error(err instanceof Error ? err.message : 'Something went wrong')
  }
}
```

- [ ] **Step 9: Manually verify against the live, seeded database**

Run:
```bash
npm run dev
```
Navigate to `http://localhost:3000/fees`, confirm the 4 seeded fee categories render, create a new fee, edit one, delete one — each shows the correct toast and the change persists across a page refresh (confirming it actually round-tripped through Supabase, not just local state). Stop the dev server once confirmed.

- [ ] **Step 10: Run the full test suite and type-check**

Run:
```bash
npx vitest run
npx tsc --noEmit
```
Expected: all tests PASS, `tsc` exits 0.

- [ ] **Step 11: Commit**

```bash
git add app/api/fees lib/store/use-fee-store.ts lib/store/use-fee-store.test.ts components/fees/fee-crud-modal.tsx "app/(dashboard)/fees/page.tsx"
git commit -m "Migrate Fee CRUD to live Supabase-backed API routes"
```

---

### Task 7: Defaulters API Migration

**Files:**
- Create: `app/api/defaulters/route.ts`
- Modify: `lib/store/use-defaulter-store.ts`
- Modify: `lib/store/use-defaulter-store.test.ts`
- Modify: `app/(dashboard)/fees/page.tsx`

**Interfaces:**
- Consumes: `deriveDefaulters` (Task 3), `createServiceClient` (Task 1).
- Produces: `GET /api/defaulters`; `useDefaulterStore` gains `loadDefaulters(): Promise<void>`, initial `defaulters` becomes `[]` instead of the Phase 1 static seed.

- [ ] **Step 1: Create the defaulters route**

Create `app/api/defaulters/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'
import { deriveDefaulters } from '@/lib/selectors/derive-defaulter'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('fee_assignments')
    .select('id, student_id, amount_due, amount_paid, due_date')

  if (error) return Response.json({ error: error.message }, { status: 500 })

  const assignments = data.map((row) => ({
    id: row.id,
    studentId: row.student_id,
    amountDue: row.amount_due,
    amountPaid: row.amount_paid,
    dueDate: row.due_date,
  }))

  return Response.json(deriveDefaulters(assignments))
}
```

- [ ] **Step 2: Migrate `useDefaulterStore` to fetch live data**

Replace the full contents of `lib/store/use-defaulter-store.ts`:
```ts
import { create } from 'zustand'
import type { Defaulter, UrgencyTier } from '@/lib/types'

interface DefaulterState {
  defaulters: Defaulter[]
  loadDefaulters: () => Promise<void>
}

export const useDefaulterStore = create<DefaulterState>((set) => ({
  defaulters: [],
  loadDefaulters: async () => {
    const response = await fetch('/api/defaulters')
    const body = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(body.error ?? `Request failed with status ${response.status}`)
    set({ defaulters: body })
  },
}))

export function defaultersByTier(defaulters: Defaulter[], tier: UrgencyTier) {
  return defaulters.filter((defaulter) => defaulter.urgency === tier)
}
```

- [ ] **Step 3: Rewrite the store test**

Replace the full contents of `lib/store/use-defaulter-store.test.ts`:
```ts
import { describe, it, expect, vi } from 'vitest'
import { useDefaulterStore, defaultersByTier } from './use-defaulter-store'
import type { Defaulter } from '@/lib/types'

const testDefaulters: Defaulter[] = [
  { id: 'd1', studentId: 's1', amountDue: 500, daysOverdue: 95, urgency: 'high' },
  { id: 'd2', studentId: 's2', amountDue: 300, daysOverdue: 40, urgency: 'medium' },
  { id: 'd3', studentId: 's3', amountDue: 100, daysOverdue: 10, urgency: 'low' },
]

describe('defaultersByTier', () => {
  it('partitions defaulters into the three urgency tiers without loss', () => {
    const high = defaultersByTier(testDefaulters, 'high')
    const medium = defaultersByTier(testDefaulters, 'medium')
    const low = defaultersByTier(testDefaulters, 'low')
    expect(high.length + medium.length + low.length).toBe(testDefaulters.length)
    expect(high.every((d) => d.urgency === 'high')).toBe(true)
    expect(medium.every((d) => d.urgency === 'medium')).toBe(true)
    expect(low.every((d) => d.urgency === 'low')).toBe(true)
  })
})

describe('useDefaulterStore', () => {
  it('loadDefaulters populates defaulters from the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => testDefaulters }) as unknown as typeof fetch

    await useDefaulterStore.getState().loadDefaulters()
    expect(useDefaulterStore.getState().defaulters).toEqual(testDefaulters)
  })
})
```

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `npx vitest run lib/store/use-defaulter-store.test.ts`
Expected: PASS (2 tests).

- [ ] **Step 5: Load defaulters alongside fees on the Fee Management page**

In `app/(dashboard)/fees/page.tsx`, add `const loadDefaulters = useDefaulterStore((state) => state.loadDefaulters)` alongside the existing `useDefaulterStore` selector, then replace the Task 6 `useEffect` with:
```ts
useEffect(() => {
  Promise.all([loadFees(), loadDefaulters()]).catch((err) => {
    toast.error(err instanceof Error ? err.message : 'Failed to load fee data')
  })
}, [loadFees, loadDefaulters])
```

- [ ] **Step 6: Manually verify against the live, seeded database**

Run:
```bash
npm run dev
```
Navigate to `http://localhost:3000/fees` → Defaulter Board tab, confirm real defaulters appear across the High/Medium/Low columns (seeded by Task 2's `fee_assignments` rows), with correct student names, amounts, and day counts. Stop the dev server once confirmed.

- [ ] **Step 7: Run the full test suite and type-check**

Run:
```bash
npx vitest run
npx tsc --noEmit
```
Expected: all tests PASS, `tsc` exits 0.

- [ ] **Step 8: Commit**

```bash
git add app/api/defaulters lib/store/use-defaulter-store.ts lib/store/use-defaulter-store.test.ts "app/(dashboard)/fees/page.tsx"
git commit -m "Migrate Defaulter Tracking to a live, server-derived API route"
```

---

### Task 8: Alerts API Migration

**Files:**
- Create: `app/api/alerts/route.ts`
- Create: `app/api/alerts/[id]/dismiss/route.ts`
- Modify: `lib/store/use-alert-store.ts`
- Modify: `lib/store/use-alert-store.test.ts`
- Modify: `components/overview/alert-strip.tsx`
- Modify: `app/(dashboard)/page.tsx`

**Interfaces:**
- Consumes: `createServiceClient` (Task 1).
- Produces: `GET /api/alerts` (returns only non-dismissed alerts, server-filtered), `PATCH /api/alerts/[id]/dismiss`; `useAlertStore` gains `alerts: Alert[]` and `loadAlerts(): Promise<void>`, `dismissAlert` becomes `Promise<void>`.

`GET /api/alerts` filters `dismissed_at is null` server-side, so the client only ever fetches active alerts — `dismissedIds` stays as same-session optimistic tracking (so a dismissed alert disappears from the strip instantly without a refetch) but starts empty on every fresh load, since anything already dismissed simply isn't in the fetched list. `visibleAlerts` is unchanged.

- [ ] **Step 1: Create the alerts collection route**

Create `app/api/alerts/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('ai_alerts')
    .select('id, message, severity')
    .is('dismissed_at', null)
    .order('created_at', { ascending: false })

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}
```

- [ ] **Step 2: Create the dismiss route**

Create `app/api/alerts/[id]/dismiss/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createServiceClient()
  const { error } = await supabase
    .from('ai_alerts')
    .update({ dismissed_at: new Date().toISOString() })
    .eq('id', id)

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return new Response(null, { status: 204 })
}
```

- [ ] **Step 3: Migrate `useAlertStore` to fetch and dismiss live data**

Replace the full contents of `lib/store/use-alert-store.ts`:
```ts
import { create } from 'zustand'
import type { Alert } from '@/lib/mock-data/alerts'

interface AlertState {
  alerts: Alert[]
  dismissedIds: string[]
  loadAlerts: () => Promise<void>
  dismissAlert: (id: string) => Promise<void>
  resetDismissed: () => void
}

export const useAlertStore = create<AlertState>((set, get) => ({
  alerts: [],
  dismissedIds: [],
  loadAlerts: async () => {
    const response = await fetch('/api/alerts')
    const body = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(body.error ?? `Request failed with status ${response.status}`)
    set({ alerts: body })
  },
  dismissAlert: async (id) => {
    if (get().dismissedIds.includes(id)) return
    const response = await fetch(`/api/alerts/${id}/dismiss`, { method: 'PATCH' })
    if (!response.ok) {
      const body = await response.json().catch(() => ({}))
      throw new Error(body.error ?? `Request failed with status ${response.status}`)
    }
    set((state) => ({ dismissedIds: [...state.dismissedIds, id] }))
  },
  resetDismissed: () => set({ dismissedIds: [] }),
}))

export function visibleAlerts(alerts: Alert[], dismissedIds: string[]): Alert[] {
  return alerts.filter((alert) => !dismissedIds.includes(alert.id))
}
```

- [ ] **Step 4: Rewrite the store test**

Replace the full contents of `lib/store/use-alert-store.test.ts`:
```ts
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useAlertStore, visibleAlerts } from './use-alert-store'
import type { Alert } from '@/lib/mock-data/alerts'

const testAlerts: Alert[] = [
  { id: 'a1', message: 'Alert one', severity: 'high' },
  { id: 'a2', message: 'Alert two', severity: 'medium' },
]

describe('visibleAlerts', () => {
  it('excludes alerts whose id is in dismissedIds', () => {
    expect(visibleAlerts(testAlerts, ['a1'])).toEqual([testAlerts[1]])
  })

  it('returns all alerts when nothing is dismissed', () => {
    expect(visibleAlerts(testAlerts, [])).toEqual(testAlerts)
  })
})

describe('useAlertStore', () => {
  beforeEach(() => {
    useAlertStore.setState({ alerts: [], dismissedIds: [] })
    vi.restoreAllMocks()
  })

  it('loadAlerts populates alerts from the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => testAlerts }) as unknown as typeof fetch

    await useAlertStore.getState().loadAlerts()
    expect(useAlertStore.getState().alerts).toEqual(testAlerts)
  })

  it('dismissAlert adds the id to dismissedIds on success', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true }) as unknown as typeof fetch

    await useAlertStore.getState().dismissAlert('a1')
    expect(useAlertStore.getState().dismissedIds).toEqual(['a1'])
  })

  it('dismissAlert is idempotent and does not re-call the API for an already-dismissed id', async () => {
    useAlertStore.setState({ dismissedIds: ['a1'] })
    const fetchMock = vi.fn()
    global.fetch = fetchMock as unknown as typeof fetch

    await useAlertStore.getState().dismissAlert('a1')
    expect(fetchMock).not.toHaveBeenCalled()
    expect(useAlertStore.getState().dismissedIds).toEqual(['a1'])
  })

  it('dismissAlert throws and leaves dismissedIds unchanged when the API fails', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Server error' }),
    }) as unknown as typeof fetch

    await expect(useAlertStore.getState().dismissAlert('a1')).rejects.toThrow('Server error')
    expect(useAlertStore.getState().dismissedIds).toEqual([])
  })

  it('resetDismissed clears dismissedIds', () => {
    useAlertStore.setState({ dismissedIds: ['a1', 'a2'] })
    useAlertStore.getState().resetDismissed()
    expect(useAlertStore.getState().dismissedIds).toEqual([])
  })
})
```

- [ ] **Step 5: Run the tests and confirm they pass**

Run: `npx vitest run lib/store/use-alert-store.test.ts`
Expected: PASS (8 tests).

- [ ] **Step 6: Give dismiss clicks error handling in `AlertStrip`**

In `components/overview/alert-strip.tsx`, add `import { toast } from 'sonner'`, and change the dismiss button's `onClick` from `() => dismissAlert(alert.id)` to:
```tsx
onClick={() => {
  dismissAlert(alert.id).catch((err) => {
    toast.error(err instanceof Error ? err.message : 'Failed to dismiss alert')
  })
}}
```
No other line in this file changes.

- [ ] **Step 7: Rewire the Overview page to fetch alerts and defaulters live**

In `app/(dashboard)/page.tsx`: remove `import { alerts } from '@/lib/mock-data'`, add `import { useEffect } from 'react'` to the React import, add `const loadDefaulters = useDefaulterStore((state) => state.loadDefaulters)`, `const alerts = useAlertStore((state) => state.alerts)`, and `const loadAlerts = useAlertStore((state) => state.loadAlerts)` alongside the existing selectors, and add:
```ts
useEffect(() => {
  loadDefaulters()
  loadAlerts()
}, [loadDefaulters, loadAlerts])
```
(Task 7 only wired `loadDefaulters` into the Fee Management page; the Overview page needs its own call since it independently consumes `useDefaulterStore`.) Everything else in the file — the JSX, `studentsInScope`/`computeOverviewStats` calls — is unchanged.

- [ ] **Step 8: Manually verify against the live, seeded database**

Run:
```bash
npm run dev
```
Navigate to `http://localhost:3000`, confirm the seeded AI alerts render in the strip and stat cards, dismiss one, confirm both the strip and the "Active Alerts" stat card update together, then refresh the page and confirm the dismissed alert stays gone (proving the dismissal persisted server-side, not just in local state). Stop the dev server once confirmed.

- [ ] **Step 9: Run the full test suite and type-check**

Run:
```bash
npx vitest run
npx tsc --noEmit
```
Expected: all tests PASS, `tsc` exits 0.

- [ ] **Step 10: Commit**

```bash
git add app/api/alerts lib/store/use-alert-store.ts lib/store/use-alert-store.test.ts components/overview/alert-strip.tsx "app/(dashboard)/page.tsx"
git commit -m "Migrate AI Alerts to live, persistently-dismissible API routes"
```

---

### Task 9: WhatsApp Provider & Lifecycle Logic

**Files:**
- Create: `lib/whatsapp/provider.ts`
- Create: `lib/whatsapp/lifecycle.ts`
- Test: `lib/whatsapp/lifecycle.test.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: `interface WhatsAppProvider { send(recipientContact: string, message: string): Promise<{ externalId: string }> }` and `class SimulatedWhatsAppProvider implements WhatsAppProvider` from `@/lib/whatsapp/provider`; `interface SimulatedLifecycle { deliveredAt: Date; readAt: Date | null }` and `simulateLifecycle(sentAt: Date, random?: () => number): SimulatedLifecycle` from `@/lib/whatsapp/lifecycle` — both consumed by Task 10's send/bulk routes.

- [ ] **Step 1: Write the failing tests for the lifecycle simulator**

Create `lib/whatsapp/lifecycle.test.ts`:
```ts
import { describe, it, expect } from 'vitest'
import { simulateLifecycle } from './lifecycle'

describe('simulateLifecycle', () => {
  const sentAt = new Date('2026-07-25T10:00:00.000Z')

  it('sets deliveredAt 2 seconds after sentAt', () => {
    const result = simulateLifecycle(sentAt, () => 0.5)
    expect(result.deliveredAt.getTime()).toBe(sentAt.getTime() + 2000)
  })

  it('sets readAt 5 seconds after deliveredAt when the random draw is below 0.7', () => {
    const result = simulateLifecycle(sentAt, () => 0.1)
    expect(result.readAt).not.toBeNull()
    expect(result.readAt!.getTime()).toBe(sentAt.getTime() + 2000 + 5000)
  })

  it('leaves readAt null when the random draw is 0.7 or above', () => {
    const result = simulateLifecycle(sentAt, () => 0.9)
    expect(result.readAt).toBeNull()
  })

  it('is deterministic for a fixed random function', () => {
    const a = simulateLifecycle(sentAt, () => 0.3)
    const b = simulateLifecycle(sentAt, () => 0.3)
    expect(a).toEqual(b)
  })
})
```

- [ ] **Step 2: Run the tests and confirm they fail**

Run: `npx vitest run lib/whatsapp/lifecycle.test.ts`
Expected: FAIL — `lifecycle.ts` does not exist yet.

- [ ] **Step 3: Implement the lifecycle simulator**

Create `lib/whatsapp/lifecycle.ts`:
```ts
export interface SimulatedLifecycle {
  deliveredAt: Date
  readAt: Date | null
}

export function simulateLifecycle(sentAt: Date, random: () => number = Math.random): SimulatedLifecycle {
  const deliveredAt = new Date(sentAt.getTime() + 2000)
  const wasRead = random() < 0.7
  const readAt = wasRead ? new Date(deliveredAt.getTime() + 5000) : null
  return { deliveredAt, readAt }
}
```

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `npx vitest run lib/whatsapp/lifecycle.test.ts`
Expected: PASS (4 tests).

- [ ] **Step 5: Create the provider interface and simulated implementation**

Create `lib/whatsapp/provider.ts`:
```ts
export interface WhatsAppProvider {
  send(recipientContact: string, message: string): Promise<{ externalId: string }>
}

export class SimulatedWhatsAppProvider implements WhatsAppProvider {
  async send(_recipientContact: string, _message: string): Promise<{ externalId: string }> {
    return { externalId: `sim-${crypto.randomUUID()}` }
  }
}
```
(A real Twilio/Meta implementation later is a new class implementing the same `WhatsAppProvider` interface — swapped in wherever `new SimulatedWhatsAppProvider()` is currently constructed, a one-line change.)

- [ ] **Step 6: Type-check**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 7: Commit**

```bash
git add lib/whatsapp
git commit -m "Add WhatsApp provider interface and simulated lifecycle logic"
```

---

### Task 10: WhatsApp API Routes & AI Insights Sheet Wiring

**Files:**
- Create: `app/api/whatsapp/mapper.ts`
- Create: `app/api/whatsapp/send-and-log.ts`
- Create: `app/api/whatsapp/send/route.ts`
- Create: `app/api/whatsapp/bulk/route.ts`
- Create: `app/api/whatsapp/logs/route.ts`
- Modify: `components/layout/ai-insights-sheet.tsx`

**Interfaces:**
- Consumes: `createServiceClient` (Task 1), `SimulatedWhatsAppProvider`, `simulateLifecycle` (Task 9).
- Produces: `POST /api/whatsapp/send` (`{ studentId, messageType }` → `WhatsAppLogEntry`), `POST /api/whatsapp/bulk` (`{ studentIds: string[], messageType }` → `{ sent: number, logs: WhatsAppLogEntry[] }`), `GET /api/whatsapp/logs` → `WhatsAppLogEntry[]`.

Scope note: this task does **not** add a UI button that calls `/send` or `/bulk` — the design spec explicitly frames a bulk-send trigger (e.g. on the Defaulter Board) as future work, and the user's core ask was the routes + table themselves. Verification here is via `curl`, not a new UI control. Also: the AI Insights Sheet has two tabs — "AI Insights" (Phase 1's `Insight` type: `{text, category, timestamp}`, a *different* concept from the `Alert`/`ai_alerts` migrated in Task 8) stays on its Phase 1 static mock this phase, since it was never one of the four named tables. Only the "WhatsApp Log" tab goes live in this task.

- [ ] **Step 1: Create the row/DTO mapper**

Create `app/api/whatsapp/mapper.ts`:
```ts
import type { WhatsAppLogEntry } from '@/lib/types'

export function toWhatsAppLogEntry(
  row: { id: string; message_type: string; status: string; sent_at: string },
  recipientName: string
): WhatsAppLogEntry {
  return {
    id: row.id,
    recipient: recipientName,
    messageType: row.message_type as WhatsAppLogEntry['messageType'],
    status: row.status as WhatsAppLogEntry['status'],
    timestamp: row.sent_at,
  }
}
```

- [ ] **Step 2: Create the shared send-and-log helper**

Create `app/api/whatsapp/send-and-log.ts`:
```ts
import type { SupabaseClient } from '@supabase/supabase-js'
import { SimulatedWhatsAppProvider } from '@/lib/whatsapp/provider'
import { simulateLifecycle } from '@/lib/whatsapp/lifecycle'
import { toWhatsAppLogEntry } from './mapper'
import type { WhatsAppLogEntry, WhatsAppMessageType } from '@/lib/types'

const provider = new SimulatedWhatsAppProvider()

export async function sendAndLog(
  supabase: SupabaseClient,
  student: { id: string; name: string; guardian_contact: string },
  messageType: WhatsAppMessageType
): Promise<WhatsAppLogEntry> {
  const sentAt = new Date()
  await provider.send(student.guardian_contact, `FeeFlow notification for ${student.name}`)
  const { deliveredAt, readAt } = simulateLifecycle(sentAt)

  const { data, error } = await supabase
    .from('whatsapp_logs')
    .insert({
      recipient_student_id: student.id,
      message_type: messageType,
      status: readAt ? 'read' : 'delivered',
      sent_at: sentAt.toISOString(),
      delivered_at: deliveredAt.toISOString(),
      read_at: readAt ? readAt.toISOString() : null,
    })
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  return toWhatsAppLogEntry(data, student.name)
}
```

- [ ] **Step 3: Create the send route**

Create `app/api/whatsapp/send/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'
import { sendAndLog } from '../send-and-log'

export async function POST(request: Request) {
  const body = await request.json()

  if (!body.studentId || !body.messageType) {
    return Response.json({ error: 'studentId and messageType are required.' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data: student, error: studentError } = await supabase
    .from('students')
    .select('id, name, guardian_contact')
    .eq('id', body.studentId)
    .single()

  if (studentError || !student) {
    return Response.json({ error: 'Student not found.' }, { status: 404 })
  }

  try {
    const log = await sendAndLog(supabase, student, body.messageType)
    return Response.json(log, { status: 201 })
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Send failed.' }, { status: 500 })
  }
}
```

- [ ] **Step 4: Create the bulk route**

Create `app/api/whatsapp/bulk/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'
import { sendAndLog } from '../send-and-log'

export async function POST(request: Request) {
  const body = await request.json()

  if (!Array.isArray(body.studentIds) || body.studentIds.length === 0 || !body.messageType) {
    return Response.json({ error: 'studentIds (non-empty array) and messageType are required.' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data: students, error: studentsError } = await supabase
    .from('students')
    .select('id, name, guardian_contact')
    .in('id', body.studentIds)

  if (studentsError) return Response.json({ error: studentsError.message }, { status: 500 })

  try {
    const logs = []
    for (const student of students) {
      logs.push(await sendAndLog(supabase, student, body.messageType))
    }
    return Response.json({ sent: logs.length, logs }, { status: 201 })
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Bulk send failed.' }, { status: 500 })
  }
}
```

- [ ] **Step 5: Create the logs route**

Create `app/api/whatsapp/logs/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'
import { toWhatsAppLogEntry } from '../mapper'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('whatsapp_logs')
    .select('id, message_type, status, sent_at, students(name)')
    .order('sent_at', { ascending: false })

  if (error) return Response.json({ error: error.message }, { status: 500 })

  return Response.json(
    data.map((row: any) => toWhatsAppLogEntry(row, row.students?.name ?? 'Unknown'))
  )
}
```

- [ ] **Step 6: Wire the WhatsApp Log tab to live data**

Replace the full contents of `components/layout/ai-insights-sheet.tsx`:
```tsx
'use client'

import { useEffect, useState } from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/shared/empty-state'
import { aiInsights } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'
import { useUIStore } from '@/lib/store/use-ui-store'
import { cn } from '@/lib/utils'
import type { WhatsAppLogEntry } from '@/lib/types'

const STATUS_TONE: Record<string, string> = {
  sent: 'border-slate-400/30 bg-slate-400/10 text-slate-300',
  delivered: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  read: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
}

export function AIInsightsSheet() {
  const open = useUIStore((state) => state.aiPanelOpen)
  const setOpen = useUIStore((state) => state.setAiPanelOpen)
  const [whatsappLog, setWhatsappLog] = useState<WhatsAppLogEntry[]>([])

  useEffect(() => {
    if (!open) return
    fetch('/api/whatsapp/logs')
      .then((response) => (response.ok ? response.json() : []))
      .then(setWhatsappLog)
      .catch(() => setWhatsappLog([]))
  }, [open])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-[380px] border-white/10 bg-[#0B0F19] sm:w-[420px]">
        <SheetHeader>
          <SheetTitle className="text-slate-100">AI Insights & Notifications</SheetTitle>
        </SheetHeader>
        <Tabs defaultValue="insights" className="mt-4 flex h-[calc(100%-4rem)] flex-col px-4">
          <TabsList className="grid w-full grid-cols-2 bg-white/5">
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="whatsapp">WhatsApp Log</TabsTrigger>
          </TabsList>
          <TabsContent value="insights" className="mt-3 flex-1 overflow-hidden">
            <ScrollArea className="h-full pr-3">
              <div className="space-y-3">
                {aiInsights.map((insight) => (
                  <div key={insight.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-sm text-slate-200">{insight.text}</p>
                    <p className="mt-1 text-xs text-slate-500">{formatDate(insight.timestamp)}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
          <TabsContent value="whatsapp" className="mt-3 flex-1 overflow-hidden">
            <ScrollArea className="h-full pr-3">
              {whatsappLog.length === 0 ? (
                <EmptyState title="No WhatsApp activity yet" description="Sent reminders will show up here." />
              ) : (
                <div className="space-y-2">
                  {whatsappLog.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
                      <div>
                        <p className="text-sm text-slate-200">{entry.recipient}</p>
                        <p className="text-xs text-slate-500">{entry.messageType.replace('_', ' ')}</p>
                      </div>
                      <Badge variant="outline" className={cn('capitalize', STATUS_TONE[entry.status])}>
                        {entry.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  )
}
```

- [ ] **Step 7: Manually verify against the live, seeded database**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 6
STUDENT_ID=$(curl -s http://localhost:3000/api/students | node -e "process.stdin.on('data', d => console.log(JSON.parse(d)[0].id))")
curl -s -X POST http://localhost:3000/api/whatsapp/send \
  -H "Content-Type: application/json" \
  -d "{\"studentId\":\"$STUDENT_ID\",\"messageType\":\"fee_reminder\"}"
echo
curl -s http://localhost:3000/api/whatsapp/logs | head -c 400
kill $DEV_PID
```
Expected: the `send` call returns a `WhatsAppLogEntry` JSON object with `status` of `"delivered"` or `"read"`; `logs` includes that same entry. Then in the browser, open the AI Insights sheet (bell icon) and confirm the WhatsApp Log tab shows it.

- [ ] **Step 8: Run the full test suite and type-check**

Run:
```bash
npx vitest run
npx tsc --noEmit
```
Expected: all tests PASS, `tsc` exits 0.

- [ ] **Step 9: Commit**

```bash
git add app/api/whatsapp components/layout/ai-insights-sheet.tsx
git commit -m "Add WhatsApp send/bulk/logs API routes and wire the Insights sheet to live logs"
```

---

### Task 11: Supabase Auth & Route Protection

**Files:**
- Create: `middleware.ts` (repo root)
- Create: `app/login/page.tsx`
- Create: `app/api/auth/login/route.ts`
- Create: `app/api/auth/logout/route.ts`
- Create: `scripts/seed-admin.ts`
- Modify: `package.json` (add `"seed-admin": "tsx scripts/seed-admin.ts"`)

**Interfaces:**
- Consumes: `createServerClient` (Task 1).
- Produces: `middleware.ts` gating every route except `/login` and `/api/auth/*`; `POST /api/auth/login` (`{ email, password }`), `POST /api/auth/logout`; `app/login/page.tsx` at a URL outside the `(dashboard)` group.

- [ ] **Step 1: Create the middleware**

Create `middleware.ts` at the repo root (same level as `package.json`):
```ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll().map((c) => ({ name: c.name, value: c.value }))
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options)
          })
          Object.entries(headers).forEach(([key, value]) => {
            response.headers.set(key, value)
          })
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl
  const isAuthRoute = pathname === '/login'
  const isAuthApiRoute = pathname.startsWith('/api/auth')
  const isApiRoute = pathname.startsWith('/api')

  if (!user && isApiRoute && !isAuthApiRoute) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!user && !isApiRoute && !isAuthRoute) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (user && isAuthRoute) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
```
(The extra extension exclusions matter here specifically: `public/*.svg` assets are served at the site root, e.g. `/next.svg`, not under `/_next/`, so without them an unauthenticated request for a plain image would get redirected to `/login` instead of served.)

- [ ] **Step 2: Create the login page**

Create `app/login/page.tsx`:
```tsx
'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { GlassCard } from '@/components/shared/glass-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error ?? 'Login failed.')
      router.push('/')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <GlassCard className="w-full max-w-sm">
        <div className="mb-6 flex items-center gap-2">
          <div className="h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400" />
          <span className="text-lg font-semibold tracking-tight text-slate-100">FeeFlow</span>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </GlassCard>
    </div>
  )
}
```

- [ ] **Step 3: Create the login and logout routes**

Create `app/api/auth/login/route.ts`:
```ts
import { createServerClient } from '@/lib/supabase/server-client'

export async function POST(request: Request) {
  const body = await request.json()

  if (!body.email || !body.password) {
    return Response.json({ error: 'Email and password are required.' }, { status: 400 })
  }

  const supabase = await createServerClient()
  const { error } = await supabase.auth.signInWithPassword({ email: body.email, password: body.password })

  if (error) return Response.json({ error: error.message }, { status: 401 })
  return new Response(null, { status: 204 })
}
```

Create `app/api/auth/logout/route.ts`:
```ts
import { createServerClient } from '@/lib/supabase/server-client'

export async function POST() {
  const supabase = await createServerClient()
  await supabase.auth.signOut()
  return new Response(null, { status: 204 })
}
```

- [ ] **Step 4: Create the admin seed script**

Add `"seed-admin": "tsx scripts/seed-admin.ts"` to `package.json`'s `"scripts"`.

Create `scripts/seed-admin.ts`:
```ts
import { createClient } from '@supabase/supabase-js'

const ADMIN_EMAIL = 'admin@feeflow.dev'
const ADMIN_PASSWORD = 'FeeFlow-Admin-2026!'

async function main() {
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

  const { data, error } = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    email_confirm: true,
  })

  if (error) throw error

  console.log(`Admin account created: ${data.user.email}`)
  console.log(`Password: ${ADMIN_PASSWORD}`)
  console.log('Change this password after first login. Do not re-run this script once the account exists — it will fail on the duplicate email, which is expected.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
```

- [ ] **Step 5: Run the seed script to create the admin account**

Run:
```bash
npm run seed-admin
```
Expected: prints the created email and password.

- [ ] **Step 6: Manually verify route protection end-to-end**

Run:
```bash
npm run dev
```
In the browser: navigate to `http://localhost:3000/fees` while logged out — confirm it redirects to `/login`. Log in with the seeded admin credentials — confirm it redirects to `/` and the dashboard renders normally. Navigate to `/login` again while logged in — confirm it redirects back to `/`. Also confirm via curl that an unauthenticated request to a data route is rejected:
```bash
curl -s -o /dev/null -w "status=%{http_code}\n" http://localhost:3000/api/fees
```
Expected: `status=401` (no session cookie sent).
Stop the dev server once confirmed.

- [ ] **Step 7: Type-check**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 8: Commit**

```bash
git add middleware.ts app/login app/api/auth scripts/seed-admin.ts package.json
git commit -m "Add Supabase Auth login/logout and route protection middleware"
```

---

### Task 12: Topbar Logout Menu

**Files:**
- Modify: `components/layout/topbar.tsx`

**Interfaces:**
- Consumes: `POST /api/auth/logout` (Task 11); shadcn `DropdownMenu` (installed this task).

- [ ] **Step 1: Install the shadcn dropdown-menu component**

Run:
```bash
npx shadcn@latest add dropdown-menu
```
Expected: creates `components/ui/dropdown-menu.tsx`.

- [ ] **Step 2: Wire a logout action into the Topbar avatar**

Replace the full contents of `components/layout/topbar.tsx`:
```tsx
'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Search, Bell, SlidersHorizontal, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { GlobalFilters } from './global-filters'
import { MobileSidebarTrigger } from './sidebar'
import { navItems } from './nav-items'
import { useUIStore } from '@/lib/store/use-ui-store'

export function Topbar() {
  const pathname = usePathname()
  const router = useRouter()
  const setAiPanelOpen = useUIStore((state) => state.setAiPanelOpen)
  const currentPage = navItems.find((item) => item.href === pathname)?.label ?? 'FeeFlow'

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0B0F19]/60 px-4 py-3 backdrop-blur-xl md:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <MobileSidebarTrigger />
        <h1 className="truncate text-base font-semibold text-slate-100 md:text-lg">{currentPage}</h1>
      </div>

      <div className="hidden items-center gap-2 md:flex">
        <GlobalFilters />
      </div>

      <div className="flex items-center gap-2 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="border-white/10 bg-white/5">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="top" className="border-white/10 bg-[#0B0F19]">
            <SheetHeader>
              <SheetTitle className="text-slate-100">Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <GlobalFilters />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="hidden text-slate-400 hover:text-slate-100 sm:inline-flex">
          <Search className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="relative text-slate-400 hover:text-slate-100"
          onClick={() => setAiPanelOpen(true)}
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-violet-500" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button aria-label="Account menu">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-gradient-to-br from-violet-500 to-cyan-400 text-xs text-white">FF</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="border-white/10 bg-[#0B0F19]">
            <DropdownMenuItem onClick={handleLogout} className="gap-2 text-rose-400 focus:text-rose-300">
              <LogOut className="h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
```

- [ ] **Step 3: Manually verify**

Run:
```bash
npm run dev
```
Log in, click the avatar in the topbar, confirm a dropdown appears with "Log out", click it, confirm you're redirected to `/login` and can no longer reach `/fees` without logging in again. Stop the dev server once confirmed.

- [ ] **Step 4: Type-check**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 5: Commit**

```bash
git add components/layout/topbar.tsx components/ui/dropdown-menu.tsx
git commit -m "Add logout action to the Topbar avatar menu"
```

---

### Task 13: Final Verification Pass

**Files:** none (verification only; fixes applied inline wherever a check fails).

**Interfaces:**
- Consumes: the entire app built in Tasks 1–12.
- Produces: nothing new — confirms the whole Phase 2 backend integration is correct and demo-ready.

- [ ] **Step 1: Run the full automated test suite**

Run: `npx vitest run`
Expected: PASS — every test file green (urgency, seed-data, format, all store tests including the new fetch-mocked ones, overview-stats, derive-defaulter, whatsapp lifecycle).

- [ ] **Step 2: Type-check the whole project**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 4: Production build**

Run: `npm run build`
Expected: build succeeds. Note: routes that call Supabase (all of `app/api/*`) and the now-client-rendered `(dashboard)` shell should still build fine since Route Handlers execute at request time, not build time, and no page in this app uses `generateStaticParams`/static export against live data.

- [ ] **Step 5: Verify RLS is actually enforced, not just declared**

Run:
```bash
curl -s -H "apikey: $NEXT_PUBLIC_SUPABASE_ANON_KEY" -H "Authorization: Bearer $NEXT_PUBLIC_SUPABASE_ANON_KEY" \
  "$NEXT_PUBLIC_SUPABASE_URL/rest/v1/students?select=*" | head -c 300
```
(Read the actual values from `.env.local` first.) Expected: an empty array `[]` or a permission-denied response — NOT the seeded student data. This confirms RLS-enabled-with-no-policies is genuinely blocking anon-key access, matching the "deny by default" constraint, and that the app's real data access only ever happens through the service-role key inside Route Handlers.

- [ ] **Step 6: End-to-end manual walkthrough**

Run:
```bash
npm run dev
```
Walk through: log in → Overview shows live stats/alerts → dismiss an alert, refresh, confirm it stays dismissed → `/fees` → create/edit/delete a fee category, confirm each persists across a refresh → Defaulter Board shows live data → Reconciliation tab shows live transactions → open the AI Insights sheet, confirm the WhatsApp Log tab loads (empty or populated depending on whether Task 10's manual send is still in the table) → log out → confirm every dashboard route redirects to `/login`. Stop the dev server once confirmed.

- [ ] **Step 7: Final commit**

```bash
git add -A
git commit -m "Complete Phase 2: verified Supabase-backed build, tests, auth, and WhatsApp integration"
```
