# Database Design

## Vision

The Database Design defines the persistent data foundation of the School Financial Management Platform.

Its purpose is to provide a reliable, scalable and maintainable data architecture that accurately represents institutional business domains while preserving financial correctness, data integrity and long-term operational stability.

Rather than being merely a collection of tables, the database serves as the authoritative representation of the platform's business state, supporting every operational engine through consistent modeling, explicit ownership and well-governed persistence strategies.

The database architecture should enable continuous platform evolution without compromising historical accuracy, referential integrity or auditability.

---

# Purpose

The Database Design serves as the authoritative specification for persistent data across the platform.

Its responsibilities include:

- Defining data modeling principles.
- Establishing schema organization.
- Standardizing naming conventions.
- Governing entity relationships.
- Enforcing referential integrity.
- Defining persistence strategies.
- Supporting performance optimization.
- Preserving historical financial records.
- Enabling secure and auditable storage.

The Database Design does not define business rules.

Business behavior remains within the respective domain engines.

---

# Why Database Design Exists

Enterprise financial systems depend upon trustworthy data.

Poor database design often results in:

- Data duplication.
- Inconsistent financial records.
- Difficult migrations.
- Poor query performance.
- Weak auditability.
- Tight coupling between modules.

The Database Design prevents these problems by establishing a consistent persistence strategy that aligns with the architectural principles of the platform.

It answers questions such as:

- How should business entities be stored?
- Who owns each table?
- How are relationships modeled?
- Which constraints enforce business integrity?
- How should historical records be preserved?
- How can the database evolve without disrupting production systems?

A well-designed database enables business growth while protecting institutional information.

---

# Position within the Platform

The Database Design provides the persistence foundation beneath every business engine.

```
Business Domains

↓

Domain Models

↓

Repositories

↓

Database Design

↓

Physical Storage

↓

Backups & Recovery
```

Every business engine persists information through the database while respecting ownership boundaries.

---

# Responsibilities

The Database Design owns:

- Schema organization.
- Table design.
- Relationship modeling.
- Persistence standards.
- Constraints.
- Keys.
- Indexes.
- Data lifecycle.
- Migration governance.
- Storage optimization.

It does not own:

- Business workflows.
- Validation rules.
- Financial calculations.
- Authorization logic.
- Application orchestration.

Those responsibilities remain within their respective architectural layers.

---

# Database Philosophy

The database should accurately represent the business rather than the implementation.

Persistence should:

- Preserve business meaning.
- Protect historical accuracy.
- Prevent invalid states.
- Support efficient querying.
- Enable future evolution.
- Remain implementation independent wherever possible.

Financial data should be treated as an institutional asset rather than temporary application state.

---

# Core Objectives

The database should:

- Preserve financial correctness.
- Maintain referential integrity.
- Support high performance.
- Scale predictably.
- Enable reliable auditing.
- Simplify reporting.
- Minimize redundancy.
- Support secure storage.
- Enable efficient maintenance.

---

# Database Principles

The persistence layer is guided by the following principles:

- Single Source of Truth
- Explicit Data Ownership
- Normalization where appropriate
- Immutable Financial History
- Referential Integrity
- Schema Versioning
- Auditability
- Performance by Design
- Security by Default
- Evolution without Data Loss

These principles apply consistently across every module within the platform.

---

# Data Ownership Philosophy

Every persistent entity belongs to exactly one business domain.

Each owning module is responsible for:

- Creating records.
- Updating records.
- Defining constraints.
- Managing lifecycle.
- Publishing business events.

Other modules consume information through repositories, APIs or events rather than directly modifying foreign tables.

---

# Persistence Philosophy

Persistence should support business evolution rather than constrain it.

Business entities should remain stable even as storage technologies evolve.

Repositories isolate domain logic from persistence implementation, allowing storage optimizations without affecting business behavior.

---

# Design Principles

The Database Design provides the long-term memory of the School Financial Management Platform.

By defining consistent persistence strategies, explicit ownership boundaries and strong integrity guarantees, it enables every business engine to store and retrieve information confidently while preserving financial correctness, historical transparency and institutional trust.

Every schema decision should reinforce these principles, ensuring that the database remains scalable, maintainable and resilient throughout the platform's lifecycle.
---

# Data Modeling Strategy, Schema Organization, Naming Conventions & Entity Relationships

## Purpose

A well-designed database begins with a consistent data modeling strategy.

This chapter defines how business concepts are translated into persistent data structures while maintaining clarity, consistency and long-term maintainability.

Rather than allowing each module to design tables independently, the platform follows standardized modeling principles that ensure every schema, table and relationship aligns with the overall enterprise architecture.

These standards apply uniformly across every business engine.

---

# Data Modeling Philosophy

The database should model the business rather than the application.

Business concepts should remain recognizable within the persistence model, allowing developers, analysts and business stakeholders to understand stored data without needing implementation knowledge.

The data model should:

- Reflect business terminology.
- Preserve business meaning.
- Minimize ambiguity.
- Support evolution.
- Protect financial integrity.
- Enable efficient querying.

Persistence exists to represent the business—not the user interface or API.

---

# Logical vs Physical Data Model

The platform distinguishes between logical and physical data models.

### Logical Data Model

Represents business concepts and their relationships.

Examples include:

- Student
- Fee Structure
- Invoice
- Payment
- Journal Entry

The logical model is technology independent.

---

### Physical Data Model

Represents how information is stored within the database.

This includes:

- Tables
- Columns
- Indexes
- Constraints
- Data types
- Partitions

The physical model should faithfully implement the logical model without introducing unnecessary complexity.

---

# Normalization Strategy

The platform follows normalization as the default modeling approach.

Objectives include:

- Eliminate unnecessary duplication.
- Improve consistency.
- Reduce update anomalies.
- Simplify maintenance.
- Preserve referential integrity.

Most transactional tables should satisfy Third Normal Form (3NF).

Normalization is preferred unless measurable performance requirements justify denormalization.

---

# Denormalization Guidelines

Denormalization should be used selectively.

Suitable use cases include:

- Reporting
- Dashboard read models
- Materialized views
- Frequently accessed aggregated data
- Analytical workloads

Denormalized structures must never become the primary source of business truth.

Operational data remains normalized.

---

# Schema Organization

The database should be organized according to business ownership.

