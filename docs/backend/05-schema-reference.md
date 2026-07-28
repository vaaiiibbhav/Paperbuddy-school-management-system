# Smart FinTech Solutions

# Backend Engineering Bible

# 05. Schema Reference

> **Version:** 1.0  
> **Status:** Database Schema Reference  
> **Audience:** Database Engineers, Backend Engineers, AI Coding Agents, DevOps Engineers  
> **Priority:** Critical  
> **Applies To:** Entire PostgreSQL Database

---

# Purpose

This document serves as the authoritative reference for every database object within the Smart FinTech Solutions platform.

Unlike the Database Design document, which defines **how databases should be designed**, this document defines **what the database contains**.

It documents every production table, relationship, constraint, index, view, and business entity that forms the backend data model.

This document is the single source of truth for the database schema.

---

# Scope

This document covers:

- Business domains
- Database schemas
- Tables
- Columns
- Relationships
- Constraints
- Indexes
- Views
- Materialized Views
- Enumerations
- Foreign Keys
- Record lifecycle
- Ownership
- Business rules
- Security considerations

Implementation details of RPCs, APIs, Row Level Security, and Edge Functions are documented separately.

---

# Documentation Philosophy

Every database object should be understandable without reading application code.

Every table should answer:

- Why does this table exist?
- Which business domain owns it?
- What problem does it solve?
- Which services use it?
- Which entities depend on it?
- How does data enter and leave the table?
- What rules protect its integrity?

No production table should require reverse engineering to understand.

---

# Database Overview

The Smart FinTech Solutions database is organized into business domains.

```
Authentication

↓

Employee Management

↓

Attendance Management

↓

Financial Operations

↓

Notifications

↓

Administration

↓

Analytics

↓

Artificial Intelligence
```

Each domain owns its own business entities while maintaining explicit relationships with other domains.

---

# Entity Relationship Overview

The database follows a relational architecture.

```
Authentication
        │
        │
        ▼
Employee
        │
        ├──────── Attendance
        │
        ├──────── Departments
        │
        ├──────── Leave
        │
        ├──────── Finance
        │
        ├──────── Notifications
        │
        └──────── Analytics
```

Relationships are always represented using foreign keys.

No implicit relationships are permitted.

---

# Business Domains

The schema is organized into logical business domains.

---

## Authentication

Responsible for:

- User identity
- Login
- Authentication
- Session ownership
- Account management

Example entities:

- Users
- Roles
- Sessions
- Permissions

---

## Employee Management

Responsible for:

- Employee master records
- Organization structure
- Departments
- Managers
- Employment details

---

## Attendance Management

Responsible for:

- Check-in
- Check-out
- Attendance reports
- Attendance sessions
- Working hours
- Attendance history

---

## Financial Operations

Responsible for:

- Payroll
- Expense records
- Financial transactions
- Settlements
- Payment history

---

## Notifications

Responsible for:

- WhatsApp
- Email
- Push notifications
- Notification history
- Delivery tracking

---

## Administration

Responsible for:

- Configuration
- Platform settings
- Feature flags
- System parameters

---

## Analytics

Responsible for:

- Reporting
- KPIs
- Dashboards
- Aggregations
- Business intelligence

---

## Artificial Intelligence

Responsible for:

- AI requests
- AI responses
- Prompt history
- Model outputs
- AI audit records

---

# Standard Table Documentation Template

Every production table must be documented using the following structure.

```
Table Name

Purpose

Business Domain

Owner

Dependencies

Referenced By

Primary Key

Columns

Constraints

Indexes

Relationships

Business Rules

Lifecycle

Read Operations

Write Operations

Update Operations

Delete Strategy

Security Considerations

Notes
```

Every table should follow this template without exception.

---

# Table Ownership

Each table belongs to exactly one business domain.

Ownership determines:

- Business responsibility
- Schema evolution
- Security ownership
- Validation ownership
- API ownership

No table should have multiple business owners.

---

# Table Responsibilities

Each table should model exactly one business entity.

Examples:

- Employee
- Attendance Record
- Department
- Notification
- Transaction

Tables should never combine unrelated business concepts.

---

# Column Documentation Standard

