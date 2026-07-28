# Smart FinTech Solutions

# Financial Domain Bible

# Document 00A — Domain Model

| Metadata | Value |
|----------|-------|
| Document ID | 00A |
| Version | 1.0 |
| Status | Draft |
| Audience | Solution Architects, Backend Engineers, Frontend Engineers, AI Coding Agents, QA Engineers |

---

# Purpose

This document defines the business domain of Smart FinTech Solutions.

It establishes a common language for every component of the platform by describing the primary business entities, their responsibilities, relationships, ownership, and lifecycle.

Every engine described in future documents must use the terminology defined here.

This document intentionally avoids implementation details such as database schemas, SQL queries, REST APIs, and framework-specific code. Those are covered in later documents.

---

# Why a Domain Model?

Large financial systems become difficult to maintain when different modules use different meanings for the same business concepts.

For example:

One module may treat an Invoice as a bill.

Another may treat it as a payment.

Another may treat it as an accounting record.

These inconsistencies eventually create implementation bugs, duplicate logic, and poor communication between teams.

To avoid this, every major concept in the platform is defined exactly once.

---

# Domain Philosophy

The platform follows Domain-Driven Design (DDD) principles.

Instead of organizing software around database tables or UI screens, the platform is organized around business concepts.

Every engine owns a specific business capability.

Every capability manipulates well-defined business entities.

Every entity has a single source of truth.

---

# Core Domain Areas

The complete business domain is divided into six major areas.

```

```
School Administration
        │
        ▼
Academic Management
        │
        ▼
Fee Management
        │
        ▼
Billing & Payments
        │
        ▼
Financial Accounting
        │
        ▼
Analytics & Reporting
```

Each area contains independent business entities while collaborating with the others.

---

# Domain Areas

## 1. School Administration

Responsible for identifying the institution and defining its financial environment.

Primary entities include:

- School
- Campus (Future)
- Academic Session
- Financial Year
- User
- Role

---

## 2. Academic Management

Responsible for organizing students.

Primary entities include:

- Class
- Section
- Student
- Parent
- Enrollment

These entities provide the context required for financial operations.

---

## 3. Fee Management

Responsible for defining financial obligations.

Primary entities include:

- Fee Category
- Fee Definition
- Fee Template
- Fee Assignment
- Fee Rule
- Scholarship
- Waiver
- Penalty

This domain determines how much a student should pay.

---

## 4. Billing & Payments

Responsible for converting financial obligations into collectible payments.

Primary entities include:

- Invoice
- Invoice Line
- Payment
- Payment Attempt
- Payment Allocation
- Receipt

This domain manages the complete payment lifecycle.

---

## 5. Financial Accounting

Responsible for maintaining permanent financial history.

Primary entities include:

- Ledger Entry
- Financial Transaction
- Reconciliation Record
- Daily Closing

This domain ensures financial integrity.

---

## 6. Analytics & Reporting

Responsible for transforming financial data into business insights.

Primary entities include:

- Dashboard Widget
- KPI
- Revenue Summary
- Collection Trend
- Defaulter Summary
- Report

This domain never modifies financial records.

It only reads verified business data.

---

# Core Business Entity Principles

Every business entity must satisfy the following principles.

---

## Single Responsibility

Every entity represents exactly one business concept.

Example:

Invoice

Represents a financial demand.

It is NOT responsible for receiving payments.

---

Payment

Represents the transfer of money.

It is NOT responsible for generating invoices.

---

Ledger Entry

Represents permanent financial history.

It is NOT responsible for calculations.

---

## Immutable Business Identity

Every entity must have a permanent business identity.

Example:

Invoice Number

Once generated

Never changes.

---

Receipt Number

Once generated

Never changes.

---

Student Admission Number

Never changes.

---

## Lifecycle Driven

Every entity progresses through a lifecycle.

Example

Invoice

Draft

↓

Generated

↓

Issued

↓

Paid

↓

Closed

Every engine must respect the lifecycle of the entities it owns.

---

## Auditability

Every entity must answer four questions.

Who created it?

When was it created?

Why was it created?

What changed?

Every financial entity must preserve complete historical traceability.

---

## Explainability

Every financial amount stored in the system must be explainable.

Example

₹25,000 Tuition Fee

Reason

Academic Session 2026–27 Tuition Policy

---

₹2,000 Scholarship

Reason

Merit Scholarship Policy

---

₹500 Penalty

Reason

Late Payment Rule

No amount should exist without a traceable business explanation.

---

# Domain Ownership

Each engine owns its respective business entities.

| Engine | Primary Entities |
|---------|------------------|
| Configuration Engine | School, Academic Session, Financial Year |
| Fee Engine | Fee Definition, Fee Category, Fee Template |
| Calculation Engine | Fee Breakdown, Calculation Snapshot |
| Invoice Engine | Invoice, Invoice Line |
| Payment Engine | Payment, Payment Attempt |
| Allocation Engine | Payment Allocation |
| Ledger Engine | Ledger Entry |
| Reconciliation Engine | Reconciliation Record |
| Analytics Engine | KPI, Dashboard, Reports |

Ownership ensures clear responsibilities and prevents duplication of business logic.

---

# Core Business Entities

This section defines the primary entities of the platform. Every engine must use these definitions consistently.

---

# School

## Purpose

The School entity represents the institution that owns and operates the financial platform.

All financial operations belong to exactly one school.

## Responsibilities

- Store institutional information.
- Define the operational identity.
- Provide configuration context for every engine.

## Business Attributes

- School Name
- School Code
- Address
- Contact Details
- Logo
- Currency
- Timezone
- Financial Year
- Active Academic Session

## Business Rules

- Only one active school exists in the platform.
- School identity cannot be deleted after initialization.
- Historical transactions must always reference the same school.

---

# Academic Session

## Purpose

Represents an academic period in which financial operations occur.

Example

2026–2027

## Responsibilities

- Group students.
- Organize invoices.
- Separate fee structures.
- Archive historical financial data.

## Lifecycle

```
Draft
   │
   ▼