Each major domain owns its persistence structures.

Representative schemas include:

Configuration

- Fee structures
- Academic configuration
- Policies

Finance

- Invoices
- Payments
- Ledger

Security

- Users
- Roles
- Audit records

Reporting

- Materialized views
- Read models
- Analytical summaries

Grouping related tables by business capability improves maintainability and ownership.

---

# Module Ownership

Every schema belongs to a bounded context.

Examples include:

Configuration Engine

↓

Configuration Schema

Invoice Engine

↓

Finance Schema

Security Engine

↓

Security Schema

Dashboard Engine

↓

Reporting Schema

No table should have multiple owners.

---

# Table Naming Conventions

Table names should:

- Use lowercase.
- Use snake_case.
- Be descriptive.
- Represent business concepts.
- Avoid abbreviations.

Examples:

```
student

student_fee_assignment

invoice

invoice_item

payment

payment_allocation

journal_entry

journal_entry_line

audit_record
```

Names should remain stable throughout the platform lifecycle.

---

# Column Naming Conventions

Column names should also use snake_case.

Examples include:

```
student_id

invoice_number

payment_status

created_at

updated_at

academic_session_id

due_date
```

Column names should clearly communicate business meaning.

---

# Primary Business Attributes

Business attributes should use descriptive names.

Examples include:

```
invoice_number

receipt_number

journal_number

student_code

employee_code

fee_structure_name
```

Avoid generic names such as:

```
name

code

value

type
```

when more specific terminology is available.

---

# Data Type Strategy

Every column should use the smallest data type capable of representing the business requirement.

Representative guidelines include:

Identifiers

- UUID

Dates

- DATE

Timestamps

- TIMESTAMP WITH TIME ZONE

Financial Amounts

- DECIMAL / NUMERIC

Booleans

- BOOLEAN

Descriptions

- TEXT

Short Labels

- VARCHAR

Data types should represent business semantics rather than storage convenience.

---

# Relationship Modeling

Relationships should mirror business ownership.

Supported relationship types include:

- One-to-One
- One-to-Many
- Many-to-Many

Relationships should always be explicit through foreign keys.

---

# One-to-One Relationships

Suitable when two entities always exist together.

Example:

```
User

↓

User Preference
```

One-to-one relationships should be relatively uncommon.

---

# One-to-Many Relationships

The most common relationship pattern.

Examples:

```
Invoice

↓

Invoice Items
```

```
Payment

↓

Payment Allocations
```

```
Journal Entry

↓

Journal Lines
```

The child entity should reference the parent through a foreign key.

---

# Many-to-Many Relationships

Many-to-many relationships should be implemented through explicit junction tables.

Example:

```
Student

↓

Student Fee Assignment

↓

Fee Structure
```

The junction table becomes a first-class business entity rather than an invisible implementation detail.

---

# Lookup Tables

Reference information should be stored separately.

Representative lookup tables include:

- Currency
- Country
- Academic Term
- Payment Method
- Invoice Status
- Collection Channel

Lookup tables improve consistency and simplify future changes.

---

# Enumerations

Small, stable business classifications may be represented using controlled enumerations where appropriate.

Examples include:

- Payment Status
- Invoice Status
- Journal Status
- User Status

Enumeration values should be documented centrally and version-controlled.

Business-critical enumerations should remain extensible.

---

# Business Identifiers

Business identifiers should be meaningful to users.

Examples include:

```
INV-2027-000154

RCPT-2027-003942

JRN-2027-001824
```

Business identifiers support operations, reporting and communication.

They should never be used as primary keys.

---

# Technical Identifiers

Every persistent entity should have an immutable technical identifier.

Representative strategy:

```
UUID
```

Technical identifiers:

- Never change.
- Never encode business meaning.
- Remain internal to the system.

Business identifiers may evolve while technical identifiers remain stable.

---

# Nullability Guidelines

Columns should only allow NULL when the business truly permits unknown or absent values.

Examples:

Required

- student_id
- invoice_number
- payment_amount

Optional

- cancellation_reason
- refund_reference
- notes

Nullability should reflect business semantics rather than developer convenience.

---

# Referential Integrity

Relationships should be enforced through database constraints.

Foreign keys should guarantee:

- Valid parent references.
- Prevention of orphaned records.
- Controlled deletion behaviour.
- Consistent business relationships.

Referential integrity should not rely solely on application logic.

---

# Cross-Schema Relationships

Relationships across schemas should remain limited and intentional.

Cross-schema references are acceptable when:

- Ownership is explicit.
- Business dependency is unavoidable.
- Referential integrity is preserved.

Modules should never bypass ownership boundaries by directly modifying another schema's data.

---

# Read Models

Operational tables should remain optimized for transactional consistency.

Analytical and reporting requirements should use separate read models.

Representative read models include:

- Daily Collection Summary
- Outstanding Fee Summary
- Revenue by Month
- Student Payment Summary

Read models should be generated from business events rather than direct transactional modifications.

---

# Materialized Views

Frequently accessed aggregated information may be represented using materialized views.

Representative examples include:

- Executive Dashboard Summary
- Collection Trends
- Outstanding Aging
- Revenue Analytics

Materialized views improve reporting performance while preserving transactional integrity.

---

# Cross-Engine Responsibilities

| Capability | Owning Module | Database Responsibility |
|------------|---------------|-------------------------|
| Schema Ownership | Business Engine | ✓ |
| Table Design | Business Engine | ✓ |
| Cross-Module Access | Public Contracts | ✓ |
| Relationship Integrity | Database | ✓ |
| Read Models | Reporting Engine | ✓ |

Database responsibilities should reinforce module ownership and architectural boundaries.

---

# Business Invariants

The data model guarantees:

- Every business entity has a clearly defined owner.
- Transactional data remains normalized by default.
- Relationships are enforced through explicit foreign keys.
- Business identifiers remain separate from technical identifiers.
- Naming conventions remain consistent across the platform.
- Read models never replace transactional sources of truth.
- Physical storage faithfully represents the logical business model.

---

# Business Guarantees

The Data Modeling Strategy, Schema Organization, Naming Conventions and Entity Relationships framework guarantees:

