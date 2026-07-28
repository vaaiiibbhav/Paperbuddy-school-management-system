# Smart FinTech Solutions

# Backend Engineering Bible

# 04. Database Design

> **Version:** 1.0  
> **Status:** Database Architecture Standard  
> **Audience:** Database Engineers, Backend Engineers, AI Coding Agents, DevOps Engineers  
> **Priority:** Critical  
> **Applies To:** Entire PostgreSQL Database

---

# Purpose

This document defines the architectural standards, engineering principles, and design philosophy for the Smart FinTech Solutions database.

It serves as the authoritative guide for designing every database object within the platform, including tables, relationships, constraints, indexes, views, RPC functions, triggers, policies, and transactions.

Every database change must conform to the standards defined in this document.

This document explains **how the database should be designed**.

It does **not** define the individual tables of the application. Those are documented separately in the **Schema Reference**.

---

# Database Philosophy

The database is the foundation of the backend.

It is not merely a storage engine.

It is responsible for preserving the integrity of the business.

The application should trust the database because the database enforces correctness.

The database owns:

- Business data
- Relationships
- Constraints
- Referential integrity
- Transaction consistency
- Data correctness
- Security boundaries
- Auditability

The application must never compensate for weak database design.

---

# Engineering Principles

The database is designed according to the following principles.

- Correctness over convenience
- Integrity over flexibility
- Explicit relationships over implicit assumptions
- Transactions over manual recovery
- Constraints over application-only validation
- Normalization before optimization
- Security by default
- Scalability by design
- Predictable behavior
- Long-term maintainability

Every database decision should strengthen one or more of these principles.

---

# Database Responsibilities

The database is responsible for:

- Persisting business data
- Enforcing relationships
- Maintaining consistency
- Preventing invalid data
- Supporting transactional operations
- Executing reusable business logic
- Protecting data through security policies
- Supporting analytics
- Maintaining audit history

The database is **not** responsible for:

- User interface logic
- Presentation formatting
- Client-side validation
- Application routing
- HTTP request handling
- External API communication

---

# Database Architecture

The Smart FinTech Solutions database consists of the following logical components.

```
PostgreSQL

├── Tables
├── Relationships
├── Constraints
├── Indexes
├── Views
├── Materialized Views
├── RPC Functions
├── Triggers
├── Row Level Security Policies
├── Extensions
├── Audit Records
└── Transaction Engine
```

Each component exists for a specific purpose.

Responsibilities should never overlap unnecessarily.

---

# Domain-Oriented Design

The database is organized around business domains.

Each domain owns its own data while remaining connected through explicit relationships.

Primary domains include:

```
Authentication

↓

Employees

↓

Attendance

↓

Finance

↓

Administration

↓

Notifications

↓

Analytics

↓

AI Services
```

Each domain should expose well-defined interfaces through RPCs and relationships rather than relying on hidden dependencies.

---

# Database Design Goals

The database must provide:

- High integrity
- High availability
- High consistency
- Predictable performance
- Strong security
- Easy maintainability
- Efficient querying
- Clear relationships
- Scalable growth

Every schema decision should improve at least one of these goals.

---

# Data Ownership

Every business entity has exactly one owner.

Ownership determines:

- Creation
- Modification
- Deletion
- Authorization
- Audit responsibility

No entity should have ambiguous ownership.

---

# Table Design Standards

Every production table should represent one business entity.

A table should have one clear responsibility.

Examples include:

- Employee
- Department
- Attendance Record
- Transaction
- Notification

A table should never represent multiple unrelated concepts.

---

# Standard Columns

Unless there is a justified exception, production tables should include standardized metadata.

Typical metadata includes:

- Primary identifier
- Creation timestamp
- Last modification timestamp

Additional audit fields such as creator or updater identifiers should be introduced where business requirements justify them.

Consistency across tables is preferred whenever practical.

---

# Primary Key Strategy

All primary keys should use UUIDs.

Reasons include:

- Global uniqueness
- Distributed generation
- Improved integration with Supabase
- Reduced key collisions
- Better support for future distributed systems

Natural keys should never be used as primary keys.

Business values may change.

Primary identifiers should not.

---

# Relationship Standards

Relationships must always be explicit.