Active
   │
   ▼
Completed
   │
   ▼
Archived
```

## Business Rules

Only one academic session may remain Active at any time.

Historical invoices always belong to the academic session in which they were generated.

---

# Student

## Purpose

Represents the financial beneficiary.

Students receive fee assignments, invoices and payment history.

## Responsibilities

- Own financial obligations.
- Receive invoices.
- Maintain outstanding balances.

## Relationships

Student

↓

Fee Assignments

↓

Invoices

↓

Payments

↓

Ledger Entries

## Business Rules

Students cannot directly modify financial records.

Inactive students retain complete financial history.

---

# Parent

## Purpose

Represents the payer responsible for settling student fees.

## Responsibilities

- View invoices.
- Make payments.
- Download receipts.
- Review payment history.

## Business Rules

One parent may be linked with multiple students.

Parents only access financial records belonging to linked students.

---

# Fee Category

## Purpose

Groups similar fee definitions.

Examples

- Tuition
- Transport
- Laboratory
- Examination
- Hostel
- Library
- Activity
- Late Fee

## Business Rules

Categories classify fees but never calculate them.

Categories remain stable across academic sessions.

---

# Fee Definition

## Purpose

Defines a financial obligation.

Examples

Annual Tuition

Transport Fee

Computer Lab Fee

## Responsibilities

Defines

- Name
- Description
- Amount
- Frequency
- Category
- Applicability

## Lifecycle

```
Draft
   │
   ▼
Published
   │
   ▼
Active
   │
   ▼
Retired
```

## Business Rules

Published fee definitions become immutable.

New changes create a new version instead of modifying history.

---

# Fee Template

## Purpose

Bundles multiple fee definitions into reusable packages.

Example

Grade 10 Science Template

Contains

- Tuition
- Lab
- Examination
- Activity

## Responsibilities

Reduce duplication.

Simplify assignments.

Maintain consistency.

---

# Fee Assignment

## Purpose

Associates fee templates or individual fees with students.

Relationship

```
Student

