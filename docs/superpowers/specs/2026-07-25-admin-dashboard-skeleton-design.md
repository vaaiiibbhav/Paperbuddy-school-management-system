# FeeFlow — Phase 1: Admin Dashboard Skeleton & Mock Data Layer

Status: Approved
Date: 2026-07-25

## Goal

Build a fully navigable, ultra-polished admin dashboard frontend for FeeFlow (digital school fee management) with a dark glassmorphic aesthetic. This pass delivers the master layout shell (sidebar + topbar + global filters + persistent AI Insights widget), the Overview dashboard, the Fee Management & Dynamic Engine dashboard (Fee CRUD, Defaulter Board, Reconciliation), and placeholder routes for Attendance and Academic Performance. No real backend — all data comes from a typed mock data layer.

Out of scope for this pass: real backend/API routes, auth, Attendance/Academic dashboard implementations (placeholders only), report card PDF generation, actual WhatsApp integration (UI/log only).

## Tech Stack

- Next.js 15 (App Router), TypeScript
- Tailwind CSS + shadcn/ui (New York style, Zinc base, dark mode default)
- Framer Motion for motion/transitions
- Zustand for global state (filters, sidebar/UI state, fee engine CRUD, defaulters)
- Recharts for data visualization, custom-themed to the glass palette
- lucide-react for icons
- Package manager: npm

## Visual Design System

- Direction: **Dark glassmorphic**
- Background: near-black navy (`#0B0F19`) with subtle ambient gradient glows (violet/cyan blur blobs, low opacity, fixed position)
- Cards: `bg-white/5`, `backdrop-blur-xl`, `border border-white/10`, soft shadow, hover lift + border-glow micro-interaction
- Accent palette: violet-500, cyan-400, emerald-400 (positive/success), amber-400 (warning/medium urgency), rose-500 (danger/high urgency)
- Text: slate-100 (primary), slate-400 (muted/secondary)
- Motion: Framer Motion for sidebar collapse (width/opacity), staggered card entrance on route change, count-up numeric transitions on stat cards, modal/sheet slide+fade
- Charts: Recharts, transparent backgrounds, gradient area/bar fills matching accent palette, custom tooltip styled as a mini glass card

## Folder Structure

```
app/
  layout.tsx                    — root layout, fonts, providers
  (dashboard)/
    layout.tsx                  — sidebar + topbar shell wrapping all views
    page.tsx                    — Overview Dashboard
    fees/page.tsx                — Fee Management & Defaulter Dashboard
    attendance/page.tsx          — Attendance Dashboard (placeholder)
    academics/page.tsx           — Academic Performance Dashboard (placeholder)
components/
  layout/                       — Sidebar, Topbar, GlobalFilters, AIInsightsPanel
  fees/                         — FeeCrudModal, FeeCategoryCard, DefaulterBoard,
                                   DefaulterCard, ReconciliationChart, TransactionLog,
                                   ReceiptPreviewModal
  overview/                     — StatCard, AlertStrip, QuickNavCard
  shared/                       — GlassCard, PageHeader, EmptyState, StatusBadge,
                                   PlaceholderView
lib/
  store/                        — useFilterStore, useFeeStore, useDefaulterStore,
                                   useUIStore (Zustand)
  mock-data/                    — schools.ts, classes.ts, students.ts,
                                   feeCategories.ts, defaulters.ts, transactions.ts,
                                   aiInsights.ts, whatsappLog.ts
  types/                        — Student, School, SchoolClass, FeeCategory,
                                   FeeAssignment, Defaulter, Transaction, Insight,
                                   WhatsAppLogEntry
  utils.ts                      — cn(), currency/date formatters
```

## Layout Shell

**Sidebar** (`useUIStore.sidebarCollapsed`, Zustand, in-memory for this pass):
- Expanded (260px): FeeFlow logo/wordmark, nav items (icon + label + active-state glow indicator) for Overview, Fee Management, Attendance, Academic Performance; persistent **AI Insights & Notification Center** docked at the bottom — mini-feed of latest 3 AI insights + WhatsApp status ticks, with an expand affordance opening a full `Sheet` for the complete log.
- Collapsed (72px): icon-only with tooltips; AI widget collapses to a pulsing notification-count badge.
- Framer Motion animates width/opacity on toggle.
- Below `lg` breakpoint, sidebar becomes an off-canvas `Sheet` triggered from the topbar.

