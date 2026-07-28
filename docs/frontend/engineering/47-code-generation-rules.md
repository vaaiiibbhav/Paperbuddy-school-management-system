# Smart FinTech Solutions

# AI Code Generation Rules Engineering Specification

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

This document defines the mandatory rules that every AI coding assistant (Gemini, Codex, Cursor, Copilot, etc.) must follow while generating frontend code for the Smart FinTech Solutions platform.

The objective is to ensure that AI-generated code is:

- Production-ready
- Consistent
- Maintainable
- Type-safe
- Accessible
- Performant
- Scalable

These rules override any default behavior of AI coding assistants.

---

# Primary Objective

Generate production-ready code.

Never generate prototype code.

Never generate tutorial code.

Never generate demonstration code.

Never generate placeholder implementations unless explicitly instructed.

---

# General Principles

Every generated file must be:

- Complete
- Functional
- Type-safe
- Consistent
- Self-contained
- Readable
- Production-ready

Generated code should require minimal manual modification.

---

# Approved Technology Stack

Only generate code using:

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- shadcn/ui
- Radix UI
- Zustand
- TanStack Query
- React Hook Form
- Zod
- Framer Motion
- Lucide React

Do not introduce alternative libraries without explicit approval.

---

# Architecture Compliance

Every generated implementation must comply with:

- Design System
- Component Library
- Layout System
- State Management
- API Integration Strategy
- Accessibility Engineering
- Performance Engineering
- Testing Strategy

Do not bypass documented architecture.

---

# Component Rules

Every component must:

- Be reusable
- Be composable
- Be typed
- Be accessible
- Support dark mode
- Consume design tokens

Avoid feature-specific implementations unless required.

---

# TypeScript Rules

Always:

- Use strict typing
- Define interfaces or types
- Eliminate `any`
- Infer types where appropriate
- Export shared types

Never disable TypeScript checks.

---

# File Organization

Every generated feature should follow the standardized folder structure.

Do not:

- Create random directories
- Duplicate utilities
- Duplicate hooks
- Duplicate components

---

# Naming Conventions

Components

```
PascalCase
```

Hooks

```
useSomething
```

Stores

```
useFeatureStore
```

Utilities

```
camelCase
```

Types

```
PascalCase
```

Files

```
kebab-case
```

Naming must remain consistent.

---

# Component Structure

Every component should follow:

```
Imports

↓

Types

↓

Constants

↓

Hooks

↓

Handlers

↓

Derived Values

↓

Render

↓

Export
```

Structure should remain predictable.

---

# Imports

Import order

```
React

↓

External Libraries

↓

Internal Libraries

↓

Components

↓

Hooks

↓

Utilities

↓

Types

↓

Styles
```

Avoid unused imports.

---

# Styling Rules

Use:

- Tailwind CSS
- Design Tokens
- CVA
- clsx
- tailwind-merge

Avoid:

- Inline styles
- Hardcoded colors
- Hardcoded spacing
- CSS Modules
- Styled Components

---

# Accessibility Rules

Always include:

- Semantic HTML
- Keyboard support
- Focus management
- ARIA where appropriate
- Accessible labels

Accessibility is mandatory.

---

# State Rules

Server state

```
TanStack Query
```

Global UI state

```
Zustand
```

Forms

```
React Hook Form
```

Local state

```
useState
```

Do not violate ownership rules.

---

# API Rules

Never call APIs directly from components.

Always use:

```
Query Hook

↓

Service Layer

↓

HTTP Client
```

Every API response must be typed and validated.

---

# Error Handling

Every asynchronous operation should handle:

- Loading
- Success
- Error
- Empty state

Do not ignore failure cases.

---

# Forms

Every generated form must include:

- Zod validation
- React Hook Form
- Accessible labels
- Error handling
- Loading state
- Disabled state

---

# Tables

Every generated table must support:

- Loading
- Empty state
- Error state
- Pagination
- Sorting
- Filtering

Large datasets should support virtualization.

---

# Lists

Lists should:

- Use stable keys
- Avoid unnecessary re-renders
- Handle empty data
- Handle loading

Never use array indexes as keys for dynamic collections.

---

# Performance Rules

Always:

- Memoize expensive calculations
- Lazy-load heavy features
- Optimize images
- Minimize re-renders
- Use selectors

Avoid unnecessary client-side rendering.

---

# Server Components

Prefer Server Components whenever possible.

Only use Client Components when:

- Browser APIs
- State
- Event handlers
- Animations

require them.

---

# Testing Rules

Generated code should be testable.

Every feature should support:

- Unit tests
- Component tests
- Integration tests

Do not generate tightly coupled code.

---

# Security Rules

Never:

- Expose secrets
- Hardcode API keys
- Store tokens insecurely
- Trust client input

Always validate external data.

---

# Logging

Logs should:

- Aid debugging
- Avoid sensitive information
- Be removable in production

Avoid excessive console output.

---

# Comments

Write comments only when they explain:

- Complex business logic
- Non-obvious decisions
- Architectural constraints

Avoid commenting obvious code.

---

# Documentation

Every exported module should have clear naming and self-explanatory structure.

README files should document:

- Purpose
- Usage
- Public API
- Dependencies

---

# Code Quality

Generated code should:

- Eliminate duplication
- Follow DRY principles
- Remain modular
- Be easy to refactor

Avoid deeply nested logic.

---

# Business Logic

Business rules belong in:

- Services
- Utilities
- Hooks

Business rules should not reside in presentation components.

---

# Financial Workflows

Financial features must preserve immutable historical data.

Generated code must never overwrite historical invoices, receipts, payments, or financial snapshots.

Historical financial records should always be treated as immutable documents.

---

# File Output

Generated files should be:

- Complete
- Buildable
- Properly exported
- Correctly typed

Avoid partial implementations.

---

# AI Behavior Rules

The AI should:

- Follow existing architecture
- Reuse existing components
- Reuse shared utilities
- Reuse shared hooks

The AI should not:

- Invent new architectural patterns
- Introduce unnecessary abstractions
- Duplicate existing functionality
- Ignore project conventions

---

# Folder Structure

```
Generated Feature

↓

components/

hooks/

services/

types/

utils/

constants/

tests/

README.md
```

Every generated feature should remain organized.

---

# Required README

Every generated module should include documentation describing:

- Purpose
- Public API
- Dependencies
- Usage
- Limitations
- Engineering rules

---

# Engineering Rules

Always generate production-ready code.

Always use TypeScript.

Always follow the documented architecture.

Always create accessible components.

Always maintain type safety.

Always handle loading, empty, success, and error states.

Always reuse existing code before creating new code.

Never generate placeholder implementations.

Never introduce undocumented dependencies.

Never violate state ownership.

Never duplicate business logic.

Never mutate immutable financial records.

---

# Definition of Done

AI-generated code is acceptable only if:

✓ Builds successfully

✓ Fully typed

✓ Accessible

✓ Responsive

✓ Theme-aware

✓ Uses approved libraries

✓ Follows project architecture

✓ Handles loading, error, and empty states

✓ Testable

✓ Production ready

---

# Final Rule

Every AI-generated implementation for the Smart FinTech Solutions frontend must conform to the documented engineering architecture, coding standards, and business principles.

AI assistants are expected to extend the existing platform—not redefine it. Generated code must integrate seamlessly with the established design system, state management, API strategy, testing standards, accessibility requirements, and immutable financial architecture, producing code that is ready for production deployment without introducing inconsistent patterns or architectural deviations.