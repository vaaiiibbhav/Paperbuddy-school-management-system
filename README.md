# FeeFlow — Admin Dashboard

FeeFlow is a digital school fee management system. This repository contains the Phase 1
admin dashboard skeleton: a dark-glassmorphic Next.js (App Router) frontend with a shared
layout shell (sidebar, topbar, global School/Class/Date filters, AI Insights panel), a
working Overview dashboard, a Fee Management dashboard (fee CRUD, defaulter board,
omnichannel reconciliation), and placeholder routes for Attendance and Academic
Performance. There is no backend in this pass — every screen is driven by a typed,
in-memory mock data layer in `lib/mock-data/` with Zustand stores in `lib/store/`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Other commands

```bash
npm test         # Vitest unit tests (pure logic + store actions)
npm run lint     # ESLint
npm run build    # production build
```

## Layout

- `app/(dashboard)/` — route group providing the shared dashboard shell and all routes
- `components/layout|overview|fees|shared/` — feature and shared UI components
- `lib/mock-data/`, `lib/store/`, `lib/selectors/`, `lib/types/` — data, state, and logic

## Tech stack

Next.js (App Router, TypeScript) · Tailwind CSS v4 · shadcn/ui (Radix) · Zustand ·
Motion · Recharts · lucide-react · Vitest
