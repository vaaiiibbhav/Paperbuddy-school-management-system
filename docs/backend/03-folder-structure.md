# Smart FinTech Solutions

# Backend Engineering Bible

# 03. Folder Structure & Code Organization

> **Version:** 1.0  
> **Status:** Code Organization Standard  
> **Audience:** Backend Engineers, AI Coding Agents, DevOps Engineers  
> **Priority:** Highest  
> **Applies To:** Entire Backend Repository

---

# Purpose

This document defines the official repository structure and code organization standards for Smart FinTech Solutions.

Its purpose is to ensure that every engineer and AI coding agent organizes code consistently, making the project scalable, maintainable, and easy to navigate.

No new file or directory should be introduced unless it aligns with the standards defined in this document.

---

# Organization Philosophy

The repository should be organized around **business capabilities**, not individual developers or temporary features.

Every folder should answer one question:

> **What responsibility does this folder own?**

A folder should never exist simply because it contains "related code."

Instead, every directory should have a clearly defined architectural responsibility.

---

# Repository Principles

The repository must always satisfy the following principles:

- Single Responsibility
- Predictable Structure
- Low Coupling
- High Cohesion
- Clear Module Boundaries
- Easy Navigation
- Independent Growth
- Minimal Duplication

A new engineer should be able to locate any implementation within minutes.

---

# Repository Structure

```
smart-fintech-solutions/

├── app/
├── components/
├── lib/
├── public/
├── styles/
├── docs/
├── scripts/
├── supabase/
├── tests/
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

# Repository Directory Responsibilities

## app/

Contains the Next.js application.

Responsibilities include:

- Routing
- Layouts
- Pages
- Server Components
- Client Components

The `app` directory must never contain business logic.

---

## components/

Contains reusable UI components.

Examples:

- Cards
- Tables
- Charts
- Forms
- Dialogs
- Navigation

Components should remain presentation-focused.

---

## lib/

Contains reusable frontend utilities.

Examples:

- API client
- Authentication helpers
- Utility functions
- Constants
- Hooks
- Shared types

Business workflows must not be implemented here.

---

## public/

Contains static assets.

Examples:

- Images
- Icons
- Logos
- Fonts
- Static files

---

## styles/

Contains global styling resources.

Examples:

- Global CSS
- Theme definitions
- Variables

---

## docs/

Contains all engineering documentation.

Recommended structure:

```
docs/

frontend/
backend/
api/
architecture/
```

Documentation should evolve alongside the implementation.

---

## scripts/

Contains development and automation scripts.

Examples:

- Seed scripts
- Migration helpers
- Build scripts
- Maintenance utilities

Scripts should never contain production business logic.

---

## tests/

Contains automated tests.

Recommended organization:

```
tests/

unit/
integration/
e2e/
fixtures/
```

Tests should mirror the production architecture whenever practical.

---

# Supabase Directory

All backend infrastructure resides inside the `supabase/` directory.

```
supabase/

├── config.toml
├── migrations/
├── functions/
├── seeds/
└── README.md
```

This directory represents the backend implementation.

---

# Migrations

```
supabase/

migrations/
```

Contains every database migration.

Rules:

- Immutable after production deployment.
- Sequential.
- Descriptive.
- Version controlled.

Database changes must never be made manually in production.

---

# Seeds

```
supabase/

seeds/
```

Contains seed data for development and testing.

Examples:

- Default roles
- Demo employees
- Sample departments
- Development configuration

Production data should never exist in seed files.

---

# Edge Functions

All Edge Functions reside inside:

```
supabase/functions/
```

Functions should be grouped by business domain.

```
functions/

attendance/
employees/
finance/
analytics/
notifications/
admin/
ai/
shared/
```

Avoid creating unrelated top-level function directories.

Business domains should remain cohesive.

---

# Edge Function Structure

Every Edge Function must follow a consistent internal structure.

```
attendance-checkin/

├── index.ts
├── handler.ts
├── service.ts
├── repository.ts
├── validator.ts
├── types.ts
├── constants.ts
└── README.md
```

Each file has a single responsibility.

---

# Edge Function Responsibilities

## index.ts

Responsibilities:

- Entry point
- HTTP request handling
- Routing
- Dependency initialization

Should remain minimal.

---

## handler.ts

Responsibilities:

- Request parsing
- Authentication verification
- Response generation
- Delegation to services

Handlers coordinate.

They should not implement business rules.

---

## service.ts

Responsibilities:

- Workflow orchestration
- Business process coordination
- Calling repositories
- Calling external services

Services implement use-case logic.

---

## repository.ts

Responsibilities:

- Database interaction
- RPC execution
- CRUD operations
- Query abstraction

Repositories should not contain business workflows.

---

## validator.ts

Responsibilities:

- Request validation
- Schema validation
- Business preconditions

Validation should occur before service execution.

---

## types.ts

Contains:

- Interfaces
- Types
- DTOs
- Request models
- Response models

No executable logic belongs here.

---

## constants.ts

Contains:

- Configuration constants
- Error codes
- Limits
- Enumerations
- Default values

Business logic should not depend on magic values.

---

## README.md

Documents:

- Function purpose
- Inputs
- Outputs
- Dependencies
- Environment variables

Every production Edge Function should be documented.

---

# Shared Backend Code

Reusable backend code belongs inside:

```
supabase/functions/shared/
```

Recommended organization:

```
shared/