- Every persistent business concept is modeled consistently across the platform using standardized structural principles.
- Logical business models are translated into physical database structures without compromising clarity, ownership or financial integrity.
- Schema organization and naming conventions create a predictable persistence model that simplifies development, maintenance and analytics.
- Relationship modeling preserves referential integrity while respecting bounded-context ownership and module autonomy.
- Normalized transactional storage, supported by specialized read models and materialized views, provides a balanced foundation for both operational correctness and analytical performance.

---

# Design Principles

A well-designed database is understandable before it is optimized.

By adopting consistent modeling rules, explicit ownership, disciplined naming conventions and carefully governed relationships, the platform establishes a persistence architecture that mirrors institutional business processes while remaining resilient to technological evolution.

Every table, column and relationship should communicate business meaning clearly, ensuring that the database remains a reliable, scalable and trustworthy foundation for the School Financial Management Platform.
---

# Primary Keys, Foreign Keys, Constraints, Indexing Strategy & Referential Integrity

## Purpose

A financial platform depends upon accurate relationships, strong integrity guarantees and predictable query performance.

This chapter defines the standards for identifying records, modeling relationships, enforcing database constraints and optimizing data access.

Rather than allowing each table to define its own integrity rules independently, the platform follows a unified strategy that guarantees consistency, scalability and maintainability across every business domain.

These standards apply to all persistent entities within the platform.

---

# Key Management Philosophy

Every persistent entity requires a stable identity.

Keys should:

- Uniquely identify records.
- Never change during the entity lifecycle.
- Support efficient relationships.
- Remain independent of business meaning.
- Scale across distributed systems.

Business identifiers may change over time, but technical identifiers must remain immutable.

---

# Primary Key Strategy

Every table should define exactly one primary key.

The recommended strategy is:

```
UUID
```

Characteristics:

- Globally unique.
- Immutable.
- Independent of business data.
- Suitable for distributed systems.
- Safe for external references.

Primary keys exist solely for system identity and should never encode business information.

---

# UUID Standards

UUIDs should:

- Be generated by the platform.
- Never be reused.
- Never be updated.
- Remain opaque to end users.

Examples:

```
id

student_id

invoice_id

payment_id

journal_entry_id
```

The UUID serves as the canonical identifier throughout the platform.

---

# Business Identifiers

Business identifiers exist alongside technical identifiers.

Examples include:

```
student_code

invoice_number

receipt_number

journal_number

employee_code
```

Business identifiers:

- Must be meaningful.
- May follow configurable numbering policies.
- May contain prefixes.
- May include financial year information.

They support business operations but do not replace primary keys.

---

# Surrogate Keys vs Natural Keys

The platform uses surrogate keys as the default strategy.

### Surrogate Keys

Examples:

- UUID
- Internal identifiers

Advantages:

- Stable
- Technology independent
- Immutable
- Efficient relationships

---

### Natural Keys

Examples:

- PAN Number
- Aadhaar Number
- Student Admission Number
- Government Registration Number

Natural keys:

- May change.
- May contain business meaning.
- May be subject to policy updates.

Natural keys should generally be stored as unique business attributes rather than primary keys.

---

# Composite Keys

Composite primary keys should be avoided unless they represent inseparable business identities.

Suitable examples include:

```
student_id

+

academic_session_id
```

for junction tables where the combination itself defines uniqueness.

Where possible, prefer:

```
UUID

+

Unique Constraint
```

This approach simplifies relationships and future schema evolution.

---

# Foreign Key Strategy

Relationships between entities should always be explicit.

Foreign keys should:

- Reference primary keys.
- Preserve ownership.
- Prevent orphaned records.
- Support referential integrity.

Example:

```
invoice

↓

invoice_item
```

where:

```
invoice_item.invoice_id

↓

invoice.id
```

Every relationship should be traceable through explicit foreign key constraints.

---

# Foreign Key Naming Convention

Foreign key columns should follow a consistent naming pattern.

Examples:

```
student_id

invoice_id

payment_id

fee_structure_id

academic_session_id
```

Names should clearly identify the referenced entity.

---

# Referential Integrity

Referential integrity guarantees that relationships remain valid.

The database should prevent:

- Invalid references.
- Missing parents.
- Orphaned child records.
- Inconsistent ownership.

Integrity should be enforced through database constraints rather than relying solely on application logic.

---

# Cascading Rules

Cascade behavior should be applied cautiously.

Preferred behaviors include:

### RESTRICT

Prevent deletion when dependent records exist.

Suitable for:

- Invoices
- Payments
- Journal Entries

---

### SET NULL

Used only when the relationship is genuinely optional.

Examples:

```
approved_by
```

after user archival.

---

### CASCADE

Suitable only for dependent technical records.

Examples include:

- Temporary tokens
- User sessions
- Cache metadata

Financial records should never be removed through cascading deletes.

---

# Unique Constraints

Unique constraints enforce business uniqueness.

Representative examples include:

```
invoice_number

receipt_number

journal_number

student_code

employee_code
```

Unique constraints protect operational correctness while allowing efficient lookups.

---

# Composite Unique Constraints

Some business rules require uniqueness across multiple attributes.

Examples:

```
student_id

+

academic_session_id
```

or

```
invoice_number

+

academic_year
```

Composite uniqueness should represent genuine business rules rather than implementation convenience.

---

# Check Constraints

Check constraints prevent invalid values from entering the database.

Representative examples include:

Financial Amount

```
amount >= 0
```

Discount Percentage

```
discount_percentage
BETWEEN 0 AND 100
```

Invoice Due Date

```
due_date >= issue_date
```

Business Status

```
status IN (...)
```

Check constraints provide an additional layer of protection beyond application validation.

---

# Default Values

Defaults should represent sensible business assumptions.

Representative examples include:

```
created_at

CURRENT_TIMESTAMP
```

```
is_active

TRUE
```

```
version

1
```

Defaults should not hide missing business decisions.

---

# Nullability Strategy

NULL should indicate genuinely unknown or inapplicable information.

Required fields should remain NOT NULL.

Examples:

Required

- student_id
- invoice_number
- amount

Optional

- cancellation_reason
- remarks
- refund_reference

Nullability should communicate business meaning.

---

# Indexing Philosophy

Indexes improve read performance without changing business behavior.

Every index should exist for a measurable purpose.

Indexes should support:

- Frequent lookups.
- Sorting.
- Filtering.
- Joins.
- Reporting.

