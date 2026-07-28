# Smart FinTech Solutions

# State Management Engineering Specification

> Version: 1.0
>
> Status: Active
>
> Category: Frontend Engineering
>
> Owner: Frontend Engineering Team
>
> Priority: Critical

---

# Purpose

This document defines the complete state management architecture used throughout the Smart FinTech Solutions frontend.

The goal is to create a predictable, scalable, performant, and maintainable application where every piece of state has a clearly defined owner.

No feature may introduce its own state management strategy outside this specification.

---

# Objectives

The state management architecture must provide:

- Predictable state flow
- Minimal re-renders
- Easy debugging
- Clear ownership
- Server synchronization
- Cache management
- Type safety
- Feature isolation

---

# Core Principles

Every state must have exactly one source of truth.

State should live as close as possible to where it is used.

Do not duplicate state.

Server data is not client state.

Derived values should never be stored.

State must always remain serializable whenever practical.

---

# Technology Stack

The application standardizes on:

- Zustand
- TanStack Query
- React Context
- React Hook Form
- Next.js App Router
- TypeScript

No Redux, MobX, Recoil, Jotai, XState, or alternative global state libraries may be introduced.

---

# State Classification

The application recognizes five categories of state.

```
Server State

↓

Global UI State

↓

Feature State

↓

Local Component State

↓

Form State
```

Each category has a dedicated owner.

---

# Server State

Owner

```
TanStack Query
```

Server state includes:

- API responses
- Employee lists
- Attendance records
- Dashboard statistics
- Reports
- Analytics
- Notifications
- Settings fetched from APIs

Server state must never be copied into Zustand.

---

# Global UI State

Owner

```
Zustand
```

Examples

- Sidebar collapsed
- Theme
- Command palette
- Current workspace
- Active navigation
- Global filters
- Toast queue
- Drawer visibility

Global UI state must remain lightweight.

---

# Feature State

Owner

```
Feature Store
```

Examples

- Dashboard preferences
- Report builder state
- Attendance workflow state
- Wizard progress

Feature stores remain isolated.

---

# Local Component State

Owner

```
React useState
```

Examples

- Tooltip open
- Dropdown open
- Hover state
- Selected tab
- Accordion expansion

Never promote local state unless shared.

---

# Form State

Owner

```
React Hook Form
```

Examples

- Input values
- Validation
- Dirty state
- Errors
- Submission status

Forms must never use Zustand.

---

# Data Ownership Matrix

| Data | Owner |
|-------|-------|
| API Data | TanStack Query |
| Authentication UI | Zustand |
| Sidebar | Zustand |
| Theme | Zustand |
| Modal Visibility | Zustand |
| Form Values | React Hook Form |
| Search Input | Local State |
| Selected Row | Local or Feature Store |
| Cached Reports | TanStack Query |
| Employee List | TanStack Query |

Ownership must remain unambiguous.

---

# Zustand Architecture

Each feature owns its own store.

Example

```
attendance/

attendance.store.ts
```

Stores should never become monolithic.

---

# Store Responsibilities

A store may contain:

- State
- Actions
- Selectors
- Reset methods

Stores must not contain:

- API requests
- Business rules
- UI rendering

---

# Store Structure

```
State

↓

Actions

↓

Selectors

↓

Persistence

↓

Reset
```

---

# Store Naming

Examples

```
useSidebarStore

useThemeStore

useAttendanceStore

useDashboardStore

useReportStore
```

All stores use the `useXStore` naming convention.

---

# Store Organization

```
src/

stores/

theme/

sidebar/

dashboard/

attendance/

reports/

notifications/

auth/

index.ts
```

Each feature owns its directory.

---

# Store Size

Stores should remain focused.

Large stores indicate poor separation.

Recommended maximum

```
300 lines
```

Split larger stores into multiple stores.

---

# Selectors

Always use selectors.

Preferred

```
const isOpen = useSidebarStore(
    state => state.isOpen
)
```

Avoid subscribing to entire stores.

---

# Actions

Actions should:

- Be synchronous
- Be predictable
- Update only owned state

Actions should not:

- Fetch APIs
- Navigate routes
- Perform business workflows

---

# Persistence

Persist only long-lived preferences.