auth/
config/
constants/
errors/
logger/
responses/
types/
utils/
validation/
```

Shared code should remain generic.

Module-specific logic should not be placed here.

---

# Authentication Module

```
shared/auth/
```

Contains:

- JWT verification
- User resolution
- Permission helpers
- Authentication middleware

Authentication logic should not be duplicated.

---

# Validation Module

```
shared/validation/
```

Contains:

- Zod schemas
- Shared validators
- Validation utilities

Validation rules should remain centralized.

---

# Logger Module

```
shared/logger/
```

Contains:

- Structured logging
- Request logging
- Performance logging
- Error logging

Logging behavior should remain consistent across all functions.

---

# Response Module

```
shared/responses/
```

Contains standardized API responses.

Examples:

- Success responses
- Error responses
- Pagination responses

Every API should return a consistent response format.

---

# Utility Module

```
shared/utils/
```

Contains generic helper functions.

Examples:

- Date utilities
- Formatting
- Parsing
- Common helpers

Utilities should remain domain-independent.

---

# Database Organization

Database development should remain organized by concern.

```
database/

schema/
functions/
views/
policies/
triggers/
indexes/
```

Even when implemented through migrations, developers should think in terms of these logical categories.

---

# SQL Organization Principles

Each SQL artifact has one responsibility.

Tables store data.

Views expose read models.

RPCs implement reusable business logic.

Triggers automate database events.

Policies secure access.

Indexes optimize performance.

Responsibilities must not overlap.

---

# Naming Standards

## Directories

Use lowercase.

Examples:

```
attendance
finance
employees
analytics
```

Do not use spaces.

Do not use PascalCase.

---

## Files

Use kebab-case.

Examples:

```
attendance-checkin.ts
employee-summary.ts
finance-report.ts
```

Avoid abbreviations unless universally understood.

---

## Edge Functions

Use descriptive names.

Examples:

```
attendance-checkin
attendance-checkout
employee-create
employee-update
finance-report
notification-dispatch
```

Names should describe the business capability.

---

## Database Tables

Use snake_case.

Examples:

```
employee_master
attendance_report
department_master
```

Table names should represent business entities.

---

## RPC Functions

Use verb-first snake_case.

Examples:

```
create_attendance_record
calculate_working_hours
generate_finance_report
```

Names should clearly describe behavior.

---

## Views

Use descriptive snake_case.

Examples:

```
active_employees_view
attendance_summary_view
finance_dashboard_view
```

---

## Policies

Use readable names.

Examples:

```
employee_can_view_self
admin_full_access
manager_department_access
```

---

# Dependency Rules

Dependencies should always flow in one direction.

```
index

↓

handler

↓

service

↓

repository

↓

database
```

Lower layers must never import higher layers.

Circular dependencies are prohibited.

---

# Module Isolation

Every business module should remain independent.

Modules may communicate through:

- Shared libraries
- Public interfaces
- RPCs
- Events

Direct access to another module's internal implementation is prohibited.

---

# File Size Guidelines

Recommended limits:

| File Type | Recommended Maximum |
|-----------|--------------------:|
| Handler | 200 lines |
| Service | 300 lines |
| Repository | 300 lines |
| Validator | 200 lines |
| Utility | 200 lines |

If a file grows significantly beyond these limits, it should be refactored into smaller units.

---

# Adding a New Business Module

When introducing a new module:

1. Create the business domain directory.
2. Create required Edge Functions.
3. Add shared types if necessary.
4. Create database migrations.
5. Create RPCs.
6. Create RLS policies.
7. Add tests.
8. Update documentation.

The process should be repeatable for every module.

---

# Import Rules

Imports should follow this order:

1. Standard library
2. External dependencies
3. Shared modules
4. Internal business modules
5. Local files

Import ordering should remain consistent throughout the project.

---

# Configuration Rules

Configuration should never be scattered.

Environment-dependent values belong in centralized configuration modules.

Business constants belong in module-specific constants.

Magic values are prohibited.

---

# Documentation Rules

Every major module should contain documentation describing:

- Purpose
- Responsibilities
- Dependencies
- Inputs
- Outputs
- Public interfaces

Documentation should evolve together with implementation.

---

# Code Organization Principles

Every backend engineer and AI coding agent must follow these principles:

- Organize by business capability.
- Keep responsibilities isolated.
- Maintain predictable directory structures.
- Centralize reusable logic.
- Prevent circular dependencies.
- Prefer small, focused files.
- Preserve consistency across all modules.
- Make navigation intuitive.
- Keep architecture scalable.
- Treat repository organization as part of the software architecture.

A well-organized repository reduces development time, simplifies onboarding, and enables the platform to scale without structural redesign.