**Topbar**:
- Left: mobile sidebar trigger + current page title/breadcrumb.
- Center/right: Global Filters — School (Select), Class (Select, filtered by selected School), Date Range (Popover range calendar) — backed by `useFilterStore` and consumed by all dashboard views to slice mock data. Collapses into a filter-icon-triggered sheet on mobile.
- Far right: search stub (non-functional), notification bell (badge count sourced from AI/notification store), user avatar menu (stub).

## Data Model (TypeScript interfaces in `lib/types/`)

- `School { id, name }`
- `SchoolClass { id, schoolId, name, section }`
- `Student { id, name, classId, schoolId, guardianContact }`
- `FeeCategory { id, name, type: 'tuition'|'transport'|'late'|'custom', amount, appliesTo: 'all'|'class'|'student', targetIds: string[], discountPercent?, penaltyRules?, dueDate }`
- `FeeAssignment { id, studentId, feeCategoryId, status: 'paid'|'pending'|'overdue', amountDue, amountPaid }`
- `Defaulter { id, studentId, amountDue, daysOverdue, urgency: 'high'|'medium'|'low' }` — urgency derived from `daysOverdue` (>90 high, >30 medium, >5 low)
- `Transaction { id, studentId, mode: 'upi'|'cash'|'cheque', amount, date, status, receiptId }`
- `Insight { id, text, category, timestamp }`
- `WhatsAppLogEntry { id, recipient, messageType: 'fee_reminder'|'attendance_alert', status: 'sent'|'delivered'|'read', timestamp }`

Mock data volume: ~3 schools, ~15 classes, ~150 students, ~40 defaulters spread across urgency tiers, ~60 transactions (mixed UPI/Cash/Cheque), ~10 AI insights, ~30 WhatsApp log entries. Static seed arrays generated once at module load (deterministic, not random-per-render, to avoid hydration mismatches).

## Screens (this pass)

**Overview Dashboard**
- Stat cards: Total Revenue MTD, Total Pending Fees, Overall Attendance %, Active Alerts Count — Framer Motion count-up on mount, glow accent per metric.
- Alert strip: high-priority alerts (e.g. "42 students below 75% attendance"), dismissible, marquee/carousel if multiple.
- Quick-nav cards linking to Fee Management, Attendance, Academic Performance, AI Insights sheet.

**Fee Management & Dynamic Engine Dashboard**
- Fee CRUD: grid of `FeeCategoryCard`s (tuition/transport/late/custom) + "Add Fee" button opening `FeeCrudModal` (create/edit/delete; assign to all/class/specific students; discount % and penalty rule fields) — fully wired to `useFeeStore`, mutating in-memory state.
- Defaulter Tracking Board: 3-column layout segmented High 🔴 (>90 days) / Medium 🟠 (>30 days) / Low 🟢 (>5 days), each column scrollable list of `DefaulterCard`s (student name, class, amount due, days overdue), click opens detail view.
- Omnichannel Reconciliation: donut/pie chart of UPI vs Cash vs Cheque split, transaction log table (filterable by mode), receipt preview modal (static generated-looking receipt layout, download button stubbed).

**Attendance / Academic Performance**
- Route + page shell exists and is reachable from the sidebar; renders a glass-styled `PlaceholderView` ("Attendance dashboard — coming in the next build pass") matching the aesthetic, not a broken/blank route.

## State Management

- `useFilterStore`: selected school/class/date range, setters, `resetFilters()`.
- `useFeeStore`: fee categories array, `addFee`, `updateFee`, `deleteFee`.
- `useDefaulterStore`: defaulters array (derived from mock data + fee assignments), selectors by urgency tier.
- `useUIStore`: sidebar collapsed state, active AI panel sheet open/closed.
- All stores initialized from `lib/mock-data/` seeds; component reads are filter-aware (memoized selectors slice by current School/Class/Date Range).

## Error Handling / Edge States

- Empty states (e.g. no defaulters in a tier, no transactions for selected filter) render a `shared/EmptyState` glass card, not a blank column.
- Fee CRUD modal validates required fields (name, amount) inline before allowing submit; no silent failures.

## Testing

- No automated test suite this pass (frontend-only mock-data build, hackathon time constraints) — verification is manual: run dev server, click through all 5 nav destinations, exercise Fee CRUD (create/edit/delete a fee), confirm Defaulter Board renders all 3 tiers, confirm Global Filters update Overview stat cards, confirm responsive behavior at mobile width.