Unnecessary indexes increase write overhead and maintenance costs.

---

# Primary Indexes

Every primary key automatically defines a primary index.

Examples:

```
student.id

invoice.id

payment.id
```

These indexes support direct entity retrieval.

---

# Foreign Key Indexes

Foreign key columns should generally be indexed.

Examples:

```
student_id

invoice_id

payment_id

journal_entry_id
```

These indexes significantly improve join performance.

---

# Business Indexes

Frequently queried business attributes should also be indexed.

Representative examples include:

```
invoice_number

receipt_number

student_code

employee_code

transaction_reference
```

Business indexes support operational workflows and customer support activities.

---

# Composite Indexes

Composite indexes should match common query patterns.

Examples:

```
student_id,

academic_session_id
```

```
invoice_status,

due_date
```

```
payment_status,

payment_date
```

Column ordering should reflect the most selective query conditions.

---

# Partial Indexes

Partial indexes improve efficiency for filtered datasets.

Representative examples include:

Outstanding invoices

```
status = 'OUTSTANDING'
```

Active students

```
is_active = TRUE
```

Pending approvals

```
approval_status = 'PENDING'
```

Partial indexes reduce storage and improve targeted query performance.

---

# Covering Indexes

Covering indexes should be considered for frequently executed reporting queries.

These indexes include additional columns required to satisfy queries without additional table lookups.

They should be introduced only after performance analysis.

---

# Query Planning

Indexes should reflect actual business access patterns.

Representative query categories include:

Operational

- Invoice lookup
- Student payment history

Analytical

- Monthly collections
- Revenue trends

Administrative

- Audit history
- User activity

Database optimization should be guided by observed workload rather than assumptions.

---

# Constraint Governance

Every constraint should have a clear business justification.

Constraints should:

- Protect integrity.
- Improve consistency.
- Remain understandable.
- Avoid unnecessary complexity.

Integrity rules should be documented alongside their corresponding business requirements.

---

# Cross-Engine Responsibilities

| Capability | Database | Business Module |
|------------|----------|-----------------|
| Primary Key Definition | ✓ | ✓ |
| Foreign Key Relationships | ✓ | ✓ |
| Constraint Enforcement | ✓ | ✓ |
| Business Validation | ✗ | ✓ |
| Index Optimization | ✓ | ✓ |
| Business Number Generation | ✗ | ✓ |

The database enforces structural integrity, while business modules enforce domain-specific behavior.

---

# Business Invariants

The persistence model guarantees:

- Every entity has exactly one immutable primary key.
- Every business identifier remains separate from technical identity.
- All relationships are enforced through explicit foreign keys.
- Financial records are protected from unsafe cascading deletes.
- Unique constraints preserve business uniqueness.
- Check constraints prevent invalid states.
- Indexes support expected operational and analytical workloads.
- Referential integrity is enforced consistently across every module.

---

# Business Guarantees

The Primary Keys, Foreign Keys, Constraints, Indexing Strategy and Referential Integrity framework guarantees:

- Every persistent record can be uniquely identified, safely related and efficiently queried throughout its lifecycle.
- Structural integrity is enforced at the database level through standardized keys, constraints and referential relationships.
- Business identifiers remain meaningful to users while technical identifiers provide stable, immutable system identity.
- Indexing strategies balance transactional performance with reporting efficiency, supporting both operational and analytical workloads.
- The database preserves consistency, scalability and financial correctness even as data volumes and institutional complexity grow.

---

# Design Principles

Database integrity should be enforced by design rather than by convention.

By standardizing key management, relationship modeling, constraint enforcement and indexing practices, the platform establishes a persistence layer that is resilient, performant and trustworthy.

Every key, constraint and index should exist to reinforce business meaning, protect data quality and enable reliable long-term operation of the School Financial Management Platform.

---

# Transactions, Concurrency Control, Data Consistency, Audit Columns & Immutable Financial Records

## Purpose

Financial systems must guarantee that every business operation produces a consistent and trustworthy result, regardless of concurrent users, system failures or distributed processing.

This chapter defines how the School Financial Management Platform manages transactions, controls concurrent access, preserves data consistency and maintains an immutable financial history.

Rather than relying solely on application logic, the persistence layer establishes standardized mechanisms that protect business integrity under both normal and exceptional operating conditions.

---

# Transaction Philosophy

A transaction represents a complete business operation.

Every transaction should satisfy the ACID properties:

- **Atomicity** – all changes succeed or none are applied.
- **Consistency** – business rules and constraints remain valid.
- **Isolation** – concurrent transactions do not interfere incorrectly.
- **Durability** – committed changes survive system failures.

Transactions should represent business boundaries rather than technical implementation details.

---

# Transaction Boundaries

Each business use case should define a clear transaction boundary.

Typical lifecycle:

```
Begin Transaction

↓

Load Aggregate

↓

Validate Business Rules

↓

Apply Domain Changes

↓

Persist Changes

↓

Commit Transaction

↓

Publish Domain Events
```

Domain events must only be published after a successful commit.

---

# Transaction Scope

Transactions should remain:

- Short-lived.
- Focused on a single business use case.
- Free from unnecessary external dependencies.
- Independent of user interaction after initiation.

Long-running workflows should be decomposed into multiple coordinated transactions rather than a single extended transaction.

---

# Transaction Ownership

Every transaction is owned by a single application service.

Responsibilities include:

- Starting the transaction.
- Coordinating repositories.
- Persisting aggregates.
- Committing or rolling back.
- Triggering post-commit processing.

Business entities should never manage transactions directly.

---

# Rollback Strategy

A transaction must be rolled back whenever:

- Business validation fails.
- Referential integrity is violated.
- Database constraints fail.
- Persistence errors occur.
- Unexpected exceptions are encountered.

Rollback restores the database to its pre-transaction state.

---

# Data Consistency

The platform distinguishes between:

### Strong Consistency

Required for:

- Invoice generation.
- Payment recording.
- Ledger posting.
- Refund approval.
- Accounting period closure.

These operations must complete within a single consistent transaction.

---

### Eventual Consistency

Suitable for:

- Dashboard updates.
- Reporting.
- Search indexing.
- Notification delivery.
- Analytical read models.

Eventual consistency enables scalability while preserving transactional correctness.

---

# Concurrency Philosophy

Multiple users may access the same business data simultaneously.