Supported relationship types include:

One-to-One

One-to-Many

Many-to-Many

Recursive Relationships

Bridge Tables

Relationships should always be represented using foreign keys.

Implicit relationships are prohibited.

---

# Foreign Key Philosophy

Foreign keys protect data integrity.

Every relationship should define:

- Parent entity
- Child entity
- Update behavior
- Delete behavior

Delete actions should be selected according to business requirements.

Possible strategies include:

- Restrict
- Cascade
- Set Null

Cascade deletion should be used only after careful business review.

---

# Normalization Strategy

Database design should follow normalization principles.

Target normalization level:

Third Normal Form (3NF)

Normalization should eliminate:

- Redundant data
- Update anomalies
- Insert anomalies
- Delete anomalies

Denormalization is permitted only when supported by measurable performance requirements.

---

# Constraints

Constraints are mandatory.

Every constraint prevents invalid business states.

Common constraints include:

- Primary Keys
- Foreign Keys
- Unique Constraints
- Check Constraints
- Not Null Constraints

Constraints belong in the database.

They should not exist solely within application code.

---

# Naming Standards

All database objects should follow consistent naming.

Tables

```
snake_case
```

Columns

```
snake_case
```

Indexes

```
idx_table_column
```

Foreign Keys

```
fk_child_parent
```

Primary Keys

```
pk_table
```

Unique Constraints

```
uq_table_column
```

Check Constraints

```
chk_table_rule
```

Triggers

```
trg_table_action
```

Views

```
*_view
```

Materialized Views

```
*_mv
```

RPC Functions

```
verb_noun
```

Consistent naming improves readability and maintainability.

---

# Data Types

Data types should accurately represent business meaning.

Examples include:

Identifiers

```
UUID
```

Dates

```
DATE
```

Timestamps

```
TIMESTAMPTZ
```

Boolean values

```
BOOLEAN
```

Monetary values

```
NUMERIC
```

Large text

```
TEXT
```

Data types should never be selected based solely on convenience.

---

# Time Standards

All timestamps should use timezone-aware storage.

Standard:

```
TIMESTAMPTZ
```

All persisted timestamps should be stored in UTC.

Business-specific calculations may convert timestamps into local business time where required.

Dates should represent calendar concepts.

Timestamps should represent moments in time.

The distinction must remain clear.

---

# Monetary Standards

Financial values require precise arithmetic.

All monetary values must use:

```
NUMERIC
```

Floating-point types such as:

```
FLOAT
DOUBLE PRECISION
REAL
```

must never be used for currency calculations.

Monetary precision is mandatory.

---

# Status Strategy

Status values should be finite and well-defined.

Status representations should avoid arbitrary free-form text.

Status transitions should follow explicit business workflows.

Invalid state transitions must be prevented by application logic or database constraints.

---

# JSON Usage

JSON columns are allowed only when relational modeling is not appropriate.

Appropriate use cases include:

- Third-party payload snapshots
- Flexible metadata
- AI outputs
- Configuration blobs

JSON must never replace properly normalized business entities.

Frequently queried fields should remain relational.

---

# View Strategy

Views provide reusable read models.

Views should:

- Simplify reporting
- Simplify dashboards
- Reduce query duplication
- Improve readability

Views should not replace normalized tables.

---

# Materialized Views

Materialized Views should be used only when:

- Queries are computationally expensive.
- Data changes infrequently.
- Refresh latency is acceptable.

Materialized Views require an explicit refresh strategy.

---

# RPC Strategy

Complex reusable business operations should be implemented as PostgreSQL RPC functions.

RPCs are appropriate for:

- Attendance calculations
- Financial calculations
- Reports
- Aggregations
- Multi-table business operations

RPCs should remain deterministic.

Business rules should not be duplicated across multiple RPCs.

---

# Trigger Strategy

Triggers should automate database responsibilities.

Appropriate examples include:

- Audit updates
- Timestamp updates
- History creation
- Integrity enforcement

Triggers should remain lightweight.

Complex business workflows belong outside triggers.

---

# Transaction Philosophy

Transactions guarantee consistency.

Transactions are mandatory whenever:

- Multiple tables change.
- Business state changes.
- Financial data changes.
- Attendance sessions update.
- Audit records are generated.

