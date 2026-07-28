# Smart FinTech Solutions

# Backend Engineering Bible

# 01. System Architecture

> **Version:** 1.0  
> **Status:** Master Architecture Specification  
> **Audience:** Backend Engineers, AI Coding Agents, Database Engineers, Security Engineers, DevOps Engineers  
> **Priority:** Highest  
> **Applies To:** Entire Backend Infrastructure

---

# Purpose

This document defines the complete backend architecture of Smart FinTech Solutions.

It establishes how every backend component communicates, where responsibilities belong, how business logic is organized, and how requests travel throughout the platform.

Every backend implementation must follow this architecture.

No implementation should introduce an architectural pattern that contradicts this specification.

---

# Architecture Philosophy

The backend is designed around business capabilities rather than technical layers.

Every component has a single responsibility.

Every layer exists for a specific purpose.

Every request follows a predictable lifecycle.

The architecture should remain:

- Modular
- Secure
- Scalable
- Observable
- Maintainable
- Testable
- Extensible

The architecture should make incorrect implementations difficult rather than easy.

---

# High-Level Architecture

```
                    Client Applications
                            │
                            ▼
                   Next.js Frontend
                            │
                            ▼
                 Supabase Authentication
                            │
                            ▼
                  Edge Function Layer
                            │
          ┌─────────────────┼─────────────────┐
          ▼                 ▼                 ▼
   External APIs      Business Logic      Notifications
          │                 │                 │
          └─────────────────┼─────────────────┘
                            ▼
                  PostgreSQL RPC Layer
                            │
                            ▼
                     PostgreSQL Database
                            │
                            ▼
                     Storage & Audit Logs
```

---

# Architectural Layers

The backend is divided into distinct layers.

```
Presentation Layer

↓

Authentication Layer

↓

Authorization Layer

↓

Validation Layer

↓

Business Logic Layer

↓

Data Access Layer

↓

Persistence Layer

↓

Infrastructure Layer
```

Each layer owns a specific responsibility.

Responsibilities must never overlap.

---

# Core Components

The backend consists of the following major components.

## Authentication

Responsible for:

- User identity
- Sessions
- JWT verification
- Token lifecycle

---

## Authorization

Responsible for:

- Role management
- Permissions
- Resource ownership
- Row Level Security

---

## Edge Functions

Responsible for:

- Request orchestration
- Input validation
- External API integrations
- Business workflows
- Notifications
- Complex orchestration

---

## RPC Functions

Responsible for:

- Complex SQL
- Transaction-safe operations
- Reporting queries
- Business calculations
- High-performance data retrieval

---

## PostgreSQL Database

Responsible for:

- Data persistence
- Constraints
- Relationships
- Indexes
- Transactions
- Referential integrity

---

## Storage

Responsible for:

- Documents
- Images
- Reports
- Uploaded files

---

## Background Jobs

Responsible for:

- Scheduled processing
- Reminders
- Cleanup
- Report generation
- Notification retries

---

## Analytics

Responsible for:

- KPIs
- Reports
- Dashboards
- Historical trends

---

# Layer Responsibilities

## Frontend

Responsible only for:

- User interface
- Presentation
- Local state
- User interactions

The frontend must never implement business rules.

---

## Edge Functions

Responsible for:

- Authentication verification
- Request validation
- Workflow coordination
- External integrations
- Error normalization
- Response formatting

Edge Functions should orchestrate.

They should not become the primary location for complex business logic that belongs in reusable database operations.

---

## RPC Layer

Responsible for:

- Complex queries
- Business calculations
- Multi-table operations
- Transaction-safe workflows
- High-performance reporting

RPCs should remain deterministic.

---

## Database

Responsible for:

- Constraints
- Relationships
- Integrity
- Consistency
- Storage

The database protects business data.

---

# Request Lifecycle

Every request follows a standard lifecycle.

```
Request

↓

Authentication

↓

Authorization

↓

Input Validation

↓

Business Validation

↓

Workflow Orchestration

↓

RPC Execution

↓

Database Transaction

↓

Audit Logging

↓

Response

↓

Client
```

No request should bypass these stages unless explicitly documented.

---

# Authentication Flow

```
Client

↓

Supabase Auth

↓

JWT Validation

↓

User Resolution

↓

Role Resolution

↓

Authorized Request
```

Authentication establishes identity only.

It does not grant permissions.

---

# Authorization Flow

```
Authenticated User

↓

Role Resolution

↓

Permission Evaluation

↓

Row Level Security

↓

Business Validation

↓

Access Granted / Denied
```

Authorization is enforced at multiple layers.

Frontend authorization is never trusted.

---

# Validation Flow

Every request passes through multiple validation stages.

```
Transport Validation

↓

Schema Validation

↓

Business Validation

↓

Database Validation

↓

Persistence
```

Each stage has a different purpose.

Validation should fail early whenever possible.

---

# Business Logic Strategy

Business logic should exist in the most appropriate location.

### Frontend

Allowed

- UI state
- Display formatting
- Client interactions

Not Allowed

- Financial calculations
- Attendance rules
- Permission decisions
- Workflow logic

---

### Edge Functions

Allowed

- Workflow orchestration
- External APIs
- Notifications
- File processing
- Request coordination

Not Allowed

- Duplicate business rules
- Complex SQL
- Database-heavy calculations

---

### RPC Functions

Allowed

- Financial calculations
- Attendance calculations
- Reporting
- Aggregation
- Transactions
- Complex queries

