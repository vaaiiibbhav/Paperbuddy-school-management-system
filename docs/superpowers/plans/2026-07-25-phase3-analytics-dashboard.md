# Phase 3, Subsystem 1: Dashboard Analytics Engine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a live `/api/analytics/dashboard` endpoint, a Zustand store, and Recharts-based dashboard components (`MetricCard`, `CollectionTrendChart`, `FeeDistributionChart`) that report real Supabase-backed fee collection metrics for the selected school/class.

**Architecture:** A pure selector (`lib/selectors/dashboard-analytics.ts`) does all date-window/aggregation math over plain row arrays and is unit tested directly. The Route Handler is a thin adapter: resolve `schoolId`/`classId` to student IDs, fetch `fee_assignments` (joined to `fee_categories(type)`) and `transactions` for those students, map to camelCase, call the selector. The store follows the existing `idle/loading/error/ready` pattern from `useReferenceDataStore`.

**Tech Stack:** Next.js 16 Route Handlers, `@supabase/supabase-js` service client, Zustand, Recharts (already a dependency), Vitest.

## Global Constraints

- Every Supabase access happens server-side only, inside `app/api/*`, via `createServiceClient()` — same as every other Phase 2 route.
- Payment modes are `upi | cash | cheque` and fee category types are `tuition | transport | late | custom` — the actual DB enums, not the broader set mentioned in the original request (see the design spec's "Deviations" section).
- Academic year = April 1 – March 31.
- `schoolId` is a required query param on `/api/analytics/dashboard`; missing it returns `400`.
- Route error handling uses the existing `toRouteError`/`toRouteErrorFromUnknown` from `lib/api/route-error.ts`; store fetches use `fetchJson` from `lib/api/fetch-json.ts` (which already redirects to `/login` on a 401).
- Spec reference: `docs/superpowers/specs/2026-07-25-phase3-analytics-insights-notifications-design.md`

---

### Task 1: Dashboard Analytics Selector

**Files:**
- Create: `lib/selectors/dashboard-analytics.ts`
- Test: `lib/selectors/dashboard-analytics.test.ts`

**Interfaces:**
- Consumes: nothing (foundational; pure functions over plain data).
- Produces: `interface AnalyticsFeeAssignmentRow { id, studentId, feeType: FeeType, amountDue, amountPaid, dueDate }`, `interface AnalyticsTransactionRow { id, studentId, mode: PaymentMode, amount, date, status }`, `interface DashboardAnalytics { collectedMTD, pendingMTD, collectedAcademicYear, pendingAcademicYear, collectionRatePercent, momGrowthPercent: number | null, paymentMethodBreakdown: { mode: PaymentMode; amount: number }[], monthlyTrend: { month: string; collected: number }[], feeCategoryDistribution: { type: FeeType; amount: number }[] }`, `computeDashboardAnalytics(assignments, transactions, today?: Date, trendMonths?: number): DashboardAnalytics` — consumed by Task 2's route and Task 3's store type.

- [ ] **Step 1: Write the failing tests**

Create `lib/selectors/dashboard-analytics.test.ts`:
```ts
import { describe, it, expect } from 'vitest'
import { computeDashboardAnalytics } from './dashboard-analytics'
import type { AnalyticsFeeAssignmentRow, AnalyticsTransactionRow } from './dashboard-analytics'

const today = new Date('2026-07-25')

describe('computeDashboardAnalytics', () => {
  it('sums only successful transactions dated in the current month for collectedMTD', () => {
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-10', status: 'success' },
      { id: 't2', studentId: 's1', mode: 'cash', amount: 500, date: '2026-07-15', status: 'pending' },
      { id: 't3', studentId: 's1', mode: 'cash', amount: 2000, date: '2026-06-15', status: 'success' },
    ]
    const result = computeDashboardAnalytics([], transactions, today)
    expect(result.collectedMTD).toBe(1000)
  })

  it('sums outstanding assignments due in the current month for pendingMTD, excluding fully paid ones', () => {
    const assignments: AnalyticsFeeAssignmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 400, dueDate: '2026-07-05' },
      { id: 'a2', studentId: 's1', feeType: 'tuition', amountDue: 800, amountPaid: 800, dueDate: '2026-07-20' },
      { id: 'a3', studentId: 's1', feeType: 'tuition', amountDue: 500, amountPaid: 0, dueDate: '2026-08-01' },
    ]
    const result = computeDashboardAnalytics(assignments, [], today)
    expect(result.pendingMTD).toBe(600)
  })

  it('computes collectionRatePercent as collected / (collected + pending), and 0 when both are 0', () => {
    const assignments: AnalyticsFeeAssignmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-05' },
    ]
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 3000, date: '2026-07-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics(assignments, transactions, today)
    expect(result.collectionRatePercent).toBeCloseTo(75, 5)
    expect(computeDashboardAnalytics([], [], today).collectionRatePercent).toBe(0)
  })

  it('computes momGrowthPercent against the previous calendar month, and null when the previous month collected 0', () => {
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 1500, date: '2026-07-10', status: 'success' },
      { id: 't2', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-06-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics([], transactions, today)
    expect(result.momGrowthPercent).toBeCloseTo(50, 5)
    expect(computeDashboardAnalytics([], [transactions[0]], today).momGrowthPercent).toBeNull()
  })

  it('scopes collectedAcademicYear/pendingAcademicYear to Apr 1 - Mar 31 and excludes dates outside it', () => {
    const assignments: AnalyticsFeeAssignmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-05-01' },
      { id: 'a2', studentId: 's1', feeType: 'tuition', amountDue: 2000, amountPaid: 0, dueDate: '2026-02-01' },
    ]
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 500, date: '2026-04-10', status: 'success' },
      { id: 't2', studentId: 's1', mode: 'upi', amount: 700, date: '2026-03-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics(assignments, transactions, today)
    expect(result.collectedAcademicYear).toBe(500)
    expect(result.pendingAcademicYear).toBe(1000)
  })

  it('returns paymentMethodBreakdown for all three modes, zero-filling modes with no transactions', () => {
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics([], transactions, today)
    expect(result.paymentMethodBreakdown).toEqual(
      expect.arrayContaining([
        { mode: 'upi', amount: 1000 },
        { mode: 'cash', amount: 0 },
        { mode: 'cheque', amount: 0 },
      ])
    )
  })

  it('returns monthlyTrend for the requested number of trailing months in chronological order', () => {
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-10', status: 'success' },
      { id: 't2', studentId: 's1', mode: 'upi', amount: 400, date: '2026-05-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics([], transactions, today, 3)
    expect(result.monthlyTrend).toEqual([
      { month: '2026-05', collected: 400 },
      { month: '2026-06', collected: 0 },
      { month: '2026-07', collected: 1000 },
    ])
  })

  it('returns feeCategoryDistribution for all four fee types, zero-filling types with no assignments', () => {
    const assignments: AnalyticsFeeAssignmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-05' },
      { id: 'a2', studentId: 's1', feeType: 'transport', amountDue: 300, amountPaid: 300, dueDate: '2026-07-05' },
    ]
    const result = computeDashboardAnalytics(assignments, [], today)
    expect(result.feeCategoryDistribution).toEqual(
      expect.arrayContaining([
        { type: 'tuition', amount: 1000 },
        { type: 'transport', amount: 300 },
        { type: 'late', amount: 0 },
        { type: 'custom', amount: 0 },
      ])
    )
  })
})
```

- [ ] **Step 2: Run the tests and confirm they fail**

Run: `npx vitest run lib/selectors/dashboard-analytics.test.ts`
Expected: FAIL — `dashboard-analytics.ts` does not exist yet.

- [ ] **Step 3: Implement `computeDashboardAnalytics`**

Create `lib/selectors/dashboard-analytics.ts`:
```ts
import type { FeeType, PaymentMode } from '@/lib/types'

export interface AnalyticsFeeAssignmentRow {
  id: string
  studentId: string
  feeType: FeeType
  amountDue: number
  amountPaid: number
  dueDate: string
}

export interface AnalyticsTransactionRow {
  id: string
  studentId: string
  mode: PaymentMode
  amount: number
  date: string
  status: 'success' | 'pending' | 'failed'
}

export interface DashboardAnalytics {
  collectedMTD: number
  pendingMTD: number
  collectedAcademicYear: number
  pendingAcademicYear: number
  collectionRatePercent: number
  momGrowthPercent: number | null
  paymentMethodBreakdown: { mode: PaymentMode; amount: number }[]
  monthlyTrend: { month: string; collected: number }[]
  feeCategoryDistribution: { type: FeeType; amount: number }[]
}

const PAYMENT_MODES: PaymentMode[] = ['upi', 'cash', 'cheque']
const FEE_TYPES: FeeType[] = ['tuition', 'transport', 'late', 'custom']

function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

function isInMonth(dateStr: string, year: number, month: number): boolean {
  const date = new Date(dateStr)
  return date.getFullYear() === year && date.getMonth() === month
}

function academicYearRange(today: Date): { start: Date; end: Date } {
  const startYear = today.getMonth() >= 3 ? today.getFullYear() : today.getFullYear() - 1
  return { start: new Date(startYear, 3, 1), end: new Date(startYear + 1, 2, 31, 23, 59, 59, 999) }
}

function isWithinRange(dateStr: string, start: Date, end: Date): boolean {
  const date = new Date(dateStr)
  return date >= start && date <= end
}

export function computeDashboardAnalytics(
  assignments: AnalyticsFeeAssignmentRow[],
  transactions: AnalyticsTransactionRow[],
  today: Date = new Date(),
  trendMonths: number = 6
): DashboardAnalytics {
  const successfulTransactions = transactions.filter((txn) => txn.status === 'success')
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth()
  const { start: ayStart, end: ayEnd } = academicYearRange(today)

  const collectedMTD = successfulTransactions
    .filter((txn) => isInMonth(txn.date, currentYear, currentMonth))
    .reduce((sum, txn) => sum + txn.amount, 0)

  const pendingMTD = assignments
    .filter((a) => a.amountDue - a.amountPaid > 0 && isInMonth(a.dueDate, currentYear, currentMonth))
    .reduce((sum, a) => sum + (a.amountDue - a.amountPaid), 0)

  const collectedAcademicYear = successfulTransactions
    .filter((txn) => isWithinRange(txn.date, ayStart, ayEnd))
    .reduce((sum, txn) => sum + txn.amount, 0)

  const pendingAcademicYear = assignments
    .filter((a) => a.amountDue - a.amountPaid > 0 && isWithinRange(a.dueDate, ayStart, ayEnd))
    .reduce((sum, a) => sum + (a.amountDue - a.amountPaid), 0)

  const collectionRatePercent =
    collectedMTD + pendingMTD > 0 ? (collectedMTD / (collectedMTD + pendingMTD)) * 100 : 0

  const prevMonthDate = new Date(currentYear, currentMonth - 1, 1)
  const prevMonthCollected = successfulTransactions
    .filter((txn) => isInMonth(txn.date, prevMonthDate.getFullYear(), prevMonthDate.getMonth()))
    .reduce((sum, txn) => sum + txn.amount, 0)
  const momGrowthPercent =
    prevMonthCollected > 0 ? ((collectedMTD - prevMonthCollected) / prevMonthCollected) * 100 : null

  const paymentMethodBreakdown = PAYMENT_MODES.map((mode) => ({
    mode,
    amount: successfulTransactions.filter((txn) => txn.mode === mode).reduce((sum, txn) => sum + txn.amount, 0),
  }))

  const monthlyTrend = Array.from({ length: trendMonths }, (_, i) => {
    const offset = trendMonths - 1 - i
    const monthDate = new Date(currentYear, currentMonth - offset, 1)
    const key = monthKey(monthDate)
    const collected = successfulTransactions
      .filter((txn) => isInMonth(txn.date, monthDate.getFullYear(), monthDate.getMonth()))
      .reduce((sum, txn) => sum + txn.amount, 0)
    return { month: key, collected }
  })

  const feeCategoryDistribution = FEE_TYPES.map((type) => ({
    type,
    amount: assignments.filter((a) => a.feeType === type).reduce((sum, a) => sum + a.amountDue, 0),
  }))

  return {
    collectedMTD,
    pendingMTD,
    collectedAcademicYear,
    pendingAcademicYear,
    collectionRatePercent,
    momGrowthPercent,
    paymentMethodBreakdown,
    monthlyTrend,
    feeCategoryDistribution,
  }
}
```

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `npx vitest run lib/selectors/dashboard-analytics.test.ts`
Expected: PASS (8 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/selectors/dashboard-analytics.ts lib/selectors/dashboard-analytics.test.ts
git commit -m "Add dashboard analytics selector"
```

---

### Task 2: Analytics API Route

**Files:**
- Create: `app/api/analytics/dashboard/route.ts`

**Interfaces:**
- Consumes: `createServiceClient` (`lib/supabase/service-client.ts`), `toRouteError`/`toRouteErrorFromUnknown` (`lib/api/route-error.ts`), `computeDashboardAnalytics` (Task 1).
- Produces: `GET /api/analytics/dashboard?schoolId=&classId=` → `DashboardAnalytics` JSON, or `{ error: string }` with 400/500 — consumed by Task 3's store.

- [ ] **Step 1: Create the route**

Create `app/api/analytics/dashboard/route.ts`:
```ts
import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'
import { computeDashboardAnalytics } from '@/lib/selectors/dashboard-analytics'
import type { AnalyticsFeeAssignmentRow, AnalyticsTransactionRow } from '@/lib/selectors/dashboard-analytics'
import type { FeeType, PaymentMode } from '@/lib/types'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const schoolId = searchParams.get('schoolId')
  const classId = searchParams.get('classId')

  if (!schoolId) {
    return Response.json({ error: 'schoolId is required.' }, { status: 400 })
  }

  const supabase = createServiceClient()

  let studentQuery = supabase.from('students').select('id').eq('school_id', schoolId)
  if (classId) studentQuery = studentQuery.eq('class_id', classId)
  const { data: studentRows, error: studentError } = await studentQuery

  if (studentError) {
    const { body, status } = toRouteError(studentError)
    return Response.json(body, { status })
  }

  const studentIds = studentRows.map((row) => row.id)
  if (studentIds.length === 0) {
    return Response.json(computeDashboardAnalytics([], []))
  }

  const [assignmentsResult, transactionsResult] = await Promise.all([
    supabase
      .from('fee_assignments')
      .select('id, student_id, amount_due, amount_paid, due_date, fee_categories(type)')
      .in('student_id', studentIds),
    supabase.from('transactions').select('id, student_id, mode, amount, date, status').in('student_id', studentIds),
  ])

  if (assignmentsResult.error) {
    const { body, status } = toRouteError(assignmentsResult.error)
    return Response.json(body, { status })
  }
  if (transactionsResult.error) {
    const { body, status } = toRouteError(transactionsResult.error)
    return Response.json(body, { status })
  }

  const assignments: AnalyticsFeeAssignmentRow[] = assignmentsResult.data.map((row) => {
    const feeCategory = Array.isArray(row.fee_categories) ? row.fee_categories[0] : row.fee_categories
    return {
      id: row.id,
      studentId: row.student_id,
      feeType: (feeCategory?.type ?? 'custom') as FeeType,
      amountDue: row.amount_due,
      amountPaid: row.amount_paid,
      dueDate: row.due_date,
    }
  })

  const transactions: AnalyticsTransactionRow[] = transactionsResult.data.map((row) => ({
    id: row.id,
    studentId: row.student_id,
    mode: row.mode as PaymentMode,
    amount: row.amount,
    date: row.date,
    status: row.status as 'success' | 'pending' | 'failed',
  }))

  return Response.json(computeDashboardAnalytics(assignments, transactions))
}
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add app/api/analytics
git commit -m "Add analytics dashboard API route"
```

---

### Task 3: Analytics Zustand Store

**Files:**
- Create: `lib/store/use-analytics-store.ts`

**Interfaces:**
- Consumes: `fetchJson` (`lib/api/fetch-json.ts`), `DashboardAnalytics` (Task 1).
- Produces: `useAnalyticsStore` (`analytics: DashboardAnalytics | null`, `status: 'idle'|'loading'|'error'|'ready'`, `error: string | null`, `loadAnalytics(schoolId: string, classId: string | null): Promise<void>`) — consumed by Task 6's page.

- [ ] **Step 1: Create the store**

Create `lib/store/use-analytics-store.ts`:
```ts
import { create } from 'zustand'
import { fetchJson } from '@/lib/api/fetch-json'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'

interface AnalyticsState {
  analytics: DashboardAnalytics | null
  status: 'idle' | 'loading' | 'error' | 'ready'
  error: string | null
  loadAnalytics: (schoolId: string, classId: string | null) => Promise<void>
}

export const useAnalyticsStore = create<AnalyticsState>((set) => ({
  analytics: null,
  status: 'idle',
  error: null,
  loadAnalytics: async (schoolId, classId) => {
    set({ status: 'loading', error: null })
    try {
      const params = new URLSearchParams({ schoolId })
      if (classId) params.set('classId', classId)
      const analytics = await fetchJson<DashboardAnalytics>(`/api/analytics/dashboard?${params.toString()}`)
      set({ analytics, status: 'ready' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : 'Failed to load analytics' })
    }
  },
}))
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 3: Commit**

```bash
git add lib/store/use-analytics-store.ts
git commit -m "Add analytics Zustand store"
```

---

### Task 4: MetricCard Component

**Files:**
- Create: `components/analytics/metric-card.tsx`

**Interfaces:**
- Consumes: `GlassCard` (`components/shared/glass-card.tsx`), `cn` (`lib/utils`), `animate` (`motion/react`).
- Produces: `MetricCard({ label, value, icon, glow?, format?, trend?, isLoading? })` — consumed by Task 6's page.

- [ ] **Step 1: Create the component**

Create `components/analytics/metric-card.tsx`:
```tsx
'use client'

import { useEffect, useState } from 'react'
import { animate } from 'motion/react'
import type { LucideIcon } from 'lucide-react'
import { GlassCard } from '@/components/shared/glass-card'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  label: string
  value: number
  icon: LucideIcon
  glow?: 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose'
  format?: (value: number) => string
  trend?: { value: number; direction: 'up' | 'down' } | null
  isLoading?: boolean
}

export function MetricCard({ label, value, icon: Icon, glow = 'violet', format, trend, isLoading = false }: MetricCardProps) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (isLoading) return
    const controls = animate(0, value, { duration: 1, onUpdate: (latest) => setDisplay(latest) })
    return () => controls.stop()
  }, [value, isLoading])

  if (isLoading) {
    return (
      <GlassCard glow={glow}>
        <div className="flex items-start justify-between">
          <div className="w-full space-y-3">
            <div className="h-3 w-24 animate-pulse rounded bg-white/10" />
            <div className="h-7 w-32 animate-pulse rounded bg-white/10" />
            <div className="h-3 w-20 animate-pulse rounded bg-white/10" />
          </div>
          <div className="rounded-xl bg-white/5 p-2.5">
            <Icon className="h-5 w-5 text-slate-600" />
          </div>
        </div>
      </GlassCard>
    )
  }

  return (
    <GlassCard glow={glow}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-100">
            {format ? format(display) : Math.round(display).toLocaleString('en-IN')}
          </p>
          {trend && (
            <p className={cn('mt-1 text-xs font-medium', trend.direction === 'up' ? 'text-emerald-400' : 'text-rose-400')}>
              {trend.direction === 'up' ? '▲' : '▼'} {Math.abs(trend.value).toFixed(1)}% from last month
            </p>
          )}
        </div>
        <div className="rounded-xl bg-white/5 p-2.5">
          <Icon className="h-5 w-5 text-slate-300" />
        </div>
      </div>
    </GlassCard>
  )
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both clean.

- [ ] **Step 3: Commit**

```bash
git add components/analytics/metric-card.tsx
git commit -m "Add MetricCard component with loading skeleton and trend badge"
```

---

### Task 5: CollectionTrendChart & FeeDistributionChart Components

**Files:**
- Create: `components/analytics/collection-trend-chart.tsx`
- Create: `components/analytics/fee-distribution-chart.tsx`

**Interfaces:**
- Consumes: `DashboardAnalytics['monthlyTrend']` / `['feeCategoryDistribution']` (Task 1), `GlassCard`, `formatCurrency` (`lib/format.ts`), Recharts primitives.
- Produces: `CollectionTrendChart({ monthlyTrend })`, `FeeDistributionChart({ feeCategoryDistribution })` — consumed by Task 6's page.

- [ ] **Step 1: Create the trend chart**

Create `components/analytics/collection-trend-chart.tsx`:
```tsx
'use client'

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import { formatCurrency } from '@/lib/format'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'

interface CollectionTrendChartProps {
  monthlyTrend: DashboardAnalytics['monthlyTrend']
}

function formatMonthLabel(month: string): string {
  const [year, m] = month.split('-')
  return new Date(Number(year), Number(m) - 1, 1).toLocaleDateString('en-IN', { month: 'short' })
}

export function CollectionTrendChart({ monthlyTrend }: CollectionTrendChartProps) {
  const data = monthlyTrend.map((point) => ({ ...point, label: formatMonthLabel(point.month) }))

  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-slate-200">Monthly Collection Trend</h3>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="collectionFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="rgba(148,163,184,0.6)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="rgba(148,163,184,0.6)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : `${v}`)}
            />
            <Tooltip
              contentStyle={{ background: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              formatter={(value: number | string) => (typeof value === 'number' ? [formatCurrency(value), 'Collected'] : ['', ''])}
            />
            <Area type="monotone" dataKey="collected" stroke="#8b5cf6" fill="url(#collectionFill)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
```

- [ ] **Step 2: Create the distribution chart**

Create `components/analytics/fee-distribution-chart.tsx`:
```tsx
'use client'

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import { formatCurrency } from '@/lib/format'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'
import type { FeeType } from '@/lib/types'

const TYPE_COLORS: Record<FeeType, string> = {
  tuition: '#8b5cf6',
  transport: '#22d3ee',
  late: '#fbbf24',
  custom: '#f43f5e',
}

const TYPE_LABEL: Record<FeeType, string> = {
  tuition: 'Tuition',
  transport: 'Transport',
  late: 'Late Fee',
  custom: 'Custom',
}

interface FeeDistributionChartProps {
  feeCategoryDistribution: DashboardAnalytics['feeCategoryDistribution']
}

export function FeeDistributionChart({ feeCategoryDistribution }: FeeDistributionChartProps) {
  const data = feeCategoryDistribution.map((item) => ({ ...item, name: TYPE_LABEL[item.type] }))
  const grandTotal = data.reduce((sum, item) => sum + item.amount, 0)

  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-slate-200">Fee Category Distribution</h3>
      <div className="relative h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="amount" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4}>
              {data.map((entry) => (
                <Cell key={entry.type} fill={TYPE_COLORS[entry.type]} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              formatter={(value: number | string) => (typeof value === 'number' ? formatCurrency(value) : '')}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xs text-slate-400">Total</p>
          <p className="text-lg font-semibold text-slate-100">{formatCurrency(grandTotal)}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
        {data.map((item) => (
          <div key={item.type}>
            <div className="mx-auto mb-1 h-2 w-2 rounded-full" style={{ backgroundColor: TYPE_COLORS[item.type] }} />
            <p className="text-xs text-slate-400">{item.name}</p>
            <p className="text-sm font-medium text-slate-200">{formatCurrency(item.amount)}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
```

- [ ] **Step 3: Type-check and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both clean.

- [ ] **Step 4: Commit**

```bash
git add components/analytics/collection-trend-chart.tsx components/analytics/fee-distribution-chart.tsx
git commit -m "Add CollectionTrendChart and FeeDistributionChart components"
```

---

### Task 6: Analytics Page & Nav Entry

**Files:**
- Create: `app/(dashboard)/analytics/page.tsx`
- Modify: `components/layout/nav-items.ts`

**Interfaces:**
- Consumes: `useFilterStore` (`lib/store/use-filter-store.ts`), `useAnalyticsStore` (Task 3), `MetricCard` (Task 4), `CollectionTrendChart`/`FeeDistributionChart` (Task 5), `PageHeader` (`components/shared/page-header.tsx`), `formatCurrency` (`lib/format.ts`).
- Produces: the `/analytics` route, reachable from the sidebar.

- [ ] **Step 1: Add the sidebar nav entry**

In `components/layout/nav-items.ts`, add `BarChart3` to the `lucide-react` import and insert a new entry after Overview:
```ts
import type { LucideIcon } from 'lucide-react'
import { LayoutDashboard, Wallet, CalendarCheck, GraduationCap, BarChart3 } from 'lucide-react'

export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { href: '/', label: 'Overview', icon: LayoutDashboard },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/fees', label: 'Fee Management', icon: Wallet },
  { href: '/attendance', label: 'Attendance', icon: CalendarCheck },
  { href: '/academics', label: 'Academic Performance', icon: GraduationCap },
]
```

- [ ] **Step 2: Create the page**

Create `app/(dashboard)/analytics/page.tsx`:
```tsx
'use client'

import { useEffect } from 'react'
import { toast } from 'sonner'
import { Wallet, AlertCircle, Percent, TrendingUp } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { MetricCard } from '@/components/analytics/metric-card'
import { CollectionTrendChart } from '@/components/analytics/collection-trend-chart'
import { FeeDistributionChart } from '@/components/analytics/fee-distribution-chart'
import { useFilterStore } from '@/lib/store/use-filter-store'
import { useAnalyticsStore } from '@/lib/store/use-analytics-store'
import { formatCurrency } from '@/lib/format'

export default function AnalyticsPage() {
  const schoolId = useFilterStore((state) => state.schoolId)
  const classId = useFilterStore((state) => state.classId)
  const analytics = useAnalyticsStore((state) => state.analytics)
  const status = useAnalyticsStore((state) => state.status)
  const error = useAnalyticsStore((state) => state.error)
  const loadAnalytics = useAnalyticsStore((state) => state.loadAnalytics)

  useEffect(() => {
    if (!schoolId) return
    loadAnalytics(schoolId, classId).catch(() => {})
  }, [schoolId, classId, loadAnalytics])

  useEffect(() => {
    if (status === 'error' && error) toast.error(error)
  }, [status, error])

  const isLoading = status === 'idle' || status === 'loading'

  return (
    <div>
      <PageHeader title="Analytics" description="Real-time fee collection performance for the selected school." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Collected (This Month)"
          value={analytics?.collectedMTD ?? 0}
          icon={Wallet}
          glow="emerald"
          format={formatCurrency}
          trend={
            analytics?.momGrowthPercent != null
              ? { value: analytics.momGrowthPercent, direction: analytics.momGrowthPercent >= 0 ? 'up' : 'down' }
              : null
          }
          isLoading={isLoading}
        />
        <MetricCard
          label="Pending Dues (This Month)"
          value={analytics?.pendingMTD ?? 0}
          icon={AlertCircle}
          glow="amber"
          format={formatCurrency}
          isLoading={isLoading}
        />
        <MetricCard
          label="Collection Rate"
          value={analytics?.collectionRatePercent ?? 0}
          icon={Percent}
          glow="cyan"
          format={(v) => `${v.toFixed(1)}%`}
          isLoading={isLoading}
        />
        <MetricCard
          label="Collected (Academic Year)"
          value={analytics?.collectedAcademicYear ?? 0}
          icon={TrendingUp}
          glow="violet"
          format={formatCurrency}
          isLoading={isLoading}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <CollectionTrendChart monthlyTrend={analytics?.monthlyTrend ?? []} />
        </div>
        <FeeDistributionChart feeCategoryDistribution={analytics?.feeCategoryDistribution ?? []} />
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Manually verify against the live, seeded database**

Run:
```bash
npm run dev
```
Navigate to `http://localhost:3000`, log in, go to `/analytics`. Confirm: metric cards show a loading skeleton then real numbers; the trend chart renders a line with the current month nonzero; the donut chart renders four fee-category segments; switching the school in the global filter updates all four.

- [ ] **Step 4: Run the full test suite, type-check, lint, and build**

Run:
```bash
npx vitest run
npx tsc --noEmit
npm run lint
npm run build
```
Expected: all PASS/clean.

- [ ] **Step 5: Commit**

```bash
git add "app/(dashboard)/analytics" components/layout/nav-items.ts
git commit -m "Add Analytics page and sidebar nav entry"
```