Concurrency control prevents:

- Lost updates.
- Dirty reads.
- Inconsistent balances.
- Duplicate financial actions.
- Conflicting state transitions.

The objective is predictable business behaviour rather than maximum parallelism.

---

# Optimistic Locking

Optimistic locking assumes that conflicts are uncommon.

Each mutable entity should maintain a version number.

Example:

```
version = 5
```

Update flow:

```
Read Entity

↓

Version = 5

↓

Modify Entity

↓

Update WHERE version = 5

↓

Version becomes 6
```

If another transaction has already modified the entity, the update fails and the application resolves the conflict.

Optimistic locking should be the default strategy for most business entities.

---

# Pessimistic Locking

Pessimistic locking reserves data during critical operations.

Suitable examples include:

- End-of-day financial closing.
- Accounting period closure.
- Bulk settlement processing.
- Critical reconciliation workflows.

Locks should be held for the shortest practical duration.

---

# Isolation Levels

Isolation determines how concurrent transactions interact.

Recommended strategy:

### Read Committed

Default for most business operations.

Prevents:

- Dirty reads.

Balances consistency with performance.

---

### Repeatable Read

Suitable for:

- Financial reports.
- Balance verification.
- Reconciliation workflows.

Ensures consistent reads during the transaction.

---

### Serializable

Reserved for exceptional financial operations requiring the highest isolation.

Examples:

- Year-end closing.
- Critical accounting adjustments.

Serializable transactions should be used sparingly because of their higher performance cost.

---

# Lost Update Prevention

Concurrent modifications should never silently overwrite each other.

Protection mechanisms include:

- Optimistic locking.
- Version columns.
- Conditional updates.
- Business conflict detection.

Users should receive meaningful conflict information when simultaneous modifications occur.

---

# Version Columns

Mutable entities should include a version attribute.

Representative column:

```
version INTEGER NOT NULL DEFAULT 1
```

The version increments after every successful modification.

Version columns support:

- Optimistic locking.
- Conflict detection.
- Change tracking.

---

# Immutable Financial Records

Financial history should never be rewritten.

Once committed, records such as:

- Payments.
- Receipts.
- Journal entries.
- Posted invoices.

should remain immutable.

Corrections must be represented through new compensating business records rather than destructive updates.

---

# Correction Strategy

Business corrections should preserve historical accuracy.

Examples:

Invoice correction

↓

Credit Note

↓

Replacement Invoice

Payment correction

↓

Refund

↓

Adjustment Entry

Ledger correction

↓

Reversing Journal

↓

Replacement Journal

Historical records remain visible while new records represent the correction.

---

# Audit Columns

Every persistent table should include standardized audit metadata where applicable.

Recommended columns:

```
created_at

created_by

updated_at

updated_by
```

These columns provide operational traceability without replacing the dedicated audit subsystem.

---

# Timestamp Strategy

Timestamps should:

- Use UTC.
- Store timezone-aware values.
- Be generated consistently.
- Never depend on client clocks.

Representative type:

```
TIMESTAMP WITH TIME ZONE
```

---

# User Attribution

Changes should be attributable to an actor.

Representative values include:

- User ID.
- Service Account.
- Scheduled Job.
- Integration Identity.

Automated processes should remain fully traceable.

---

# Soft Deletes

Business entities that may require historical visibility should support soft deletion where appropriate.

Representative columns:

```
deleted_at

deleted_by
```

Soft deletion should be limited to entities where business recovery or historical visibility is required.

---

# Immutable vs Soft Delete

Not every entity should support soft deletion.

Suitable for soft delete:

- User accounts.
- Configurations.
- Templates.

Unsuitable for soft delete:

- Payments.
- Journal entries.
- Posted invoices.
- Financial transactions.

Financial records should remain permanently preserved.

---

# Temporal Data

Some entities evolve over time.

Representative examples include:

- Fee policies.
- Academic calendars.
- Tax rates.
- Configuration rules.

Temporal validity should be represented explicitly.

Representative columns:

```
effective_from

effective_to
```

Historical records should remain queryable.

---

# Event Publication & Transactions

Domain events should never be published before transaction completion.

Recommended sequence:

```
Begin Transaction

↓

Persist Changes

↓

Commit

↓

Publish Event

↓

Subscribers
```

This guarantees that consumers never observe uncommitted business state.

---

# Cross-Engine Responsibilities

| Capability | Database | Application Layer | Domain Layer |
|------------|----------|-------------------|--------------|
| Transaction Management | ✓ | ✓ | ✗ |
| Business Rules | ✗ | ✗ | ✓ |
| Concurrency Control | ✓ | ✓ | ✗ |
| Version Management | ✓ | ✓ | ✗ |
| Audit Metadata | ✓ | ✓ | ✗ |
| Financial Corrections | ✗ | ✓ | ✓ |

Each layer contributes to consistency while maintaining clear architectural responsibilities.

---

# Business Invariants

The persistence model guarantees:

- Every business transaction executes within a defined transactional boundary.
- Financial operations satisfy ACID principles.
- Concurrent updates cannot silently overwrite committed data.
- Mutable entities support version-based conflict detection.
- Financial records remain immutable after commitment.
- Historical corrections are represented through compensating records rather than destructive updates.
- Standardized audit metadata provides traceability for every persistent entity.
- Domain events are published only after successful transaction completion.

---

# Business Guarantees

The Transactions, Concurrency Control, Data Consistency, Audit Columns and Immutable Financial Records framework guarantees:

- Every financial operation preserves consistency, durability and historical accuracy, even under concurrent workloads.
- Standardized transaction management and concurrency controls prevent data corruption, conflicting updates and unintended state transitions.
- Immutable financial records ensure that institutional history remains complete, transparent and auditable throughout the platform lifecycle.
- Audit metadata and temporal validity provide comprehensive traceability for operational and business changes.
- The persistence layer supports both transactional correctness and scalable event-driven collaboration without compromising financial integrity.

---

# Design Principles

Correctness is the highest priority in financial persistence.

By combining ACID transactions, disciplined concurrency control, immutable financial history and standardized audit metadata, the platform ensures that every committed business operation becomes a reliable and permanent representation of institutional reality.

Every transaction should leave the database in a valid state, every correction should preserve history and every concurrent operation should behave predictably, ensuring long-term trust in the School Financial Management Platform.
---