↓

Fee Assignment

↓

Fee Template

↓

Fee Definitions
```

## Business Rules

Assignments are effective only within their configured academic session.

Assignments generate no financial records by themselves.

---

# Calculation Snapshot

## Purpose

Represents the final calculated financial state before invoice generation.

Contains

- Base Fees
- Discounts
- Scholarships
- Penalties
- Outstanding
- Grand Total

Snapshots are immutable.

---

# Invoice

## Purpose

Represents an official financial demand.

Invoices request payment.

Invoices never receive payment directly.

## Lifecycle

```
Draft

↓

Generated

↓

Issued

↓

Partially Paid

↓

Paid

↓

Closed
```

## Responsibilities

- Freeze calculation results.
- Present payable amount.
- Provide payment reference.

## Business Rules

Invoices never recalculate themselves.

Historical invoices remain unchanged even if fee policies change later.

---

# Invoice Line

Represents a single financial component inside an invoice.

Example

| Description | Amount |
|-------------|-------:|
| Tuition Fee | ₹25,000 |
| Transport | ₹8,000 |
| Scholarship | -₹5,000 |
| Penalty | ₹500 |

Each line must explain why it exists.

---

# Payment

## Purpose

Represents the transfer of money from a payer.

Supported Methods

- UPI
- Cash
- Cheque

Future

- Net Banking
- Credit Card
- Debit Card

## Responsibilities

Capture payment information.

Trigger verification.

Generate allocation.

Produce receipts.

## Business Rules

Payments never modify invoices directly.

Payments must always pass through Allocation Engine.

---

# Payment Attempt

## Purpose

Represents an attempt to complete a payment.

Example

Parent clicks Pay.

↓

Gateway Timeout.

↓

Retry.

↓

Success.

All attempts remain auditable.

---

# Payment Allocation

## Purpose

Maps payments to invoices.

Supports

- Partial Payment
- Full Payment
- Overpayment
- Multiple Invoice Allocation

## Business Rules

Allocations never exceed available payment amount.

Every allocation must reference both payment and invoice.

---

# Receipt

## Purpose

Official acknowledgement that payment has been successfully received.

Receipts are immutable.

Receipts always reference

- Payment
- Invoice(s)
- Allocation

---

# Ledger Entry

## Purpose

Permanent financial history.

Every verified financial event generates ledger entries.

Examples

Invoice Generated

Payment Received

Late Fee Applied

Scholarship Granted

Receipt Issued

## Business Rules

Ledger entries are append-only.

Existing entries are never edited.

---

# Reconciliation Record

## Purpose

Represents the verification that financial records remain consistent.

Examples

Gateway vs Payment

Cash Collected vs Cash Recorded

Cheque Cleared vs Payment Status

## Responsibilities

Identify mismatches.

Support manual review.

Provide financial confidence.

---

# Entity Relationships

```
School
   │
   ├─────────────┐
   │             │
Academic Session │
   │             │
   ▼             │
Student ◄────────┘
   │
   ▼
Fee Assignment
   │
   ▼
Fee Template
   │
   ▼
Fee Definition
   │
   ▼
Calculation Snapshot
   │
   ▼
Invoice
   │
   ▼
Payment
   │
   ▼
Payment Allocation
   │
   ▼
Receipt
   │
   ▼
Ledger Entry
   │
   ▼
Reconciliation Record
```

---

# Domain Invariants

The following business rules must always remain true throughout the platform.

- A payment cannot exist without a payer.
- An invoice must originate from a calculation snapshot.
- A receipt cannot exist without a verified payment.
- Ledger entries are immutable.
- Historical invoices never change.
- Every financial amount must be explainable.
- Every financial event must be auditable.
- Every payment must eventually become reconciled or be explicitly marked as unreconciled.

---

# What's Next

The entities defined in this document form the foundation of every subsequent engine.

Future documents will specify:

- How entities are configured.
- How they interact.
- Which engine owns each business process.
- How data flows across the complete financial lifecycle.