Preferred location for reusable business logic.

---

### Database

Allowed

- Constraints
- Foreign keys
- Indexes
- Referential integrity

The database protects consistency.

---

# Module Architecture

The backend is organized into business modules.

```
Authentication

↓

Employees

↓

Attendance

↓

Finance

↓

Notifications

↓

Reports

↓

Analytics

↓

Administration

↓

AI Services
```

Modules should communicate through well-defined interfaces.

Modules should never directly depend on internal implementation details of other modules.

---

# Communication Strategy

Module communication follows this pattern.

```
Module A

↓

Edge Function

↓

RPC

↓

Database

↓

RPC

↓

Edge Function

↓

Module B
```

Avoid tightly coupled modules.

---

# Database Interaction Strategy

All database access should be intentional.

Simple CRUD operations may use standard queries.

Complex operations should use RPCs.

Large reporting queries should use RPCs.

Multi-table business operations should use transactions.

---

# Transaction Strategy

Transactions are mandatory whenever:

- Multiple tables change.
- Financial data changes.
- Attendance sessions update.
- Audit logs must remain synchronized.
- Partial updates would corrupt business state.

Atomicity is required.

---

# Error Propagation

Errors follow a standardized path.

```
Database Error

↓

RPC Error

↓

Edge Function Error

↓

API Response

↓

Frontend Error Handling
```

Internal implementation details should never be exposed to clients.

---

# Logging Strategy

Every request should generate structured logs.

Logs should include:

- Request ID
- User ID
- Timestamp
- Endpoint
- Duration
- Result
- Error information
- Correlation ID

Logs should support debugging without exposing sensitive information.

---

# Audit Architecture

Business operations should produce audit records.

Audit records should capture:

Who

What

When

Where

Previous State

New State

Audit data should be immutable.

---

# Notification Architecture

Notifications are asynchronous.

```
Business Event

↓

Notification Service

↓

Channel Selection

↓

Delivery

↓

Status Tracking

↓

Retry (if required)
```

Supported channels include:

- WhatsApp
- Email
- In-App Notifications

The notification system should remain independent from business modules.

---

# Background Job Architecture

Scheduled work follows this lifecycle.

```
Scheduler

↓

Job Queue

↓

Worker

↓

Business Logic

↓

Logging

↓

Completion
```

Background jobs should be idempotent whenever possible.

---

# External Integration Architecture

External services should never communicate directly with the database.

```
External Service

↓

Edge Function

↓

Validation

↓

Business Logic

↓

RPC

↓

Database
```

Edge Functions act as the integration boundary.

---

# AI Service Architecture

AI functionality is treated as an independent service layer.

```
Business Data

↓

Data Preparation

↓

AI Processing

↓

Validation

↓

Response Formatting

↓

Client
```

AI services must never modify critical business data without explicit business validation.

---

# Storage Architecture

Binary assets should remain outside PostgreSQL.

```
Client

↓

Edge Function

↓

Storage Bucket

↓

Metadata

↓

Database Reference
```

The database stores metadata.

Storage stores files.

---

# Scalability Strategy

The architecture should scale horizontally.

Scalability priorities are:

Efficient Schema

↓

Indexes

↓

Optimized Queries

↓

RPC Optimization

↓

Caching

↓

Background Processing

↓

Horizontal Scaling

Scaling should not require architectural redesign.

---

# Security Architecture

Security is layered.

```
Authentication

↓

Authorization

↓

Validation

↓

RLS

↓

Database Constraints

↓

Audit Logging

↓

Monitoring
```

Every layer assumes that previous layers can fail.

---

# Observability Architecture

The platform should provide visibility into:

- Requests
- Errors
- Database queries
- Background jobs
- Notifications
- Authentication
- Performance
- External integrations

Operational visibility is a first-class requirement.

---

# Failure Handling Strategy

When failures occur:

- Fail safely.
- Preserve consistency.
- Log the failure.
- Return meaningful errors.
- Avoid partial operations.
- Allow recovery where possible.

Business integrity takes priority over request completion.

---

# Architecture Decision Rules

When implementing new functionality:

1. Reuse existing architecture before creating new patterns.
2. Keep business logic centralized.
3. Choose RPCs for reusable database logic.
4. Choose Edge Functions for orchestration and integrations.
5. Protect every resource with authorization.
6. Keep modules loosely coupled.
7. Design for observability.
8. Prefer explicit behavior over implicit behavior.
9. Preserve transactional consistency.
10. Update documentation whenever architecture evolves.

---

# Backend Anti-Patterns

The following practices are prohibited:

- Duplicating business logic across layers.
- Performing financial calculations in the frontend.
- Bypassing Row Level Security.
- Executing complex business logic directly in client code.
- Writing large SQL queries inside Edge Functions.
- Allowing modules to directly manipulate another module's internal data.
- Ignoring transactions for multi-step operations.
- Returning inconsistent API response formats.
- Creating hidden side effects.
- Hardcoding business rules.

Every implementation should reinforce the architectural consistency of the platform.

---

# Architecture Principles

Every backend engineer and AI coding agent must preserve the following principles:

- One responsibility per layer.
- One source of truth for business rules.
- Secure by default.
- Explicit over implicit.
- Modular over monolithic.
- Observable over opaque.
- Consistent over convenient.
- Scalable by design.
- Testable by architecture.
- Maintainable by default.

These principles govern every backend implementation throughout Smart FinTech Solutions.