# Performance Optimization, Partitioning, Archival, Read Models, Materialized Views & Database Scalability

## Purpose

A financial platform must remain responsive and reliable regardless of how much historical data it accumulates.

As institutions continue operating over many academic years, transactional records, audit logs, invoices, payments and ledger entries grow continuously. Without a structured scalability strategy, query performance deteriorates, maintenance becomes difficult and operational workloads begin competing with analytical workloads.

This chapter defines how the School Financial Management Platform maintains predictable performance, manages long-term data growth and separates operational processing from analytical reporting while preserving financial correctness.

---

# Performance Philosophy

Performance should be achieved through sound architecture rather than premature optimization.

The database should:

- Optimize real business workloads.
- Preserve transactional correctness.
- Scale predictably.
- Avoid unnecessary complexity.
- Remain observable.
- Support future growth.

Optimization should always follow measured workload characteristics rather than assumptions.

---

# Performance Objectives

The persistence layer should:

- Support low-latency transactional operations.
- Maintain efficient reporting.
- Minimize locking contention.
- Reduce unnecessary disk I/O.
- Improve query execution efficiency.
- Enable horizontal read scaling.
- Support multi-year institutional growth.

Performance improvements should never compromise data integrity.

---

# Query Optimization Strategy

Query optimization begins with good schema design.

Representative principles include:

- Retrieve only required columns.
- Filter early.
- Avoid unnecessary joins.
- Use appropriate indexes.
- Minimize full table scans.
- Prefer set-based operations.
- Eliminate N+1 query patterns.

Database performance should be evaluated using execution plans rather than intuition.

---

# Workload Classification

Database workloads fall into two broad categories.

### Transactional Workloads (OLTP)

Representative operations include:

- Invoice generation.
- Payment collection.
- Ledger posting.
- Student fee assignment.
- Receipt generation.

These workloads require:

- Low latency.
- Strong consistency.
- Small transactions.
- Frequent writes.

---

### Analytical Workloads (OLAP)

Representative operations include:

- Executive dashboards.
- Revenue trends.
- Collection summaries.
- Aging reports.
- Year-over-year comparisons.

These workloads require:

- Large aggregations.
- Read optimization.
- Historical analysis.

Operational and analytical workloads should remain logically separated.

---

# Hot, Warm & Cold Data

Not all business data is accessed equally.

### Hot Data

Frequently accessed.

Examples:

- Current academic session.
- Active invoices.
- Pending payments.
- Current fee structures.

---

### Warm Data

Occasionally accessed.

Examples:

- Previous academic year.
- Closed invoices.
- Completed payments.

---

### Cold Data

Rarely accessed.

Examples:

- Archived financial years.
- Historical audit logs.
- Legacy reports.

Storage strategies should reflect access frequency.

---

# Table Partitioning

Large transactional tables should support partitioning.

Representative candidates include:

- invoice
- payment
- journal_entry
- audit_record
- payment_allocation

Partitioning improves:

- Query performance.
- Maintenance.
- Backup efficiency.
- Archival.

---

# Partitioning Strategy

Recommended partition keys include:

Time-based

- Academic Year
- Financial Year
- Transaction Date

Business-based

- Institution
- Campus

Time-based partitioning should be the default for financial records.

---

# Partition Lifecycle

Typical lifecycle:

```
Active Partition

↓

Historical Partition

↓

Archive Candidate

↓

Long-Term Archive
```

Older partitions should remain queryable without affecting operational performance.

---

# Archival Philosophy

Archival preserves history while improving operational efficiency.

Archived data should:

- Remain immutable.
- Stay searchable.
- Preserve relationships.
- Maintain auditability.
- Support restoration if required.

Archiving is a storage optimization strategy—not data deletion.

---

# Archival Policy

Representative archival candidates include:

- Closed accounting years.
- Historical invoices.
- Completed reconciliations.
- Expired sessions.
- Historical audit logs.

Archival policies should align with institutional and regulatory retention requirements.

---

# Read Models

Read models optimize information retrieval without affecting transactional storage.

Representative read models include:

- Student Outstanding Balance.
- Daily Collection Summary.
- Revenue by Category.
- Campus Collection Dashboard.
- Payment Trend Summary.

Read models should be regenerated from business events rather than maintained manually.

---

# CQRS Read Models

The platform should separate write models from optimized read models.

```
Business Transaction

↓

Domain Event

↓

Projection

↓

Read Model

↓

Dashboard / Reporting
```

Read models improve reporting performance while preserving normalized transactional storage.

---

# Materialized Views

Frequently requested aggregated information should use materialized views.

Representative examples include:

- Monthly revenue.
- Outstanding aging.
- Collection statistics.
- Invoice summaries.
- Ledger balances.

Materialized views should refresh according to business requirements rather than every transaction.

---

# Refresh Strategy

Representative refresh frequencies include:

Near Real-Time

- Executive dashboard.

Hourly

- Collection summaries.

Daily

- Financial analytics.

Monthly

- Institutional reports.

Refresh intervals should balance freshness with system load.

---

# Read Replicas

High-volume reporting should use dedicated read replicas.

Suitable workloads include:

- Dashboards.
- Reports.
- Search.
- Analytics.

Read replicas should never become the source of transactional writes.

---

# Connection Pooling

Database connections are finite resources.

Connection pools should:

- Limit concurrent connections.
- Reuse existing connections.
- Reduce connection overhead.
- Improve throughput.
- Prevent resource exhaustion.

Connection limits should reflect expected workload characteristics.

---

# Caching Strategy

Caching complements—not replaces—the database.

Suitable cache candidates include:

- Configuration.
- Permissions.
- Academic sessions.
- Lookup tables.
- Dashboard summaries.

Transactional financial records should always originate from the primary database.

---

# Storage Optimization

Storage should remain efficient over the platform lifecycle.

Representative practices include:

- Compression where supported.
- Appropriate data types.
- Partition pruning.
- Index maintenance.
- Vacuum and analyze operations.
- Periodic statistics updates.

Storage optimization should remain transparent to business logic.

---

# Maintenance Operations

Routine maintenance should include:

- Index rebuilding.
- Statistics refresh.
- Partition creation.
- Archive verification.
- Backup validation.
- Storage monitoring.

Maintenance should be automated wherever practical.