Examples

- Theme
- Sidebar collapsed
- Preferred dashboard layout

Do not persist:

- API responses
- Temporary forms
- Loading states
- Error states

---

# Reset Strategy

Every store exposes:

```
reset()

resetAll()
```

Logout should reset every feature store.

---

# TanStack Query

TanStack Query owns:

- Fetching
- Caching
- Background refetch
- Pagination
- Infinite scrolling
- Retry
- Optimistic updates

It is the single source of truth for server state.

---

# Query Keys

Query keys follow:

```
feature

↓

resource

↓

identifier

↓

filters
```

Example

```
attendance

attendance-list

attendance-list-company

attendance-list-company-date
```

Query keys remain deterministic.

---

# Cache Ownership

Each endpoint owns one cache entry.

Never manually duplicate cached data.

---

# Cache Lifetime

Every query defines:

- staleTime
- gcTime
- retry policy
- refetch strategy

Defaults remain centralized.

---

# Mutations

Mutations should:

- Update server
- Invalidate queries
- Optimistically update when appropriate

Do not manually synchronize multiple caches unless required.

---

# Optimistic Updates

Allowed when:

- User experience benefits
- Rollback is possible

Examples

- Toggle status
- Mark notification read
- Update settings

Financial transactions should not use optimistic updates without backend guarantees.

---

# Context Usage

React Context is reserved for:

- Providers
- Theme
- Query Client
- Authentication Provider

Context should not become a global store.

---

# Derived State

Derived state should be computed.

Examples

```
Filtered Employees

Total Revenue

Visible Reports

Selected Count
```

Never store derived values.

---

# URL State

URL owns:

- Search parameters
- Filters
- Pagination
- Sorting
- Tabs

URLs should remain shareable.

---

# Loading State

Loading ownership

Server loading

```
TanStack Query
```

Form loading

```
React Hook Form
```

UI loading

```
Zustand
```

---

# Error State

Server errors

```
TanStack Query
```

Validation errors

```
React Hook Form
```

Application errors

```
Error Boundaries
```

---

# Authentication State

Authentication provider owns:

- Session
- User
- Tokens
- Organization

Authentication should not be duplicated elsewhere.

---

# Feature Communication

Features communicate through:

- Query invalidation
- Events
- Shared stores (when appropriate)

Avoid direct feature coupling.

---

# State Flow

```
User

↓

Component

↓

Action

↓

Store

↓

Render
```

Server interaction

```
User

↓

Mutation

↓

API

↓

Cache

↓

UI
```

---

# Folder Structure

```
src/

stores/

theme/

sidebar/

dashboard/

attendance/

reports/

notifications/

auth/

hooks/

queries/

mutations/

providers/

query-client.ts

store.types.ts

index.ts

README.md
```

---

# Required README

Create:

```
src/stores/README.md
```

The README must document:

- State ownership
- Store architecture
- Query ownership
- Mutation flow
- Persistence strategy
- Engineering rules

---

# Performance Rules

Always use selectors.

Always memoize expensive derived values.

Always minimize subscriptions.

Always invalidate precise query keys.

Never duplicate server state.

Never subscribe to entire stores unnecessarily.

Never persist temporary state.

Never create monolithic stores.

---

# Engineering Rules

Always use Zustand for global UI state.

Always use TanStack Query for server state.

Always use React Hook Form for forms.

Always compute derived values.

Always reset stores during logout.

Always maintain a single source of truth.

Never mix state ownership.

Never fetch APIs inside Zustand stores.

Never duplicate cached server data.

Never introduce additional global state libraries.

---

# Definition of Done

State management implementation is complete only if:

✓ Zustand configured

✓ TanStack Query configured

✓ Query Client centralized

✓ Feature stores isolated

✓ Query keys standardized

✓ Mutations standardized

✓ Store reset implemented

✓ Persistence configured

✓ Fully typed

✓ Performance optimized

✓ Production ready

---

# Final Rule

State management defines how information flows through the Smart FinTech Solutions frontend.

Every piece of state must have exactly one owner, follow the standardized architecture, and use the approved technology stack.

The engineering layer owns state management patterns, while feature modules consume them without introducing alternative state management solutions.