Every column should include the following information.

| Attribute | Description |
|-----------|-------------|
| Name | Column name |
| Data Type | PostgreSQL data type |
| Nullable | Yes / No |
| Default Value | Default expression |
| Constraints | Check, Unique, FK, etc. |
| Description | Business meaning |

Every column should have a documented business purpose.

---

# Relationship Documentation Standard

Every relationship should specify:

- Parent table
- Child table
- Relationship type
- Foreign key
- Delete behavior
- Update behavior
- Business meaning

Relationships should describe both technical implementation and business intent.

---

# Constraint Documentation

Every constraint should include:

- Constraint name
- Constraint type
- Columns involved
- Business reason
- Expected behavior

Constraints exist to preserve business integrity rather than satisfy implementation convenience.

---

# Index Documentation

Every index should document:

- Index name
- Indexed columns
- Index type
- Query patterns supported
- Business justification

Indexes should never exist without a measurable purpose.

---

# View Documentation

Every view should define:

- Purpose
- Source tables
- Intended consumers
- Refresh behavior (if applicable)

Views should simplify read operations while preserving normalized storage.

---

# Materialized View Documentation

Materialized Views should additionally define:

- Refresh strategy
- Refresh frequency
- Data freshness expectations
- Storage considerations

---

# Enumeration Documentation

Every enumeration should define:

- Name
- Allowed values
- Meaning of each value
- Business workflow supported

Enumeration values should remain finite and well documented.

---

# Record Lifecycle

Every major business entity should document its lifecycle.

Example:

```
Created

↓

Validated

↓

Processed

↓

Updated

↓

Archived

↓

Deleted (if permitted)
```

Lifecycle documentation should describe how business data evolves over time.

---

# Business Rules

Each table should document:

- Required validation rules
- State transition rules
- Business constraints
- Ownership rules
- Cross-table dependencies

Business rules should be documented even if implemented elsewhere.

---

# Read and Write Patterns

Each table should document:

## Read Consumers

Examples:

- Dashboard
- Reports
- Mobile Application
- Admin Portal
- Analytics
- AI Services

## Write Consumers

Examples:

- Edge Functions
- RPC Functions
- Administrative Interfaces
- Scheduled Jobs

This documentation helps establish future security policies.

---

# Security Considerations

Every table should document:

- Authentication requirements
- Authorization model
- Row Level Security expectations
- Sensitive columns
- Audit requirements

Security documentation should explain why access is restricted, not merely how.

---

# Dependencies

Each table should explicitly document:

Depends On

```
Employee

↓

Department
```

Referenced By

```
Attendance

↓

Payroll

↓

Reports
```

Dependencies should remain explicit throughout the schema.

---

# Schema Evolution

Schema evolution should preserve:

- Backward compatibility where possible
- Data integrity
- Referential integrity
- Audit history

Schema changes should be implemented through version-controlled migrations only.

---

# Documentation Maintenance

Whenever a database object changes, this document must be updated.

Changes requiring documentation updates include:

- New tables
- New columns
- Removed columns
- Modified constraints
- New indexes
- Relationship changes
- Business rule changes
- Security model changes

The documentation and implementation must remain synchronized.

---

# Future Entity Relationship Diagram

A complete Entity Relationship Diagram (ERD) should be maintained alongside this document.

The ERD should visually represent:

- Tables
- Relationships
- Cardinality
- Foreign keys
- Ownership
- Business domains

The ERD complements this document but does not replace it.

---

# Current Schema

This section documents every production database object.

Each table should follow the standard documentation template defined above.

The schema reference should always reflect the current production database.

Future sections of this document will contain complete documentation for each table as the Smart FinTech Solutions platform evolves.

---

# Schema Engineering Principles

Every schema object should satisfy the following principles.

- Represent one business entity.
- Have a clearly defined owner.
- Be fully documented.
- Maintain explicit relationships.
- Preserve referential integrity.
- Support secure access.
- Remain understandable without reading application code.
- Be maintainable as the platform grows.
- Evolve through controlled migrations.
- Serve as a reliable foundation for all backend services.

This document is the definitive reference for the Smart FinTech Solutions database schema and should remain synchronized with every production database change.