---

# Capacity Planning

Database capacity should be monitored continuously.

Representative indicators include:

- Database size.
- Table growth.
- Index growth.
- Query latency.
- Storage utilization.
- Active connections.
- Cache hit ratio.

Capacity planning should be proactive rather than reactive.

---

# Scalability Strategy

The database should scale incrementally.

Representative progression:

Small Institution

↓

Single Database

↓

Growing Institution

↓

Read Replicas

↓

Large Institution

↓

Partitioned Storage

↓

Enterprise Scale

↓

Distributed Infrastructure

Scalability should minimize architectural disruption as institutional needs evolve.

---

# Performance Monitoring

Representative performance metrics include:

Database

- Query latency.
- Lock contention.
- Transaction throughput.
- Deadlocks.

Infrastructure

- CPU utilization.
- Memory usage.
- Disk I/O.
- Network latency.

Business

- Invoice generation time.
- Payment processing latency.
- Dashboard refresh duration.

Monitoring should support continuous optimization.

---

# Cross-Engine Responsibilities

| Capability | Database | Reporting Engine | Business Modules |
|------------|----------|------------------|------------------|
| Transaction Processing | ✓ | ✗ | ✓ |
| Read Models | ✗ | ✓ | ✗ |
| Materialized Views | ✓ | ✓ | ✗ |
| Partition Management | ✓ | ✗ | ✗ |
| Archive Management | ✓ | ✗ | ✓ |
| Dashboard Queries | ✗ | ✓ | ✗ |

Operational processing and analytical reporting remain intentionally separated.

---

# Business Invariants

The persistence model guarantees:

- Operational and analytical workloads remain logically separated.
- Transactional storage remains the authoritative source of business truth.
- Historical data remains queryable after archival.
- Large transactional tables support scalable partitioning.
- Read models are derived from transactional events.
- Materialized views never replace normalized operational data.
- Read replicas remain read-only.
- Performance optimizations never compromise financial correctness.

---

# Business Guarantees

The Performance Optimization, Partitioning, Archival, Read Models, Materialized Views and Database Scalability framework guarantees:

- The database maintains predictable performance as institutional data volumes grow across multiple academic and financial years.
- Transactional operations remain isolated from reporting and analytical workloads through specialized storage and read optimization strategies.
- Partitioning, archival and lifecycle management enable efficient long-term storage without sacrificing accessibility or historical accuracy.
- Read models, materialized views and replicas provide fast analytical access while preserving normalized transactional integrity.
- The persistence layer supports sustainable growth, operational efficiency and enterprise-scale performance without compromising financial correctness or auditability.

---

# Design Principles

Scalability should be an architectural characteristic rather than a future enhancement.

By separating transactional and analytical workloads, managing data through lifecycle-aware storage strategies and continuously monitoring performance, the platform establishes a database architecture capable of supporting long-term institutional growth.

Every optimization should strengthen reliability, maintainability and business correctness, ensuring that performance improvements never come at the expense of data integrity or financial trust.
---

# Migration Strategy, Backup & Recovery, Data Governance, Security, AI Implementation Blueprint & Acceptance Criteria

## Purpose

A database architecture is not complete until it defines how it evolves, how it recovers from failure and how it protects institutional information throughout its lifecycle.

This chapter establishes the governance, operational procedures and implementation guidance required to safely maintain the School Financial Management Platform over many years of continuous development.

Rather than treating the database as a static artifact, the platform considers it a continuously evolving enterprise asset that must support change without compromising financial correctness, historical integrity or operational availability.

---

# Schema Evolution Philosophy

Database schemas should evolve incrementally.

Schema evolution should:

- Preserve existing business data.
- Avoid breaking running applications.
- Remain backward compatible whenever possible.
- Support zero or minimal downtime deployments.
- Maintain referential integrity.
- Preserve audit history.

Schema evolution should be planned rather than improvised.

---

# Migration Strategy

Every database modification should be performed through version-controlled migrations.

Representative migration categories include:

- Table creation.
- Column addition.
- Constraint updates.
- Index creation.
- View modification.
- Materialized view refresh logic.
- Partition management.

Manual production schema changes should be avoided.

---

# Migration Principles

Every migration should be:

- Deterministic.
- Repeatable.
- Idempotent where practical.
- Version-controlled.
- Reviewed.
- Tested before production deployment.

Migration scripts should become part of the platform's permanent source history.

---

# Backward Compatibility

Schema changes should prioritize compatibility.

Preferred sequence:

1. Introduce new schema elements.
2. Deploy compatible application changes.
3. Migrate existing data.
4. Verify production behaviour.
5. Remove deprecated structures only after successful transition.

This phased approach minimizes operational risk.

---

# Rollback Strategy

Not every migration can be reversed safely.

Rollback planning should distinguish between:

### Reversible Changes

Examples:

- New indexes.
- Additional views.
- New nullable columns.

### Irreversible Changes

Examples:

- Data deletion.
- Column removal.
- Data type narrowing.

Irreversible migrations should include verified recovery procedures before deployment.

---

# Data Migration

Business data migrations should preserve:

- Referential integrity.
- Business identifiers.
- Historical timestamps.
- Audit metadata.
- Financial history.

Migration scripts should validate migrated data before completion.

---

# Deployment Strategy

Database deployments should occur alongside application releases using coordinated deployment pipelines.

Recommended sequence:

```
Schema Migration

↓

Compatibility Verification

↓

Application Deployment

↓

Health Checks

↓

Traffic Validation

↓

Post-Deployment Monitoring
```

Database deployments should be observable and reversible where practical.

---

# Backup Philosophy

Backups protect institutional continuity.

A successful backup strategy should guarantee that financial history can be restored after infrastructure failure, operational mistakes or unexpected incidents.

Backups should be considered mandatory operational assets.

---

# Backup Strategy

Representative backup types include:

Full Backup

- Complete database snapshot.

Incremental Backup

- Changes since previous backup.

Transaction Log Backup

- Continuous recovery support.

Configuration Backup

- Database configuration.
- Security policies.
- Migration history.

Different backup types serve complementary recovery objectives.

---

# Backup Verification

Creating backups is insufficient.

Backups should be:

- Verified.
- Periodically restored in non-production environments.
- Checked for completeness.
- Monitored automatically.