Every transaction should satisfy ACID principles.

Partial updates are prohibited.

---

# Concurrency Strategy

The database must remain correct under concurrent access.

Business logic should assume multiple users may modify data simultaneously.

Where appropriate:

- Lock rows intentionally
- Avoid race conditions
- Keep transactions short
- Retry transient failures

Concurrency should never compromise correctness.

---

# Index Strategy

Indexes exist to improve query performance.

Index creation should be intentional.

Appropriate index types include:

- Primary indexes
- Composite indexes
- Unique indexes
- Partial indexes
- Expression indexes

Indexes improve read performance but increase write cost.

Every index should have a measurable purpose.

---

# Performance Philosophy

Database performance should follow this order:

Efficient Schema

↓

Appropriate Constraints

↓

Proper Indexing

↓

Efficient Queries

↓

RPC Optimization

↓

Caching

↓

Infrastructure Scaling

Performance optimization should always be evidence-driven.

---

# Audit Strategy

Important business events should be auditable.

Audit information should answer:

Who performed the action?

What changed?

When did it change?

Where did the request originate?

Audit history should be immutable.

---

# Data Lifecycle

Business data follows a controlled lifecycle.

```
Creation

↓

Validation

↓

Persistence

↓

Business Processing

↓

Reporting

↓

Archival

↓

Retention

↓

Deletion (if permitted)
```

No stage should bypass validation.

---

# Soft Delete Strategy

Deletion should follow business requirements.

Possible strategies include:

Hard Delete

Soft Delete

Archival

Historical Preservation

Critical business records should generally be preserved rather than permanently removed.

---

# Migration Strategy

Database evolution occurs exclusively through migrations.

Migration principles:

- Forward-only
- Version controlled
- Atomic
- Repeatable
- Small in scope
- Independently reviewable

Applied production migrations must never be modified.

---

# Security Philosophy

Security begins at the database.

Security layers include:

Authentication

↓

Authorization

↓

Row Level Security

↓

Constraints

↓

Audit

↓

Monitoring

Every layer assumes previous layers may fail.

---

# Backup and Recovery

Business continuity requires reliable recovery.

Database operations should support:

- Automated backups
- Point-in-time recovery
- Disaster recovery
- Recovery validation

Backup procedures are only valuable when restore procedures have been verified.

---

# Scalability Strategy

The database should support growth without redesign.

Scalability priorities include:

- Efficient schema
- Proper indexing
- Query optimization
- Partitioning (when justified)
- Read optimization
- Background processing

Scalability should remain predictable.

---

# Observability

Database behavior should remain observable.

Operational visibility should include:

- Slow queries
- Lock contention
- Transaction failures
- Constraint violations
- Index usage
- Storage growth

Visibility enables proactive maintenance.

---

# Supabase Integration Principles

The database is implemented using PostgreSQL within the Supabase platform.

Platform-specific capabilities include:

- PostgreSQL RPC Functions
- Row Level Security
- Realtime
- Supabase Authentication integration
- Storage metadata integration
- Scheduled jobs through Supabase Cron

Database design should leverage these capabilities while remaining grounded in PostgreSQL best practices.

---

# Database Anti-Patterns

The following practices are prohibited.

- Missing foreign keys
- Missing constraints
- Storing monetary values using floating-point types
- Duplicate business data without justification
- Business entities stored entirely as JSON
- Circular relationships without necessity
- Large transactions without reason
- Hardcoded status values
- Application-only integrity rules
- Editing production migrations
- Over-indexing every column
- Cascade deletes without business review

These practices reduce correctness, maintainability, and long-term scalability.

---

# Database Engineering Principles

Every database engineer and AI coding agent working on Smart FinTech Solutions must follow these principles.

- Protect business integrity above all else.
- Design explicit relationships.
- Normalize before optimizing.
- Enforce constraints at the database layer.
- Keep transactions atomic.
- Centralize reusable business logic.
- Prefer predictable schemas over clever implementations.
- Preserve complete auditability.
- Optimize only after measurement.
- Build a database that remains understandable as the platform grows.

The database is the authoritative foundation of the Smart FinTech Solutions platform.

Every future backend capability depends on its correctness.