Unverified backups should not be considered reliable.

---

# Recovery Objectives

Disaster recovery planning should define measurable objectives.

Representative objectives include:

Recovery Time Objective (RTO)

Maximum acceptable service restoration time.

Recovery Point Objective (RPO)

Maximum acceptable data loss.

Target values should align with institutional operational requirements.

---

# Point-in-Time Recovery

The platform should support restoring the database to a specific moment when infrastructure permits.

Representative scenarios include:

- Accidental deletion.
- Failed deployment.
- Data corruption.
- Operational mistakes.

Point-in-time recovery minimizes data loss while preserving historical consistency.

---

# Disaster Recovery

Recovery planning should include:

- Backup restoration.
- Infrastructure provisioning.
- Data verification.
- Service validation.
- Operational acceptance.

Recovery procedures should be documented and rehearsed regularly.

---

# Data Governance

The platform should maintain clear governance over institutional information.

Governance includes:

- Data ownership.
- Stewardship.
- Classification.
- Retention.
- Access control.
- Compliance.
- Lifecycle management.

Governance responsibilities should remain clearly assigned.

---

# Data Classification

Information should be classified according to sensitivity.

Representative classifications include:

Public

Examples:

- Published fee schedules.

Internal

Examples:

- Operational reports.

Confidential

Examples:

- Student records.
- Payment information.

Restricted

Examples:

- Credentials.
- Encryption secrets.
- Security policies.

Classification determines handling requirements throughout the data lifecycle.

---

# Data Retention

Retention policies should align with:

- Regulatory obligations.
- Institutional policies.
- Financial reporting requirements.
- Audit requirements.

Expired operational data may be archived but should never violate mandatory retention rules.

---

# Database Security

The database should implement layered security controls.

Representative controls include:

- Authentication.
- Authorization.
- Least privilege.
- Encryption.
- Network isolation.
- Audit logging.
- Secrets management.

Security should protect both stored data and operational infrastructure.

---

# Encryption

Sensitive information should remain encrypted throughout its lifecycle.

Encryption should protect:

Data at Rest

- Database storage.
- Backups.
- Archives.

Data in Transit

- Client connections.
- Replication.
- Administrative access.

Key management should remain independent of application logic.

---

# Row-Level Security

Where supported, row-level security should enforce fine-grained access.

Representative examples include:

- Campus-specific visibility.
- Institution isolation.
- Tenant separation.
- Departmental restrictions.

Application authorization and database security should complement one another rather than duplicate responsibilities.

---

# Database Auditing

Database auditing should capture operational events including:

- Schema modifications.
- Administrative access.
- Privileged operations.
- Security events.
- Backup operations.
- Recovery activities.

Database auditing supplements—not replaces—the platform's business audit trail.

---

# Operational Monitoring

Operational monitoring should include:

Database Metrics

- Query latency.
- Active connections.
- Replication health.
- Storage utilization.

Security Metrics

- Failed authentication attempts.
- Privileged access.
- Audit failures.

Operational Metrics

- Backup success.
- Migration duration.
- Recovery validation.

Monitoring should support proactive operational management.

---

# AI Implementation Blueprint

## Architectural Principles

Database implementation should preserve:

- Domain ownership.
- Strong consistency.
- Immutable financial history.
- Normalized transactional storage.
- Event-driven read models.
- Explicit integrity constraints.
- Infrastructure independence.

---

## Recommended Project Structure

```
database/

├── migrations/
├── seeds/
├── schemas/
├── functions/
├── triggers/
├── views/
├── materialized_views/
├── policies/
├── backups/
├── monitoring/
└── documentation/
```

All database artifacts should remain version-controlled.

---

## Migration Organization

Representative structure:

```
migrations/

001_initial_schema

002_configuration

003_fee_management

004_invoice

005_payment

006_reconciliation

007_ledger

008_dashboard

009_security

010_reporting
```

Migration ordering should reflect business dependencies.

---

## Database Objects

Representative persistent objects include:

Tables

Views

Materialized Views

Indexes

Sequences

Functions

Stored Procedures

Triggers

Policies

Constraints

Every object should have a documented business purpose.

---

## Security Implementation

Database security should include:

- Least-privilege roles.
- Separate application accounts.
- Read-only reporting users.
- Encrypted connections.
- Secret rotation.
- Backup encryption.
- Administrative audit logging.

---

## Operational Automation

Automated database operations should include:

- Backup scheduling.
- Statistics refresh.
- Index maintenance.
- Partition management.
- Archive execution.
- Health monitoring.
- Capacity reporting.

Automation reduces operational risk and improves consistency.

---

## Testing Strategy

Database testing should validate:

Unit

- Functions.
- Procedures.
- Constraints.

Integration

- Repository behaviour.
- Transaction correctness.
- Foreign keys.

Performance

- Query execution.
- Index effectiveness.
- Partition pruning.

Recovery

- Backup restoration.
- Disaster recovery procedures.
- Point-in-time recovery.

Security

- Row-level security.
- Privilege enforcement.
- Encryption validation.

Database testing should become part of the continuous integration pipeline.

---

# Acceptance Criteria

The Database Design implementation is considered complete when:

- Every business entity has a clearly defined persistent representation.
- Schemas, tables and relationships follow standardized modeling conventions.
- Primary keys, foreign keys and constraints enforce structural integrity.
- Transactions guarantee financial correctness under concurrent workloads.
- Financial history remains immutable and fully auditable.
- Performance optimization strategies support long-term institutional growth.
- Migration procedures safely evolve the schema without compromising production stability.
- Backup and recovery processes are documented, automated and regularly verified.
- Security controls protect sensitive information throughout its lifecycle.
- AI-assisted implementations consistently follow the architectural standards defined in this document.

---

# Database Architecture Guidance

The Database Design should be treated as the authoritative persistence contract for the School Financial Management Platform.

Engineering teams and AI coding agents should use this document as the primary reference for all persistence-related implementation decisions.

Every database change should reinforce:

- Business ownership.
- Financial correctness.
- Referential integrity.
- Operational resilience.
- Historical transparency.
- Security by default.
- Long-term scalability.
- Enterprise-grade maintainability.

The database is more than a storage mechanism—it is the permanent institutional record of financial activity. Every design decision should preserve its reliability, integrity and trustworthiness for the entire lifecycle of the platform.