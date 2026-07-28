# Payment Engine

---

# Vision, Purpose & Architecture

## Vision

The Payment Engine is the financial collection system of the platform.

Its primary responsibility is to transform financial obligations into confirmed financial receipts while maintaining complete financial integrity, auditability and traceability.

The engine ensures that every payment received by the institution can be accurately validated, recorded, allocated and reconciled regardless of the payment method, collection channel or financial complexity.

Rather than acting as a simple payment gateway integration, the Payment Engine serves as the authoritative system responsible for the entire payment lifecycle.

---

## Purpose

The Payment Engine exists to manage the complete lifecycle of monetary collections.

Its responsibilities extend beyond accepting payments.

The engine governs:

- Payment initiation
- Payment validation
- Collection
- Authorization
- Capture
- Recording
- Allocation
- Receipt generation
- Settlement tracking
- Refund processing
- Payment history
- Financial events

The engine guarantees that every financial movement is accurately represented and permanently traceable.

---

# Payment Philosophy

Receiving money is not the same as settling a financial obligation.

The platform distinguishes three separate business concepts.

```
Invoice

↓

Financial Obligation

↓

Payment

↓

Money Received

↓

Payment Allocation

↓

Financial Obligation Reduced
```

These concepts remain independent.

A payment may settle:

- One invoice
- Multiple invoices
- Part of an invoice
- Future invoices
- Advance balances

Likewise, an invoice may be settled through:

- One payment
- Multiple payments
- Multiple payment methods
- Credit Notes
- Parent credits

This separation provides flexibility while preserving financial correctness.

---

# Position in Financial Lifecycle

The Payment Engine operates after invoice issuance.

```
Configuration

↓

Fee Definition

↓

Fee Assignment

↓

Fee Calculation

↓

Invoice

↓

Payment Engine

↓

Receipt

↓

Ledger

↓

Reconciliation

↓

Dashboard
```

The Payment Engine never creates financial obligations.

It fulfils existing obligations.

---

# Core Responsibilities

The Payment Engine owns the following business capabilities.

## Payment Collection

Accept and process payments from supported channels.

Examples:

- Online gateway
- UPI
- Credit Card
- Debit Card
- Net Banking
- Cash
- Cheque
- Bank Transfer

---

## Payment Validation

Verify:

- Payment request
- Invoice eligibility
- Currency
- Amount
- Duplicate requests
- Payment status

Invalid requests are rejected before collection begins.

---

## Payment Authorization

Coordinate with external payment providers where authorization is required.

Examples:

- Card authorization
- UPI intent validation
- Gateway approval

Authorization confirms that payment may proceed.

---

## Payment Capture

Record successfully completed payments.

Capture represents confirmed receipt of funds.

Only captured payments become financial records.

---

## Payment Recording

Persist immutable payment information.

Each payment includes:

- Amount
- Currency
- Method
- Timestamp
- Reference
- Channel
- Status
- Audit metadata

Confirmed payments are never modified.

---

## Payment Allocation

Determine how received funds satisfy financial obligations.

Examples:

- Single invoice
- Multiple invoices
- Partial allocation
- Advance balance
- Parent credit

Allocation follows institutional policy.

---

## Receipt Generation

Generate official payment receipts.

Receipts include:

- Receipt Number
- Payment Reference
- Amount
- Method
- Allocation Summary

Receipt generation occurs only after successful payment confirmation.

---

## Settlement Tracking

Track payment completion.

Examples:

- Pending
- Partially Allocated
- Allocated
- Completed
- Refunded

Settlement reflects financial reality.

---

## Refund Processing

Support:

- Full refund
- Partial refund
- Gateway refund
- Offline refund

Refunds create new financial events.

Historical payments remain unchanged.

---

## Financial Event Publication

Notify downstream engines.

Typical events include:

```
PaymentCaptured

↓

PaymentAllocated

↓

ReceiptGenerated

↓

PaymentRefunded
```

Events enable loose coupling between financial components.

---

# Non-Responsibilities

The Payment Engine intentionally does **not** own several business capabilities.

### Invoice Creation

Owned by the Invoice Engine.

---

### Fee Calculation

Owned by the Fee Calculation Engine.

---

### Ledger Posting

Owned by the Financial Ledger Engine.

---

### Dashboard Analytics

Owned by the Dashboard Engine.

---

### Financial Configuration

Owned by the Configuration Engine.

---

### Business Rule Definition

Policies originate from upstream engines.

The Payment Engine executes them.

---

# High-Level Architecture

```
Invoice Engine

↓

Payment Request

↓

Payment Engine

├── Validation
│
├── Collection
│
├── Authorization
│
├── Capture
│
├── Recording
│
├── Allocation
│
├── Receipt Generation
│
└── Event Publication

↓

Ledger Engine

↓

Dashboard Engine
```

Every stage has a single responsibility.

---

# Design Principles

The Payment Engine follows several architectural principles.

## Separation of Collection and Allocation

Receiving money and allocating money are separate business operations.

This enables:

- Advance payments
- Parent credits
- Multi-invoice settlements
- Partial allocations

---

## Immutability

Confirmed payment records are immutable.

Corrections are represented through:

- Refunds
- Reversals
- New allocation events

Financial history is never overwritten.

---

## Event-Driven Collaboration

The Payment Engine communicates through business events rather than direct dependencies.

This allows:

- Loose coupling
- Independent scaling
- Reliable recovery
- Easier integrations

---

## Idempotent Processing

Payment requests may be retried safely.

Duplicate requests never create duplicate financial records.

Every externally initiated payment operation must be idempotent.

---

## Configuration-Driven Behaviour

Business behaviour is determined by institutional configuration.

Examples:

- Accepted payment methods
- Partial payment policy
- Allocation strategy
- Refund approval workflow
- Receipt numbering

Business rules are never hardcoded.

---

## Financial Traceability

Every financial movement must be traceable.

Every payment should answer:

- Who paid?
- What was paid?
- When was it paid?
- How was it paid?
- Which obligations were settled?
- Which receipt was generated?
- Which ledger entries resulted?

---

# Cross-Engine Responsibilities

| Capability | Payment Engine | Invoice Engine | Ledger Engine | Dashboard Engine |
|------------|----------------|----------------|---------------|------------------|
| Create Invoice | ✗ | ✓ | ✗ | ✗ |
| Collect Payment | ✓ | ✗ | ✗ | ✗ |
| Validate Payment | ✓ | ✗ | ✗ | ✗ |
| Allocate Payment | ✓ | ✗ | ✗ | ✗ |
| Generate Receipt | ✓ | ✗ | ✗ | ✗ |
| Record Accounting Entries | ✗ | ✗ | ✓ | ✗ |
| Financial Reporting | ✗ | ✗ | ✗ | ✓ |

Ownership boundaries remain explicit.

---

# Business Guarantees

The Payment Engine guarantees:

- Every confirmed payment is immutable.
- Every payment is fully auditable.
- Payment collection and allocation remain separate.
- Duplicate payment requests are safely handled.
- Refunds preserve financial history.
- Receipts are generated only for confirmed payments.
- Downstream engines receive reliable financial events.
- Financial integrity is preserved across all payment channels.

---

# Design Principles

The Payment Engine serves as the authoritative financial collection service within the platform.

By separating payment collection, validation, recording, allocation and settlement into distinct business capabilities, the platform achieves:

- Strong financial governance.
- Flexible payment workflows.
- Enterprise-grade auditability.
- Reliable gateway integrations.
- Scalable event-driven processing.
- Complete historical traceability.

Every rupee collected by the institution therefore follows a controlled, deterministic and fully auditable lifecycle from payment initiation to final financial settlement.

---

# Payment Domain Model

## Purpose

The Payment Domain Model defines the core business entities managed by the Payment Engine and the relationships between them.

Rather than treating payments as a single database record, the platform models every significant financial concept as an independent business object with its own lifecycle, responsibilities and invariants.

This separation improves:

- Financial traceability
- Auditability
- Flexibility
- Extensibility
- Regulatory compliance

The model establishes a clear ownership boundary between the Payment Engine and other financial engines.

---

# Domain Philosophy

Receiving money is a business process rather than a single event.

The Payment Engine models this process using multiple interconnected entities.

```
Payment

├── Payment Attempt

├── Payment Method

├── Payment Instrument

├── Gateway Transaction

├── Payment Allocation

├── Receipt

├── Refund

└── Settlement Summary
```

Each entity exists for a distinct business purpose.

---

# Aggregate Overview

The Payment aggregate consists of several closely related entities.

```
Payment

├── Payment Attempts

├── Gateway Transactions

├── Payment Allocations

├── Receipts

├── Refunds

└── Audit History
```

The Payment entity acts as the aggregate root.

All modifications occur through the aggregate.

---

# Core Entity — Payment

## Purpose

A Payment represents confirmed receipt of funds from a payer.

It is the central business object of the Payment Engine.

A Payment records:

- Amount received
- Currency
- Payer
- Collection channel
- Payment method
- Confirmation status
- Allocation summary
- Settlement information

A Payment does not directly indicate which invoices have been settled.

That responsibility belongs to Payment Allocations.

---

# Payment Attributes

Recommended attributes include:

| Attribute | Description |
|------------|-------------|
| Payment ID | Internal UUID |
| Payment Reference | Business identifier |
| Amount | Confirmed amount |
| Currency | Payment currency |
| Payment Date | Confirmation timestamp |
| Status | Current payment state |
| Method | Payment method |
| Channel | Collection channel |
| Payer Reference | Parent or sponsor |
| Remarks | Optional notes |

The Payment entity is immutable after confirmation.

---

# Entity — Payment Attempt

## Purpose

Not every payment succeeds.

A Payment Attempt represents an attempt to collect funds.

Examples include:

- Gateway payment attempt
- UPI intent
- Card authorization
- Failed cheque deposit

Every successful Payment originates from exactly one successful Payment Attempt.

---

# Payment Attempt Lifecycle

```
Initiated

↓

Pending

↓

Succeeded

or

Failed

or

Expired
```

Failed attempts remain part of audit history.

---

# Entity — Payment Method

A Payment Method defines how funds are collected.

Examples include:

- UPI
- Credit Card
- Debit Card
- Net Banking
- Cash
- Cheque
- Bank Transfer
- Wallet
- Parent Credit
- Scholarship
- Government Funding

Payment methods are configuration-driven.

---

# Entity — Payment Instrument

A Payment Instrument represents the specific instrument used within a payment method.

Examples:

Payment Method

Card

↓

Instrument

Visa Credit Card

---

Payment Method

Bank Transfer

↓

Instrument

HDFC Account

---

Payment Method

UPI

↓

Instrument

Google Pay UPI ID

Separating methods from instruments improves flexibility.

---

# Entity — Gateway Transaction

Gateway interactions are represented independently.

Typical attributes include:

- Gateway Name
- Transaction ID
- Authorization ID
- Provider Reference
- Gateway Status
- Gateway Response
- Signature Validation
- Processing Time

The Gateway Transaction represents communication with external payment providers.

It is not the financial payment itself.

---

# Entity — Payment Allocation

## Purpose

Payment Allocation determines how received funds satisfy financial obligations.

Examples:

One payment

↓

One invoice

---

One payment

↓

Multiple invoices

---

Multiple payments

↓

One invoice

---

Partial payment

↓

Outstanding balance

Allocations connect Payments to Invoices.

---

# Allocation Attributes

Suggested attributes:

| Attribute | Description |
|------------|-------------|
| Allocation ID | UUID |
| Payment Reference | Source payment |
| Invoice Reference | Target invoice |
| Allocated Amount | Amount applied |
| Allocation Date | Timestamp |
| Allocation Policy | Automatic or manual |

Allocations remain immutable after confirmation.

---

# Entity — Receipt

A Receipt represents official acknowledgement of received funds.

Receipts include:

- Receipt Number
- Payment Reference
- Receipt Date
- Allocation Summary
- Collection Method
- Institution Details

A Receipt is generated only after successful payment confirmation.

Receipts are financial documents separate from Payments.

---

# Entity — Refund

A Refund represents the return of previously collected funds.

Refunds never modify the original payment.

Instead:

```
Payment

↓

Refund
```

Each Refund records:

- Refund Amount
- Refund Reason
- Refund Method
- Refund Status
- Approval Information

Refunds form their own lifecycle.

---

# Entity — Settlement Summary

Settlement Summary provides a consolidated financial view.

Typical attributes:

- Total Collected
- Total Allocated
- Remaining Balance
- Refund Total
- Allocation Count
- Settlement Status

Settlement summaries support reporting without recalculating payment history.

---

# Relationships

The primary relationships are:

```
Invoice

↓

Payment Allocation

↓

Payment

↓

Receipt

↓

Refund
```

Supporting relationships:

```
Payment

↓

Payment Attempt

↓

Gateway Transaction
```

Every relationship preserves financial lineage.

---

# Ownership Boundaries

The Payment Engine owns:

- Payment
- Payment Attempt
- Gateway Transaction
- Payment Allocation
- Receipt
- Refund
- Settlement Summary

The Invoice Engine owns:

- Invoice
- Invoice Line
- Invoice Revision

The Ledger Engine owns:

- Journal Entries
- Ledger Accounts
- Financial Posting

Each engine owns its own aggregate.

---

# Domain Invariants

The following business rules must always hold.

## Payment

- Every confirmed payment has a positive amount.
- Every payment has exactly one currency.
- Every payment has one confirmation timestamp.
- Confirmed payments are immutable.

---

## Payment Attempt

- Every attempt belongs to exactly one payment request.
- Failed attempts never create payments.
- Successful attempts create at most one payment.

---

## Payment Allocation

- Allocated amount must be greater than zero.
- Allocation cannot exceed available payment balance.
- Allocation cannot exceed invoice outstanding unless overpayment policy permits.

---

## Receipt

- Every receipt references one confirmed payment.
- Receipt numbers are unique.
- Receipts are immutable.

---

## Refund

- Refund amount cannot exceed refundable balance.
- Refunds never modify payment history.
- Every refund references one confirmed payment.

---

# Aggregate Boundaries

```
Payment Aggregate

├── Payment

├── Attempts

├── Gateway Transactions

├── Allocations

├── Receipts

└── Refunds
```

Changes affecting these entities occur through the Payment aggregate to maintain consistency.

---

# Business Guarantees

The Payment Domain Model guarantees:

- Payments and allocations remain independent concepts.
- Payment history is immutable.
- Receipts acknowledge payments rather than create them.
- Refunds create new financial events.
- Gateway interactions remain isolated from business logic.
- Financial lineage remains complete.
- Every payment is fully traceable from initiation through settlement.

---

# Design Principles

The Payment Domain Model separates collection, confirmation, allocation, acknowledgement and reversal into distinct business entities.

By treating each financial concept as an independent domain object, the platform achieves:

- Clear ownership boundaries.
- Enterprise-grade auditability.
- Flexible payment workflows.
- Reliable gateway integrations.
- Strong financial integrity.
- Long-term maintainability.

Every payment therefore becomes a complete financial record whose origin, processing, allocation and eventual settlement can be reconstructed with confidence years after the transaction occurred.

---

# Payment Lifecycle & State Machine

## Purpose

The Payment Lifecycle defines every valid state through which a payment progresses, from initiation to final settlement or reversal.

Unlike invoices, which primarily represent financial obligations, payments represent active financial transactions that interact with external systems and therefore require a richer lifecycle.

The lifecycle ensures that:

- Every payment progresses predictably.
- Invalid state transitions are prevented.
- External gateway events are handled consistently.
- Financial integrity is preserved.
- Every state change is fully auditable.

---

# Lifecycle Philosophy

A payment is not created as "successful."

It progresses through a series of business states.

```
Payment Request

↓

Validation

↓

Initiated

↓

Pending

↓

Authorized

↓

Captured

↓

Allocated

↓

Completed
```

Alternative paths include:

```
Failed

Cancelled

Expired

Refunded

Partially Refunded

Disputed (Optional)
```

Every state has clearly defined responsibilities and transition rules.

---

# High-Level State Machine

```
Draft

↓

Initiated

↓

Pending

↓

Authorized

↓

Captured

↓

Allocated

↓

Completed

↓

Refunded
```

Exceptional paths:

```
Initiated

↓

Failed
```

```
Pending

↓

Expired
```

```
Authorized

↓

Cancelled
```

```
Completed

↓

Partially Refunded

↓

Refunded
```

---

# State Definitions

## Draft

### Purpose

A temporary state representing an internally prepared payment request before customer interaction begins.

Typical characteristics:

- Validation not complete.
- No external communication.
- No financial commitment.
- Editable.

Drafts may be discarded without audit implications.

---

## Initiated

### Purpose

The payment request has been accepted and processing has begun.

Typical activities:

- Validate request.
- Generate payment reference.
- Select payment method.
- Create Payment Attempt.

No money has been received.

---

### Allowed Transitions

```
Initiated

↓

Pending

↓

Cancelled

↓

Failed
```

---

## Pending

### Purpose

The payment is awaiting confirmation from an external source.

Examples:

- UPI approval
- Card authorization
- Net banking redirect
- Cheque deposit
- Bank transfer confirmation

Funds have not yet been confirmed.

---

### Characteristics

- Awaiting external response.
- Timeout monitoring enabled.
- Retry rules active.
- Payment still reversible.

---

### Allowed Transitions

```
Pending

↓

Authorized

↓

Captured

↓

Failed

↓

Expired

↓

Cancelled
```

---

## Authorized

### Purpose

The payment provider has reserved the funds but they have not yet been captured.

Common examples:

- Card pre-authorization
- Delayed capture workflows

Authorization does not represent received funds.

---

### Allowed Transitions

```
Authorized

↓

Captured

↓

Cancelled

↓

Expired
```

---

## Captured

### Purpose

Funds have been successfully collected and confirmed.

Captured is the first financially significant state.

Once captured:

- Payment becomes immutable.
- Receipt generation becomes eligible.
- Allocation may begin.
- Ledger events may be published.

---

### Characteristics

- Money received.
- Financial record created.
- Payment cannot be edited.

---

### Allowed Transitions

```
Captured

↓

Allocated

↓

Refunded
```

---

## Allocated

### Purpose

Captured funds have been assigned to one or more financial obligations.

Allocation determines:

- Which invoices were settled.
- Outstanding balances.
- Advance balances.
- Parent credits.

Allocation does not change the payment itself.

---

### Characteristics

- Invoice balances updated.
- Allocation history recorded.
- Settlement summary recalculated.

---

### Allowed Transitions

```
Allocated

↓

Completed

↓

Partially Refunded

↓

Refunded
```

---

## Completed

### Purpose

The payment has been fully processed.

Requirements:

- Funds captured.
- Allocations complete.
- Receipt generated.
- Events published.

Completed represents the normal terminal state.

---

### Characteristics

- Immutable.
- Fully auditable.
- Financially settled.

---

### Allowed Transitions

```
Completed

↓

Partially Refunded

↓

Refunded
```

---

## Failed

### Purpose

The payment could not be completed.

Possible causes:

- Gateway rejection.
- Insufficient funds.
- Invalid account.
- Network failure.
- User cancellation.
- Fraud detection.

---

### Characteristics

- No financial record created.
- Invoice unchanged.
- Payment attempt retained for audit.

---

### Terminal State

Failed payments never transition into successful payments.

A new payment attempt must be initiated.

---

## Cancelled

### Purpose

The payment process was intentionally stopped before successful capture.

Examples:

- Administrator cancellation.
- Parent cancelled payment.
- Authorization revoked.

---

### Characteristics

- No funds collected.
- Invoice unchanged.
- Audit retained.

Cancelled is terminal.

---

## Expired

### Purpose

The payment was not completed within the allowed time window.

Examples:

- UPI timeout.
- Payment link expired.
- Authorization expired.

---

### Characteristics

- No financial impact.
- New payment required.

Expired is terminal.

---

## Partially Refunded

### Purpose

A portion of the captured payment has been returned.

Example

Payment

₹20,000

↓

Refund

₹5,000

↓

Remaining Payment

₹15,000

The original payment remains immutable.

---

### Allowed Transitions

```
Partially Refunded

↓

Refunded
```

---

## Refunded

### Purpose

The captured payment has been completely reversed.

Example

Payment

₹20,000

↓

Refund

₹20,000

↓

Refunded
```

The payment history remains intact.

Refund creates a new financial event.

---

## Disputed (Optional)

### Purpose

An external dispute has been raised.

Examples:

- Card chargeback.
- Fraud investigation.
- Banking dispute.

Disputed payments require manual financial review.

---

# State Transition Matrix

| Current State | Allowed Next States |
|---------------|--------------------|
| Draft | Initiated, Cancelled |
| Initiated | Pending, Failed, Cancelled |
| Pending | Authorized, Captured, Failed, Expired, Cancelled |
| Authorized | Captured, Cancelled, Expired |
| Captured | Allocated, Refunded |
| Allocated | Completed, Partially Refunded, Refunded |
| Completed | Partially Refunded, Refunded |
| Failed | None |
| Cancelled | None |
| Expired | None |
| Partially Refunded | Refunded |
| Refunded | None |
| Disputed | Manual Resolution |

Only listed transitions are valid.

---

# Automatic State Transitions

Certain transitions occur automatically.

Examples:

```
Gateway Success

↓

Captured
```

```
Allocation Completed

↓

Completed
```

```
Gateway Timeout

↓

Expired
```

```
Refund Completed

↓

Refunded
```

No manual intervention is required.

---

# Manual State Transitions

Certain transitions require authorized users.

Examples:

- Cancel Payment
- Approve Refund
- Resolve Dispute
- Retry Expired Payment

Manual transitions require audit records.

---

# Timeout Behaviour

Pending payments are monitored.

Example

```
Pending

↓

15 Minutes

↓

Expired
```

Timeout durations are configuration-driven.

---

# Cross-Engine Interactions

| Payment State | Invoice Engine | Ledger Engine | Dashboard Engine |
|---------------|----------------|---------------|------------------|
| Captured | Settlement Pending | Await Posting | Update Collections |
| Allocated | Outstanding Updated | Journal Posting | Refresh KPIs |
| Completed | Invoice Status Updated | Revenue Recognition | Dashboard Refresh |
| Refunded | Outstanding Recalculated | Reversal Entry | Refund Metrics |

The Payment Engine owns the state transitions.

Other engines react through events.

---

# State Validation Rules

Before every transition, the engine verifies:

- Current state.
- Allowed transition.
- Required approvals.
- Financial consistency.
- Payment references.
- Gateway confirmation.
- User permissions.

Invalid transitions are rejected.

---

# Audit Requirements

Every state transition records:

- Previous State
- New State
- Timestamp
- Actor
- Trigger
- Payment Reference
- Gateway Reference (if applicable)
- Processing Source

State history is immutable.

---

# Business Guarantees

The Payment Lifecycle guarantees:

- Every payment follows a deterministic state machine.
- Invalid transitions are impossible.
- Captured payments are immutable.
- Failed and expired payments never create financial records.
- Refunds preserve payment history.
- Every transition is fully auditable.
- Downstream engines receive reliable payment events.

---

# Design Principles

The Payment Lifecycle separates operational processing from financial confirmation.

By modelling each stage—from initiation through authorization, capture, allocation, completion and refund—as an explicit business state, the platform achieves:

- Predictable payment processing.
- Reliable gateway integration.
- Strong financial governance.
- Safe recovery from failures.
- Clear operational visibility.
- Complete historical traceability.

Every payment therefore progresses through a controlled and deterministic lifecycle that accurately reflects its financial reality while ensuring consistent behaviour across all collection channels.

---

# Payment Collection Pipeline

## Purpose

The Payment Collection Pipeline defines the end-to-end workflow used to transform a payment request into a confirmed financial transaction.

It establishes the processing stages, validation rules, transaction boundaries and integration points that every payment must pass through before funds are considered successfully collected.

Regardless of the collection channel or payment method, every payment follows the same logical pipeline to ensure:

- Financial integrity
- Consistent behaviour
- Reliable auditability
- Deterministic processing
- Safe recovery from failures

---

# Processing Philosophy

Collecting money is a controlled business process rather than a single technical operation.

Each stage has one clearly defined responsibility.

```
Payment Request

↓

Business Validation

↓

Payment Method Resolution

↓

Collection Processing

↓

Authorization

↓

Capture

↓

Payment Recording

↓

Allocation

↓

Receipt Generation

↓

Settlement Update

↓

Event Publication

↓

Processing Complete
```

A payment cannot skip any mandatory stage.

---

# High-Level Processing Flow

```
Parent Initiates Payment

↓

Payment Request Created

↓

Business Validation

↓

Payment Method Selected

↓

Gateway / Offline Processing

↓

Authorization (If Required)

↓

Funds Captured

↓

Payment Persisted

↓

Allocation Engine

↓

Receipt Generated

↓

Settlement Updated

↓

Financial Events Published
```

This workflow remains consistent across all supported payment channels.

---

# Stage 1 — Payment Request

## Purpose

The pipeline begins when a payer initiates a payment.

Typical sources include:

- Parent Portal
- Student Portal
- School Finance Office
- Mobile Application
- ERP
- Public Payment Link
- Third-Party Integration

At this stage no financial transaction has occurred.

---

### Required Information

A payment request should contain:

- Institution
- Payer
- Student
- Amount
- Currency
- Payment Method
- Payment Channel
- Invoice References (if known)
- Idempotency Key

The request becomes the basis for all downstream processing.

---

# Stage 2 — Business Validation

## Purpose

Validate that the payment request is eligible for processing.

Typical validations include:

### Invoice Validation

- Invoice exists.
- Invoice is active.
- Invoice is payable.
- Invoice is not cancelled.

---

### Amount Validation

- Positive amount.
- Valid currency.
- Amount within allowed limits.

---

### Institution Validation

- Institution active.
- Payment collection enabled.
- Collection window open.

---

### Duplicate Request Validation

Verify:

- Existing payment reference.
- Existing idempotency key.
- Existing successful payment.

Duplicate requests must not create duplicate payments.

---

### Permission Validation

Confirm that the payer is authorized to make the payment.

Examples:

- Parent linked to student.
- School operator permissions.
- Sponsor authorization.

---

# Stage 3 — Payment Method Resolution

## Purpose

Determine how the payment will be processed.

Examples:

```
UPI

↓

Gateway Adapter
```

```
Cash

↓

Offline Collection
```

```
Cheque

↓

Cheque Workflow
```

```
Net Banking

↓

Gateway Adapter
```

Business logic remains independent of specific payment providers.

---

# Stage 4 — Collection Processing

## Purpose

Transfer payment processing to the appropriate collection mechanism.

Two broad categories exist.

### Online Collection

Examples:

- UPI
- Credit Card
- Debit Card
- Wallet
- Net Banking

Processing occurs through payment gateways.

---

### Offline Collection

Examples:

- Cash
- Cheque
- Demand Draft
- Bank Deposit

Processing occurs through institutional workflows.

The remaining pipeline remains identical.

---

# Stage 5 — Authorization

## Purpose

Verify that funds may be collected.

Authorization may include:

- Card authorization.
- UPI confirmation.
- Bank approval.
- Payment gateway validation.

Some payment methods bypass this stage.

Example:

Cash payments generally move directly to capture.

---

# Stage 6 — Capture

## Purpose

Confirm that funds have been successfully received.

Capture represents the first financially significant stage.

Successful capture creates:

- Payment
- Payment Attempt
- Gateway Transaction (if applicable)

Failed captures terminate processing.

---

### Capture Rules

Capture requires:

- Successful authorization (where applicable).
- Valid gateway response.
- Matching payment amount.
- Currency validation.
- Fraud checks passed.

Once captured, the payment becomes immutable.

---

# Stage 7 — Payment Recording

## Purpose

Persist the confirmed payment as an immutable financial record.

Typical information includes:

- Payment Reference
- Amount
- Currency
- Method
- Collection Channel
- Capture Timestamp
- Payer
- Institution
- Status

Only confirmed payments are persisted.

No later process may alter these financial facts.

---

# Stage 8 — Payment Allocation

## Purpose

Determine how captured funds satisfy financial obligations.

Possible outcomes include:

```
One Payment

↓

One Invoice
```

---

```
One Payment

↓

Multiple Invoices
```

---

```
Multiple Payments

↓

One Invoice
```

---

```
Payment

↓

Advance Balance
```

Allocation rules are covered in the Allocation Engine chapter.

---

# Stage 9 — Receipt Generation

## Purpose

Generate the official acknowledgement of payment.

A receipt includes:

- Receipt Number
- Payment Reference
- Collection Date
- Allocation Summary
- Institution Details

Receipt generation occurs only after successful capture.

---

# Stage 10 — Settlement Update

## Purpose

Update financial settlement information.

Examples:

- Invoice outstanding reduced.
- Invoice status recalculated.
- Parent balance updated.
- Advance balance updated.
- Settlement summary refreshed.

The Payment Engine owns settlement calculations.

The Invoice Engine owns invoice status.

---

# Stage 11 — Event Publication

## Purpose

Notify downstream systems of completed financial actions.

Typical events include:

```
PaymentCaptured
```

```
PaymentAllocated
```

```
ReceiptGenerated
```

```
SettlementUpdated
```

Consumers include:

- Ledger Engine
- Dashboard Engine
- Notification Engine
- Parent Portal

Events are published only after the transaction commits successfully.

---

# Transaction Boundaries

The pipeline is divided into logical transaction scopes.

### Transaction 1

- Request validation
- Payment Attempt creation

Commit.

---

### Transaction 2

- Capture confirmation
- Payment persistence

Commit.

---

### Transaction 3

- Allocation
- Receipt generation
- Settlement update
- Outbox event creation

Commit.

This separation minimizes lock duration while preserving consistency.

---

# Idempotency Strategy

Every externally initiated payment request must be idempotent.

A recommended idempotency key includes:

```
Institution ID

+

Payment Request Reference

+

Payer ID

+

Invoice Reference (if available)
```

If a duplicate request is received:

- Existing payment is returned.
- No duplicate financial records are created.

---

# Retry Strategy

Retry behaviour depends on the processing stage.

| Stage | Retry Behaviour |
|--------|-----------------|
| Validation | Safe |
| Authorization | Gateway dependent |
| Capture | Idempotent retry |
| Recording | Transaction retry |
| Allocation | Idempotent retry |
| Receipt Generation | Retry if failed |
| Event Publication | Outbox retry |

Retries must never compromise financial integrity.

---

# Failure Handling

Representative failures include:

| Failure | Expected Behaviour |
|----------|--------------------|
| Invalid invoice | Reject request |
| Duplicate request | Return existing payment |
| Gateway timeout | Retry or mark pending |
| Authorization failure | Mark failed |
| Capture failure | No payment recorded |
| Allocation failure | Retry allocation |
| Receipt failure | Retry asynchronously |
| Event publication failure | Process through Outbox |

Every failure is logged and auditable.

---

# Performance Considerations

The pipeline should:

- Minimize synchronous processing.
- Offload non-critical work to background jobs.
- Batch event publication through the Outbox Pattern.
- Use asynchronous receipt delivery.
- Cache payment configuration.
- Avoid long-running database transactions.

Financial correctness always takes precedence over throughput.

---

# Observability

Each pipeline execution should record:

Metrics

- Payment processing time
- Authorization latency
- Capture success rate
- Allocation duration
- Receipt generation time
- Event publication latency

Structured Logs

- Correlation ID
- Payment Reference
- Institution ID
- Student ID
- Payment Method
- Processing Stage
- Outcome

Tracing should span the entire pipeline.

---

# Business Guarantees

The Payment Collection Pipeline guarantees:

- Every payment follows a deterministic processing sequence.
- Business validation occurs before financial processing.
- Captured payments become immutable financial records.
- Allocation occurs only after successful capture.
- Receipts are generated only for confirmed payments.
- Duplicate requests never create duplicate payments.
- Downstream systems receive events only after successful transaction commits.
- Every processing stage is fully auditable.

---

# Design Principles

The Payment Collection Pipeline transforms payment collection into a structured, deterministic workflow with clearly defined responsibilities at every stage.

By separating validation, authorization, capture, recording, allocation and event publication into distinct processing stages, the platform achieves reliable financial processing, resilient failure recovery and enterprise-grade auditability.

This pipeline serves as the operational backbone of the Payment Engine, ensuring that every payment—regardless of channel or complexity—is processed consistently, safely and transparently.

---

# Payment Methods, Instruments & Collection Channels

## Purpose

The Payment Engine must support multiple payment mechanisms while maintaining a consistent financial processing model.

Rather than embedding payment-provider-specific logic throughout the system, the platform separates:

- Payment Method
- Payment Instrument
- Collection Channel
- Payment Provider

Each concept has a distinct business responsibility.

This separation enables new payment options to be introduced with minimal impact on existing business logic.

---

# Design Philosophy

Collecting money involves answering four independent questions:

```
How is the payment being made?

↓

Payment Method

↓

Which specific instrument is being used?

↓

Payment Instrument

↓

Where was the payment initiated?

↓

Collection Channel

↓

Who processes the transaction?

↓

Payment Provider
```

Each layer can evolve independently.

---

# Payment Method

## Purpose

A Payment Method defines the business category through which funds are collected.

It represents the financial mechanism rather than the technology used to process it.

Typical payment methods include:

- UPI
- Credit Card
- Debit Card
- Net Banking
- Wallet
- Bank Transfer
- Cash
- Cheque
- Demand Draft
- Scholarship
- Government Funding
- Corporate Sponsorship
- Parent Credit
- Advance Balance

Payment methods are configured at the institution level.

---

# Online Payment Methods

Online methods require electronic processing.

Typical examples include:

## UPI

Characteristics:

- Real-time
- Immediate confirmation
- QR support
- Intent flow
- Collect requests

Common providers:

- BHIM
- Google Pay
- PhonePe
- Paytm

---

## Credit Card

Supports:

- Authorization
- Capture
- Partial capture
- Refunds
- Chargebacks

---

## Debit Card

Similar processing model to credit cards but follows banking debit rules.

---

## Net Banking

Funds are transferred directly from the payer's bank account.

Typically involves:

- Bank authentication
- Redirect flow
- Gateway callback

---

## Digital Wallet

Examples include:

- Paytm Wallet
- Amazon Pay
- Other approved wallet providers

Wallets generally support:

- Instant confirmation
- Partial payments
- Refunds

---

# Offline Payment Methods

Offline methods require institutional verification.

---

## Cash

Characteristics:

- Immediate confirmation
- No gateway dependency
- Collected at finance office
- Manual verification

Cash collection should always require operator authentication.

---

## Cheque

Processing stages:

```
Cheque Received

↓

Cheque Deposited

↓

Bank Clearance

↓

Payment Confirmed
```

Cheque payments remain pending until bank confirmation.

---

## Demand Draft

Demand Drafts generally provide lower payment risk than personal cheques but still require institutional verification.

---

## Bank Transfer

Examples:

- NEFT
- RTGS
- IMPS
- Direct Account Transfer

Confirmation may occur through:

- Bank integration
- Manual reconciliation
- Uploaded payment advice

---

# Institutional Payment Methods

Educational institutions often receive funds from sources other than parents.

Examples include:

## Scholarship

Funds provided by:

- Government agencies
- Private organizations
- Institutional scholarship programs

Scholarships may fully or partially satisfy financial obligations.

---

## Government Funding

Applicable for:

- Sponsored students
- Welfare schemes
- Education assistance programs

Government funding often follows its own approval workflow.

---

## Corporate Sponsorship

Corporate entities may pay on behalf of students.

Examples include:

- Employee education benefits
- CSR programs
- Employer sponsorship

The sponsor becomes the payer while the student remains the beneficiary.

---

## Parent Credit

A previously collected balance may be reused for future invoices.

Example:

```
Previous Overpayment

₹5,000

↓

Parent Credit

↓

Applied to New Invoice
```

No new money is collected.

---

## Advance Balance

Parents may intentionally maintain an advance balance.

Future invoices consume this balance automatically according to institutional policy.

---

# Payment Instrument

## Purpose

A Payment Instrument identifies the specific source of funds within a payment method.

Examples:

| Payment Method | Payment Instrument |
|---------------|--------------------|
| UPI | Google Pay UPI ID |
| UPI | PhonePe UPI ID |
| Credit Card | Visa ending 1234 |
| Debit Card | RuPay ending 5678 |
| Bank Transfer | HDFC Savings Account |
| Wallet | Amazon Pay Wallet |
| Cash | Finance Office Counter |
| Cheque | Cheque Number |

Payment Instruments provide operational traceability without changing business logic.

---

# Collection Channel

## Purpose

The Collection Channel identifies where the payment originated.

Examples include:

- Parent Portal
- Student Portal
- Mobile App
- Finance Office
- Self-Service Kiosk
- ERP Administration
- Public Payment Link
- REST API
- Third-Party Integration

The same payment method may be used across multiple collection channels.

---

# Payment Provider

## Purpose

A Payment Provider is the external organization responsible for processing electronic payments.

Examples include:

- Razorpay
- Cashfree
- PhonePe Payment Gateway
- Stripe
- PayU

The Payment Engine should communicate with providers through adapter interfaces.

Business logic must remain independent of provider-specific APIs.

---

# Provider Adapter Architecture

```
Payment Engine

↓

Provider Interface

├── Razorpay Adapter

├── Cashfree Adapter

├── Stripe Adapter

├── PhonePe Adapter

└── Future Providers
```

Adding a new provider should require implementing a new adapter rather than modifying existing business logic.

---

# Hybrid Payments

The Payment Engine should support combining multiple payment methods within a single settlement.

Example:

```
Invoice Amount

₹25,000

↓

Parent Credit

₹5,000

↓

UPI

₹10,000

↓

Scholarship

₹10,000

↓

Invoice Fully Settled
```

Each payment component remains independently traceable.

---

# Payment Method Configuration

Institutions should configure:

- Enabled methods
- Enabled providers
- Collection limits
- Minimum payment amount
- Maximum payment amount
- Partial payment support
- Refund eligibility
- Settlement rules
- Processing fees (if applicable)

Configuration should be data-driven rather than hardcoded.

---

# Payment Method Selection Rules

Method availability may depend on:

- Institution configuration
- Academic session
- Invoice type
- Outstanding amount
- Student category
- Collection channel
- Geographic restrictions

The engine evaluates these rules before presenting available payment options.

---

# Validation Rules

Before processing, the engine validates:

- Payment method is enabled.
- Instrument is supported.
- Provider is available.
- Currency is accepted.
- Collection channel is authorized.
- Method-specific limits are satisfied.

Requests failing validation are rejected before financial processing begins.

---

# Extensibility Principles

The architecture should allow new payment methods to be introduced without modifying existing workflows.

Adding a new payment method should require:

1. Defining the method.
2. Configuring institutional policies.
3. Implementing provider integration (if required).
4. Registering validation rules.

No changes should be required in the Payment Collection Pipeline or Allocation Engine.

---

# Cross-Engine Responsibilities

| Capability | Payment Engine | Configuration Engine | Invoice Engine |
|------------|----------------|----------------------|----------------|
| Payment Method Processing | ✓ | ✗ | ✗ |
| Payment Method Configuration | ✗ | ✓ | ✗ |
| Invoice Eligibility | ✗ | ✗ | ✓ |
| Provider Integration | ✓ | ✗ | ✗ |
| Collection Channel Validation | ✓ | ✓ | ✗ |

Each engine owns only its designated responsibility.

---

# Business Guarantees

The Payment Methods architecture guarantees:

- Payment methods remain independent of providers.
- Collection channels do not influence financial correctness.
- New providers can be added without changing business logic.
- Hybrid payments remain fully traceable.
- Offline and online collections follow a common processing model.
- Institutional policies determine available payment options.
- Every payment can be traced to its method, instrument, channel and provider.

---

# Design Principles

The Payment Engine separates business concepts from implementation details by distinguishing payment methods, payment instruments, collection channels and payment providers.

This layered abstraction enables the platform to support diverse collection scenarios—from cash collected at a school counter to real-time UPI transactions and government-funded scholarships—without compromising financial integrity or architectural simplicity.

As payment technologies evolve, the platform can integrate new methods and providers through configuration and adapters while preserving a stable, deterministic financial processing model.

---

# Payment Gateway Integration Architecture

## Purpose

The Payment Gateway Integration Architecture defines how the Payment Engine communicates with external payment providers while preserving financial integrity, system reliability and architectural independence.

Rather than embedding provider-specific logic throughout the platform, the Payment Engine interacts with gateways through a standardized abstraction layer.

This approach enables the platform to:

- Support multiple payment providers.
- Switch providers with minimal effort.
- Handle provider failures safely.
- Maintain consistent business behaviour.
- Ensure deterministic financial processing.

Gateway integrations are implementation details rather than core business logic.

---

# Integration Philosophy

A payment gateway is responsible for processing payment transactions.

The Payment Engine is responsible for managing financial business rules.

These responsibilities remain separate.

```
Parent

↓

Payment Engine

↓

Gateway Interface

↓

Gateway Adapter

↓

External Payment Provider
```

The Payment Engine never depends directly on a specific gateway API.

---

# Gateway Abstraction Layer

The Payment Engine communicates with gateways through a common interface.

```
Payment Engine

↓

Gateway Interface

├── Razorpay Adapter

├── Cashfree Adapter

├── Stripe Adapter

├── PhonePe Adapter

└── Future Providers
```

Each adapter translates generic business requests into provider-specific API calls.

Business services remain unaware of provider implementation details.

---

# Core Responsibilities

The Gateway Integration Layer is responsible for:

- Payment session creation
- Payment authorization
- Payment capture
- Refund requests
- Webhook processing
- Signature verification
- Status synchronization
- Provider error translation

The Gateway Layer must never implement business policies.

---

# Payment Session Creation

For online payments, the gateway typically creates a payment session.

Typical session information includes:

- Payment Reference
- Amount
- Currency
- Customer Details
- Expiration Time
- Callback URL
- Webhook Endpoint

The session represents a temporary interaction with the provider rather than a financial record.

---

# Hosted vs Embedded Checkout

The platform should support multiple checkout models.

### Hosted Checkout

```
Parent Portal

↓

Gateway Hosted Page

↓

Payment Completed

↓

Return Callback
```

Advantages:

- Reduced PCI scope
- Simplified implementation
- Provider-managed UI

---

### Embedded Checkout

```
Parent Portal

↓

Embedded Gateway Component

↓

Payment Completed
```

Advantages:

- Consistent user experience
- Better branding
- Reduced redirection

The Payment Engine remains independent of the checkout model.

---

# Authorization Flow

Some payment methods require authorization before funds are captured.

```
Payment Request

↓

Gateway Authorization

↓

Authorized

↓

Capture
```

Authorization confirms that funds are available but does not yet represent collected money.

---

# Capture Flow

After successful authorization, the provider confirms collection of funds.

```
Authorized

↓

Capture Request

↓

Captured
```

Only successful capture results in the creation of a financial payment record.

---

# Callback Processing

After payment processing, the provider may redirect the user back to the application.

```
Gateway

↓

Browser Redirect

↓

Application Callback
```

Important:

Application callbacks improve user experience but must never be considered authoritative.

Financial confirmation always comes from trusted gateway notifications.

---

# Webhook Processing

## Purpose

Webhooks provide authoritative payment status updates.

```
Gateway

↓

Webhook

↓

Signature Verification

↓

Payment Processing

↓

Business Events
```

Webhooks should drive financial state transitions.

---

# Signature Verification

Every webhook must be verified before processing.

Validation typically includes:

- Digital signature
- Timestamp
- Secret key
- Request integrity

Requests failing verification must be rejected immediately.

---

# Idempotent Webhook Handling

Providers frequently resend webhook events.

Example:

```
Payment Captured

↓

Webhook #1

↓

Webhook #2

↓

Webhook #3
```

The Payment Engine must process the event only once.

Repeated notifications should safely return success without duplicating financial operations.

---

# Event Ordering

Gateway notifications may arrive out of order.

Example:

```
Captured

↓

Authorized
```

instead of

```
Authorized

↓

Captured
```

The Payment Engine validates current payment state before applying updates.

Older events never overwrite newer financial states.

---

# Retry Strategy

Gateway communication is inherently unreliable.

Typical retry scenarios include:

- Network interruption
- Temporary gateway outage
- HTTP timeout
- Internal server error

Retries should follow exponential backoff.

All retries must remain idempotent.

---

# Timeout Handling

Gateway requests may not complete immediately.

Possible outcomes include:

- Successful response
- Timeout
- Unknown status

For unknown outcomes, the engine should:

1. Preserve the current payment state.
2. Schedule status synchronization.
3. Avoid duplicate payment creation.

Financial assumptions must never be made after a timeout.

---

# Payment Status Synchronization

The Payment Engine should periodically reconcile payment status with external providers.

Typical synchronization tasks include:

- Pending payment verification
- Expired session cleanup
- Failed transaction confirmation
- Missing webhook recovery

Synchronization ensures eventual consistency.

---

# Multi-Gateway Support

Institutions may use multiple providers simultaneously.

Example:

```
UPI

↓

PhonePe

Card

↓

Razorpay

International Card

↓

Stripe
```

Gateway selection should be configuration-driven.

Business services should remain unchanged.

---

# Gateway Routing

Routing decisions may depend on:

- Payment method
- Institution
- Currency
- Transaction amount
- Geographic region
- Provider availability

Routing policies belong to the integration layer rather than the business domain.

---

# Provider Failover

If a preferred provider becomes unavailable:

```
Primary Provider

↓

Unavailable

↓

Fallback Provider
```

Failover should occur only before financial processing begins.

Once a transaction has been initiated with a provider, it must continue with that provider until completion or failure.

---

# Error Translation

Every provider exposes different error formats.

Adapters should translate provider-specific responses into standardized business errors.

Examples:

| Provider Error | Business Error |
|----------------|----------------|
| Card Declined | Payment Declined |
| Invalid UPI ID | Invalid Payment Instrument |
| Gateway Timeout | Payment Pending |
| Authentication Failed | Provider Authentication Failure |

The Payment Engine should never expose provider-specific terminology.

---

# Security Controls

Gateway integrations must enforce:

- HTTPS communication
- API authentication
- Secret management
- Signature verification
- Replay attack prevention
- Request validation
- IP allow-listing (where supported)
- Audit logging

Sensitive credentials must never be stored in source code.

---

# Transaction Boundaries

Gateway communication should remain outside long-running database transactions.

Recommended flow:

```
Create Payment Attempt

↓

Commit

↓

Call Gateway

↓

Receive Response

↓

Persist Financial Changes

↓

Commit

↓

Publish Events
```

This minimizes lock duration while improving reliability.

---

# Outbox Integration

After successful payment confirmation:

```
Payment Captured

↓

Database Commit

↓

Outbox Event

↓

Message Broker

↓

Consumer Engines
```

Publishing events only after a successful database commit guarantees consistency between persisted financial records and downstream notifications.

---

# Observability

Gateway integrations should expose operational metrics.

Examples:

Metrics

- Authorization success rate
- Capture success rate
- Webhook processing latency
- Retry count
- Provider availability
- Synchronization duration

Structured Logs

- Payment Reference
- Gateway Name
- Provider Transaction ID
- Request ID
- Processing Stage
- Response Status
- Correlation ID

Tracing should include both internal and external requests.

---

# Cross-Engine Responsibilities

| Capability | Payment Engine | Gateway Adapter | External Provider |
|------------|----------------|-----------------|-------------------|
| Business Validation | ✓ | ✗ | ✗ |
| Payment Authorization | ✓ | ✓ | ✓ |
| Fund Collection | ✗ | ✓ | ✓ |
| Financial Recording | ✓ | ✗ | ✗ |
| Webhook Verification | ✗ | ✓ | ✗ |
| Allocation | ✓ | ✗ | ✗ |
| Receipt Generation | ✓ | ✗ | ✗ |

Each component owns a clearly defined responsibility.

---

# Business Guarantees

The Gateway Integration Architecture guarantees:

- Business logic remains provider-independent.
- Gateway failures never corrupt financial records.
- Duplicate callbacks do not create duplicate payments.
- Webhooks are cryptographically verified before processing.
- Payment state transitions remain deterministic.
- Provider-specific errors are normalized into business errors.
- Financial events are published only after successful persistence.
- Multiple payment providers can coexist without altering core business logic.

---

# Design Principles

The Payment Gateway Integration Architecture isolates external payment providers behind a stable abstraction layer, allowing the Payment Engine to focus exclusively on financial business rules.

By separating provider communication, webhook handling, security validation and event publication from core payment processing, the platform achieves resilience against provider failures, supports seamless integration of multiple gateways and preserves consistent financial behaviour regardless of the underlying payment technology.

This architecture ensures that external system variability never compromises the integrity, auditability or determinism of the institution's financial records.

---

# Payment Allocation Engine

## Purpose

The Payment Allocation Engine is responsible for determining how confirmed payments satisfy outstanding financial obligations.

While the Payment Collection Pipeline records that money has been received, the Allocation Engine determines how that money is distributed across invoices, advance balances, credits and other financial obligations.

This separation enables the platform to support:

- Partial payments
- Multiple invoice settlements
- Multiple payments for a single invoice
- Advance balances
- Parent credits
- Scholarships
- Future invoice settlement

without compromising financial integrity.

---

# Allocation Philosophy

Receiving money does not automatically settle an invoice.

Settlement occurs only after an explicit allocation.

```
Payment

↓

Allocation Engine

↓

Invoice(s)

↓

Outstanding Updated

↓

Settlement Complete
```

A payment represents money.

An allocation represents financial intent.

---

# Why Collection and Allocation Are Separate

Separating collection from allocation provides several business advantages.

Examples include:

```
₹25,000 Payment

↓

Invoice A

₹10,000

↓

Invoice B

₹8,000

↓

Advance Balance

₹7,000
```

or

```
₹8,000 Payment

↓

Invoice

₹20,000

↓

Outstanding

₹12,000
```

The payment remains unchanged.

Only allocations change.

---

# Allocation Lifecycle

Every allocation progresses through a defined lifecycle.

```
Pending

↓

Calculated

↓

Validated

↓

Applied

↓

Completed
```

Exceptional paths include:

```
Rejected

Cancelled

Reversed
```

Each transition is auditable.

---

# Allocation Sources

Allocations may originate from several sources.

Examples:

- Parent payment
- Student payment
- Scholarship
- Government funding
- Parent credit
- Advance balance
- Corporate sponsorship
- Refund reversal

Regardless of the source, all allocations follow the same business rules.

---

# Allocation Targets

Funds may be allocated to:

- One invoice
- Multiple invoices
- Installments
- Advance balance
- Parent wallet
- Institutional credit

Every allocation target represents a financial obligation or approved financial asset.

---

# Automatic Allocation

Automatic allocation follows institution-defined policies.

Typical trigger points include:

- Successful payment capture
- Scheduled allocation jobs
- Manual payment confirmation
- Imported bank payments

Automatic allocation eliminates unnecessary manual intervention.

---

# Manual Allocation

Finance staff may manually allocate payments when required.

Typical scenarios include:

- Parent instructions
- Exceptional cases
- Legacy payment migration
- Bank reconciliation
- Disputed settlements

Manual allocations require audit records and appropriate permissions.

---

# Allocation Strategies

Institutions may configure different allocation policies.

Examples include:

### FIFO (Oldest Invoice First)

```
Invoice A

₹5,000

↓

Invoice B

₹10,000

↓

Invoice C

₹15,000
```

Oldest outstanding obligations are settled first.

---

### Due Date Priority

Invoices approaching or exceeding their due date receive priority.

---

### Academic Priority

Institutions may prioritize:

- Tuition
- Hostel
- Transport
- Examination
- Miscellaneous

Priority order is configuration-driven.

---

### Manual Priority

Finance operators may explicitly specify allocation order.

Manual priorities override automatic rules where authorized.

---

# Partial Allocation

Payments do not need to satisfy an invoice completely.

Example:

```
Invoice

₹20,000

↓

Payment

₹8,000

↓

Outstanding

₹12,000
```

The invoice remains active.

Outstanding balance is recalculated.

---

# Full Allocation

Example:

```
Invoice

₹20,000

↓

Payment

₹20,000

↓

Outstanding

₹0
```

The invoice becomes fully settled.

---

# One Payment → Multiple Invoices

Example:

```
Payment

₹30,000

↓

Invoice A

₹10,000

↓

Invoice B

₹12,000

↓

Invoice C

₹8,000
```

The payment remains a single financial record.

Three allocation records are created.

---

# Multiple Payments → One Invoice

Example:

```
Invoice

₹30,000

↓

Payment 1

₹10,000

↓

Payment 2

₹8,000

↓

Payment 3

₹12,000
```

The invoice becomes fully settled after the final allocation.

---

# Overpayment Handling

Example:

```
Invoice

₹20,000

↓

Payment

₹25,000
```

Institution policy determines the remaining ₹5,000.

Typical options include:

- Advance balance
- Parent credit
- Refund
- Manual review

The platform should never silently discard excess funds.

---

# Underpayment Handling

Example:

```
Invoice

₹20,000

↓

Payment

₹15,000
```

Result:

Outstanding balance

₹5,000

The invoice remains partially settled.

---

# Advance Balance Allocation

Advance balances behave as financial assets owned by the payer.

Example:

```
Advance Balance

₹8,000

↓

New Invoice

₹6,000

↓

Remaining Balance

₹2,000
```

No new payment collection occurs.

Only allocation changes.

---

# Parent Credit Allocation

Credits generated through previous overpayments or approved adjustments may satisfy future invoices.

Credits follow the same allocation rules as standard payments.

---

# Scholarship Allocation

Scholarship allocations differ from parent payments because no money is collected directly from the payer.

Example:

```
Invoice

₹40,000

↓

Scholarship

₹15,000

↓

Parent Payment

₹25,000
```

Multiple allocation sources contribute to settlement.

---

# Allocation Validation

Before an allocation is applied, the engine verifies:

- Payment is confirmed.
- Funds remain available.
- Invoice is active.
- Invoice accepts payments.
- Currency matches.
- Allocation amount is positive.
- Allocation does not violate institutional policy.

Invalid allocations are rejected.

---

# Allocation Reversal

Financial corrections should never modify allocation history.

Instead:

```
Allocation

↓

Allocation Reversal

↓

New Allocation
```

This preserves complete financial lineage.

---

# Allocation Immutability

Applied allocations are immutable.

Corrections require:

- Reversal
- New allocation

Historical allocations are never edited.

---

# Allocation Audit Trail

Every allocation records:

- Allocation ID
- Payment Reference
- Invoice Reference
- Allocation Amount
- Allocation Strategy
- Allocation Source
- Timestamp
- Actor
- Processing Method

The audit trail is permanent.

---

# Allocation Transaction Boundaries

Allocation processing should occur within its own transaction.

Recommended sequence:

```
Validate Allocation

↓

Persist Allocation

↓

Update Settlement Summary

↓

Create Audit Record

↓

Store Outbox Event

↓

Commit

↓

Publish Events
```

This guarantees consistency while minimizing lock duration.

---

# Allocation Events

Successful allocation generates business events.

Typical events include:

```
PaymentAllocated
```

```
InvoiceSettlementUpdated
```

```
OutstandingBalanceChanged
```

```
AllocationCompleted
```

Events are published only after the transaction commits successfully.

---

# Cross-Engine Responsibilities

| Capability | Payment Engine | Invoice Engine | Ledger Engine |
|------------|----------------|----------------|---------------|
| Payment Allocation | ✓ | ✗ | ✗ |
| Outstanding Calculation | ✓ | ✓ (Status View) | ✗ |
| Invoice Status | ✗ | ✓ | ✗ |
| Journal Posting | ✗ | ✗ | ✓ |

The Payment Engine owns allocation logic.

The Invoice Engine reflects settlement state but does not determine allocation behaviour.

---

# Business Invariants

The Allocation Engine guarantees:

- Every allocation references one confirmed payment.
- Every allocation references one valid financial target.
- Allocation amounts are always positive.
- Total allocations never exceed available payment balance unless institutional overpayment policy explicitly permits it.
- Allocation history is immutable.
- Reversals preserve financial lineage.
- Every allocation is fully auditable.

---

# Performance Considerations

The Allocation Engine should:

- Support bulk allocations.
- Process allocations asynchronously where appropriate.
- Batch settlement updates.
- Minimize locking during concurrent allocations.
- Maintain indexed payment and invoice references.

Allocation performance must never compromise financial correctness.

---

# Business Guarantees

The Payment Allocation Engine guarantees:

- Payment collection remains independent from settlement.
- Every allocation is deterministic and reproducible.
- Partial and multi-invoice settlements are fully supported.
- Overpayments and underpayments follow institutional policy.
- Advance balances and parent credits integrate seamlessly.
- Allocation history remains immutable.
- Every financial decision is completely traceable.
- Downstream engines receive consistent settlement events.

---

# Design Principles

The Payment Allocation Engine transforms collected funds into meaningful financial settlements through explicit, policy-driven allocation.

By separating payment collection from allocation, supporting configurable allocation strategies and enforcing immutable financial history, the platform provides the flexibility required for complex educational finance workflows while preserving enterprise-grade auditability, consistency and financial integrity.

Every ₹1 received by the institution is therefore allocated deliberately, transparently and in accordance with institutional policy, ensuring that every settlement can be accurately reconstructed and verified at any point in the future.

---

# Receipt Engine

## Purpose

The Receipt Engine is responsible for generating, managing and distributing official payment acknowledgements for successfully confirmed financial transactions.

While the Payment Engine records the receipt of funds, the Receipt Engine produces the formal financial document that confirms payment has been received by the institution.

Receipts serve multiple purposes:

- Proof of payment
- Parent communication
- Regulatory compliance
- Financial audit
- Operational reconciliation
- Future verification

The Receipt Engine ensures that every receipt accurately represents the underlying payment without altering financial records.

---

# Receipt Philosophy

A payment and a receipt are distinct business concepts.

```
Payment

↓

Money Received

↓

Receipt

↓

Official Acknowledgement
```

A receipt never creates a payment.

A payment always exists before a receipt can be generated.

This separation preserves financial correctness and prevents document generation from influencing accounting records.

---

# Position in Financial Lifecycle

The Receipt Engine operates after successful payment confirmation.

```
Invoice

↓

Payment Collection

↓

Payment Capture

↓

Payment Allocation

↓

Receipt Generation

↓

Ledger Posting

↓

Notification

↓

Dashboard
```

Receipt generation is dependent upon payment confirmation but independent of ledger posting.

---

# Core Responsibilities

The Receipt Engine owns the following capabilities:

- Receipt creation
- Receipt numbering
- Receipt rendering
- Receipt storage
- Receipt distribution
- Receipt verification
- Receipt reprinting
- Receipt audit history

The engine does not own payment processing or financial settlement.

---

# Receipt Domain Model

A Receipt consists of the following logical sections.

```
Receipt

├── Header

├── Institution Details

├── Payer Information

├── Student Information

├── Payment Summary

├── Allocation Summary

├── Verification Information

├── Distribution History

└── Audit Metadata
```

Each section has a clearly defined purpose.

---

# Receipt Lifecycle

A receipt progresses through a simple but controlled lifecycle.

```
Generated

↓

Issued

↓

Delivered

↓

Archived
```

Exceptional states include:

```
Delivery Failed

↓

Retry

↓

Delivered
```

Receipts are never modified after issuance.

---

# Receipt Numbering

Every receipt must have a unique business identifier.

Recommended format:

```
REC-2026-000001
```

Numbering policies should be configurable.

Institutions may configure:

- Prefix
- Financial year
- Campus code
- Branch code
- Running sequence

Receipt numbers are immutable once assigned.

---

# Receipt Header

The header should include:

- Institution name
- Institution logo
- Receipt number
- Receipt date
- Academic session
- Campus (if applicable)

The header provides immediate identification of the issuing institution.

---

# Institution Information

Representative fields include:

- Institution name
- Registered address
- Contact information
- Email
- Phone
- GST/Tax identification (if applicable)

Institution information is sourced from the Configuration Engine.

---

# Student Information

Typical information includes:

- Student name
- Admission number
- Student ID
- Class
- Section
- Academic year

The receipt reflects the student associated with the payment.

---

# Payer Information

Where applicable, include:

- Parent or guardian name
- Sponsor name
- Organization
- Relationship
- Contact details

The payer may differ from the student.

---

# Payment Summary

The receipt should summarize:

- Payment reference
- Payment date
- Payment method
- Payment channel
- Currency
- Amount received

Only confirmed payment information should be displayed.

---

# Allocation Summary

The receipt should explain how the payment was applied.

Examples:

```
Invoice INV-1001

₹12,000

Settled
```

```
Invoice INV-1002

₹8,000

Partially Settled
```

If advance balance or parent credit is created, it should be clearly indicated.

---

# Verification Information

Receipts should support independent verification.

Typical verification information includes:

- Receipt number
- Payment reference
- QR code
- Verification URL
- Digital signature
- Issue timestamp

Verification information enables authenticity checks without exposing sensitive financial data.

---

# Digital Signatures

Institutions may digitally sign receipts.

Digital signatures help ensure:

- Authenticity
- Integrity
- Non-repudiation

The signature validates the document rather than the payment itself.

---

# QR Code Support

Receipts may include QR codes containing:

- Receipt identifier
- Verification link
- Payment reference

QR codes should facilitate verification rather than expose confidential information.

---

# Receipt Templates

Rendering should be template-driven.

Typical templates include:

- Standard receipt
- Scholarship receipt
- Sponsorship receipt
- Advance payment receipt
- Refund receipt

Templates control presentation only.

Financial data remains unchanged.

---

# Localization

The Receipt Engine should support:

- Multiple languages
- Regional date formats
- Currency formatting
- Institution branding

Localization affects presentation only.

---

# Distribution Channels

Receipts may be distributed through multiple channels.

Examples:

- Parent Portal
- Student Portal
- Email
- WhatsApp
- Mobile Application
- Finance Office
- REST API

The same receipt may be delivered through multiple channels.

---

# Distribution Tracking

The engine records every delivery attempt.

Typical information includes:

- Channel
- Delivery time
- Delivery status
- Failure reason
- Retry count

Delivery failures do not invalidate the receipt.

---

# Reprint Policy

Receipts may be reprinted.

A reprint:

- Uses the original receipt number.
- References the original payment.
- Does not create a new financial document.

Reprints are logged for audit purposes.

---

# Receipt Cancellation

Receipts should not normally be cancelled.

If a payment is refunded:

```
Payment

↓

Refund

↓

Refund Receipt
```

The original receipt remains part of the financial history.

Historical receipts are never deleted.

---

# Storage Strategy

Generated receipts should be stored as immutable documents.

Typical storage includes:

- PDF
- HTML representation
- Metadata
- Verification information

Document storage should be independent of payment records.

---

# Cross-Engine Responsibilities

| Capability | Receipt Engine | Payment Engine | Ledger Engine | Notification Engine |
|------------|----------------|----------------|---------------|---------------------|
| Receipt Generation | ✓ | ✗ | ✗ | ✗ |
| Payment Recording | ✗ | ✓ | ✗ | ✗ |
| Allocation | ✗ | ✓ | ✗ | ✗ |
| Accounting Entries | ✗ | ✗ | ✓ | ✗ |
| Receipt Delivery | ✓ | ✗ | ✗ | ✓ |

Each engine owns a clearly defined responsibility.

---

# Audit Requirements

Every receipt operation records:

- Receipt number
- Payment reference
- Generation timestamp
- Distribution history
- Reprint history
- Delivery status
- Operator (if applicable)

Audit information remains immutable.

---

# Business Guarantees

The Receipt Engine guarantees:

- Every receipt references one confirmed payment.
- Receipt numbers remain unique and immutable.
- Receipts never modify financial records.
- Reprints preserve the original receipt identity.
- Distribution failures do not affect payment confirmation.
- Verification information remains consistent.
- Every receipt is fully traceable and auditable.

---

# Design Principles

The Receipt Engine separates financial acknowledgement from financial processing.

By treating receipts as immutable business documents generated after payment confirmation, the platform provides reliable proof of payment while preserving a clear distinction between transactional records and customer-facing documentation.

This architecture enables secure verification, flexible distribution, regulatory compliance and long-term auditability without compromising the integrity of the underlying financial data.

---

# Refund Engine

## Purpose

The Refund Engine is responsible for managing the controlled return of previously collected funds while preserving complete financial integrity, auditability and historical traceability.

A refund does not remove or modify an existing payment.

Instead, it creates a new financial transaction that reverses part or all of the financial impact of the original payment.

The Refund Engine ensures that:

- Refunds follow institutional approval policies.
- Financial history remains immutable.
- Invoice settlement is recalculated correctly.
- Ledger entries remain balanced.
- Every refund is completely auditable.

---

# Refund Philosophy

Refunds are independent financial events.

```
Payment

↓

Funds Received

↓

Refund

↓

Funds Returned
```

The original payment always remains part of the institution's financial history.

Refunds never overwrite historical financial records.

---

# Position in Financial Lifecycle

The Refund Engine operates after payment completion.

```
Invoice

↓

Payment

↓

Allocation

↓

Receipt

↓

Refund Request

↓

Refund Approval

↓

Refund Processing

↓

Settlement Recalculation

↓

Ledger Reversal

↓

Refund Receipt
```

---

# Core Responsibilities

The Refund Engine owns:

- Refund request processing
- Refund approval workflow
- Refund execution
- Partial refund management
- Full refund management
- Allocation reversal coordination
- Refund status tracking
- Refund receipt generation
- Refund audit history

The engine does not own payment collection or invoice creation.

---

# Refund Domain Model

A Refund consists of:

```
Refund

├── Refund Request

├── Original Payment Reference

├── Refund Amount

├── Refund Reason

├── Approval Information

├── Processing Information

├── Refund Receipt

├── Audit History

└── Status
```

Each refund references exactly one confirmed payment.

---

# Refund Lifecycle

Every refund progresses through a controlled lifecycle.

```
Requested

↓

Under Review

↓

Approved

↓

Processing

↓

Completed
```

Exceptional paths include:

```
Rejected

Cancelled

Failed

Expired
```

Every transition is permanently recorded.

---

# Refund Types

The platform supports multiple refund categories.

## Full Refund

The complete payment amount is returned.

Example:

```
Original Payment

₹20,000

↓

Refund

₹20,000

↓

Remaining Refundable Balance

₹0
```

---

## Partial Refund

Only part of the payment is returned.

Example:

```
Original Payment

₹20,000

↓

Refund

₹8,000

↓

Remaining Refundable Balance

₹12,000
```

Multiple partial refunds may occur until the refundable balance reaches zero.

---

# Online Refunds

Online refunds are processed through the original payment provider whenever possible.

Typical flow:

```
Refund Approved

↓

Gateway Refund Request

↓

Gateway Confirmation

↓

Refund Completed
```

The gateway remains responsible for returning funds to the payer.

---

# Offline Refunds

Offline refunds include:

- Cash refund
- Bank transfer
- Cheque
- Demand Draft

Offline refunds require institutional verification before completion.

---

# Refund Approval Workflow

Institutions may require approvals before funds are returned.

Typical workflow:

```
Refund Request

↓

Finance Review

↓

Approval

↓

Processing
```

Approval rules should be configuration-driven.

Examples include:

- Amount thresholds
- User roles
- Refund reason
- Payment age
- Payment method

---

# Refund Reasons

Typical refund reasons include:

- Duplicate payment
- Admission cancellation
- Student withdrawal
- Fee adjustment
- Scholarship approval
- Administrative correction
- Payment processing error

Institutions may configure additional reason codes.

---

# Refund Validation

Before processing a refund, the engine verifies:

- Original payment exists.
- Payment is confirmed.
- Payment is refundable.
- Refund amount is positive.
- Refund amount does not exceed remaining refundable balance.
- Required approvals are complete.
- Refund method is permitted.

Invalid requests are rejected.

---

# Allocation Reversal

Refunding money may require reversing previous allocations.

Example:

```
Payment

↓

Invoice A

Allocated

↓

Refund

↓

Allocation Reversal

↓

Invoice Outstanding Recalculated
```

Allocation reversals create new financial records.

Historical allocations remain unchanged.

---

# Settlement Recalculation

After a refund completes, settlement information must be recalculated.

Possible outcomes include:

- Invoice becomes partially paid.
- Invoice becomes unpaid.
- Parent credit decreases.
- Advance balance decreases.

Settlement reflects financial reality after the refund.

---

# Refund Receipt

Every completed refund should generate an official refund receipt.

Typical information includes:

- Refund number
- Original payment reference
- Refund amount
- Refund date
- Refund reason
- Processing method

Refund receipts are separate financial documents.

---

# Gateway Failure Handling

Gateway refund requests may fail.

Examples include:

- Timeout
- Network failure
- Provider rejection
- Invalid transaction reference

In these situations:

- Refund remains in Processing or Failed state.
- No financial reversal is assumed until confirmation is received.
- Automatic retries may occur according to institutional policy.

---

# Retry Strategy

Retry behaviour should be idempotent.

Examples:

| Failure | Retry Behaviour |
|----------|-----------------|
| Network timeout | Retry |
| Temporary provider outage | Retry |
| Invalid request | Reject |
| Duplicate refund request | Return existing refund |

Retries must never create duplicate refunds.

---

# Refund Audit Trail

Every refund records:

- Refund ID
- Original Payment Reference
- Refund Amount
- Refund Reason
- Approval History
- Processing Method
- Processing Timestamp
- Gateway Reference (if applicable)
- Operator
- Current Status

Audit information is immutable.

---

# Cross-Engine Responsibilities

| Capability | Refund Engine | Payment Engine | Invoice Engine | Ledger Engine |
|------------|---------------|----------------|----------------|---------------|
| Refund Processing | ✓ | ✗ | ✗ | ✗ |
| Payment Recording | ✗ | ✓ | ✗ | ✗ |
| Allocation Reversal | ✓ | ✓ | ✗ | ✗ |
| Invoice Status Recalculation | ✗ | ✓ | ✓ | ✗ |
| Accounting Reversal | ✗ | ✗ | ✗ | ✓ |

Each engine owns its own financial responsibilities.

---

# Business Invariants

The Refund Engine guarantees:

- Every refund references one confirmed payment.
- Refund amounts are always positive.
- Total refunds never exceed the original payment amount.
- Refunds never modify historical payment records.
- Allocation reversals preserve financial lineage.
- Every refund is fully auditable.
- Refund processing follows institutional approval policies.

---

# Performance Considerations

The Refund Engine should:

- Process gateway refunds asynchronously.
- Batch settlement recalculations where appropriate.
- Minimize database locking.
- Retry temporary gateway failures.
- Publish refund events through the Outbox Pattern.

Performance optimizations must never compromise financial correctness.

---

# Refund Events

Successful refunds generate business events.

Typical events include:

```
RefundRequested
```

```
RefundApproved
```

```
RefundProcessed
```

```
AllocationReversed
```

```
SettlementUpdated
```

```
RefundCompleted
```

Downstream systems react to these events after the refund transaction commits successfully.

---

# Business Guarantees

The Refund Engine guarantees:

- Refunds are independent financial transactions.
- Financial history remains immutable.
- Partial and full refunds are fully supported.
- Refund approvals are policy-driven.
- Allocation reversals preserve financial lineage.
- Invoice settlement is recalculated accurately.
- Gateway failures never corrupt financial records.
- Every refund is traceable from request through completion.

---

# Design Principles

The Refund Engine treats the return of funds with the same level of financial rigor as the collection of funds.

By modelling refunds as independent financial events with dedicated lifecycles, approval workflows and immutable audit records, the platform ensures that financial corrections remain transparent, compliant and historically accurate.

This architecture enables institutions to reverse financial transactions safely while preserving trust, accountability and the integrity of every payment ever recorded.

---

# Payment Status, Settlement Tracking & Financial Reconciliation

## Purpose

The Payment Engine is responsible for tracking the financial progression of every payment from collection through settlement while maintaining complete visibility into its current financial state.

This chapter defines how payment status, settlement information and reconciliation references are managed without assuming ownership of accounting or bank reconciliation processes.

The objective is to ensure that every payment has a clear operational status, an accurate financial settlement state and sufficient information for downstream reconciliation and reporting.

---

# Financial Philosophy

A payment progresses through multiple independent dimensions.

```
Payment

↓

Operational Status

↓

Financial Settlement

↓

Bank Settlement

↓

Accounting Reconciliation
```

Each dimension answers a different business question.

| Dimension | Question |
|-----------|----------|
| Payment Status | Has the payment been processed? |
| Financial Settlement | Has the payment been allocated to financial obligations? |
| Bank Settlement | Has the payment provider transferred funds to the institution? |
| Financial Reconciliation | Do all financial records agree? |

These concepts should never be merged.

---

# Settlement Overview

Settlement represents the financial application of collected funds.

```
Payment Captured

↓

Allocation

↓

Outstanding Updated

↓

Settlement Complete
```

Settlement reflects how money has been applied rather than how it was collected.

---

# Payment Status

Payment status reflects operational processing.

Typical statuses include:

- Initiated
- Pending
- Authorized
- Captured
- Allocated
- Completed
- Failed
- Cancelled
- Refunded

Status indicates the current lifecycle stage of the payment.

---

# Financial Settlement Status

Settlement status reflects the financial effect of the payment.

Typical settlement states include:

- Unallocated
- Partially Allocated
- Fully Allocated
- Over Allocated (if policy permits)
- Refunded
- Partially Refunded

Settlement status changes independently of operational payment status.

---

# Settlement Summary

Each payment maintains a settlement summary.

Typical information includes:

- Total Payment Amount
- Total Allocated Amount
- Remaining Available Balance
- Total Refunded Amount
- Settlement Status
- Allocation Count
- Last Allocation Date

Settlement summaries enable fast reporting without recalculating historical allocations.

---

# Outstanding Balance Calculation

Outstanding balances are derived from allocations rather than payments.

Example:

```
Invoice

₹50,000

↓

Allocation 1

₹20,000

↓

Allocation 2

₹15,000

↓

Outstanding

₹15,000
```

Outstanding values should never be manually maintained.

They are calculated from immutable financial events.

---

# Available Payment Balance

A payment may contain unallocated funds.

Example:

```
Payment

₹30,000

↓

Allocated

₹24,000

↓

Available Balance

₹6,000
```

Available balances may later be:

- Allocated to another invoice
- Converted into parent credit
- Retained as advance balance
- Refunded according to institutional policy

---

# Gateway Settlement

Gateway settlement refers to the transfer of funds from the payment provider to the institution's bank account.

Example:

```
Parent Payment

↓

Gateway

↓

Settlement Batch

↓

Institution Bank Account
```

Gateway settlement does not change the financial status of the payment.

It affects treasury and reconciliation activities.

---

# Bank Settlement

Bank settlement confirms that transferred funds have been credited to the institution's account.

Typical information includes:

- Settlement Batch ID
- Settlement Date
- Bank Reference
- Settlement Amount
- Provider Reference

Bank settlement is external to payment allocation.

---

# Financial Reconciliation Reference

The Payment Engine records reconciliation references but does not perform reconciliation.

Representative references include:

- Payment Reference
- Gateway Transaction ID
- Settlement Batch ID
- Bank Transaction Reference
- Receipt Number
- Refund Reference

These identifiers enable downstream reconciliation processes.

---

# Daily Settlement Batches

Payment providers commonly transfer multiple payments together.

Example:

```
Settlement Batch

↓

Payment A

↓

Payment B

↓

Payment C
```

Each payment should reference its settlement batch while remaining independently traceable.

---

# Settlement Exceptions

Examples include:

- Gateway settled incorrect amount
- Missing settlement
- Duplicate settlement
- Delayed settlement
- Settlement reversal

The Payment Engine records these exceptions and publishes relevant events.

Resolution occurs through the Reconciliation Engine.

---

# Allocation Impact on Settlement

Settlement summaries update whenever allocations change.

Examples:

### New Allocation

```
Available Balance

↓

Reduced
```

### Refund

```
Allocated Amount

↓

Reduced

↓

Outstanding Increased
```

Settlement always reflects the latest financial state.

---

# Cross-Engine Collaboration

Settlement tracking requires collaboration between several engines.

```
Payment Engine

↓

Settlement Events

↓

Ledger Engine

↓

Reconciliation Engine

↓

Dashboard Engine
```

Each engine owns a distinct responsibility.

---

# Cross-Engine Responsibilities

| Capability | Payment Engine | Ledger Engine | Reconciliation Engine | Dashboard Engine |
|------------|----------------|---------------|-----------------------|------------------|
| Payment Status | ✓ | ✗ | ✗ | ✗ |
| Settlement Summary | ✓ | ✗ | ✗ | ✓ (Read Model) |
| Accounting Entries | ✗ | ✓ | ✗ | ✗ |
| Bank Reconciliation | ✗ | ✗ | ✓ | ✗ |
| Financial KPIs | ✗ | ✗ | ✗ | ✓ |

Responsibility boundaries must remain explicit.

---

# Settlement Events

Settlement changes generate business events.

Typical events include:

```
PaymentAllocated
```

```
SettlementUpdated
```

```
OutstandingBalanceChanged
```

```
RefundProcessed
```

```
SettlementCompleted
```

Events are published only after successful transaction commits.

---

# Validation Rules

Before updating settlement information, the engine verifies:

- Payment is confirmed.
- Allocation is valid.
- Available balance is sufficient.
- Currency is consistent.
- Settlement calculations remain balanced.

Invalid updates are rejected.

---

# Audit Requirements

Every settlement update records:

- Previous Settlement State
- New Settlement State
- Allocation Reference
- Payment Reference
- Settlement Timestamp
- Triggering Event
- Processing Source

Settlement history is immutable.

---

# Performance Considerations

Settlement tracking should:

- Maintain precomputed settlement summaries.
- Avoid recalculating historical allocations during queries.
- Support bulk settlement updates.
- Index payment and invoice references.
- Batch event publication through the Outbox Pattern.

Performance optimizations must never compromise financial correctness.

---

# Business Invariants

The Payment Engine guarantees:

- Settlement summaries always reflect immutable allocation history.
- Available payment balance is never negative.
- Outstanding balances are derived rather than manually maintained.
- Gateway settlement does not alter financial allocation.
- Bank settlement does not modify payment history.
- Every settlement change is fully auditable.
- Reconciliation references remain permanently associated with the payment.

---

# Business Guarantees

The Payment Status and Settlement Tracking architecture guarantees:

- Operational status and financial settlement remain independent concepts.
- Every payment maintains an accurate settlement summary.
- Gateway settlement is tracked separately from financial settlement.
- Reconciliation references are preserved throughout the payment lifecycle.
- Settlement events are deterministic and reproducible.
- Financial state is always derived from immutable payment and allocation records.
- Downstream engines receive reliable settlement information.
- Every payment can be traced from collection through financial settlement and eventual bank reconciliation.

---

# Design Principles

The Payment Engine separates operational processing, financial settlement, gateway settlement and accounting reconciliation into distinct responsibilities.

By maintaining independent settlement summaries, preserving immutable financial history and publishing reliable settlement events, the platform enables accurate financial reporting, efficient reconciliation and enterprise-grade auditability without introducing tight coupling between operational payment processing and downstream accounting systems.

This architecture ensures that every payment remains financially consistent, operationally transparent and fully traceable from collection to final reconciliation.
---

# Payment Security, Risk Management & Fraud Controls

## Purpose

The Payment Engine processes financial transactions that directly affect institutional revenue, parent accounts and financial reporting.

Consequently, security is not an additional feature but a fundamental architectural requirement.

This chapter defines the controls required to protect payment processing against:

- Unauthorized access
- Payment fraud
- Replay attacks
- Duplicate processing
- Data tampering
- Credential compromise
- Financial manipulation
- Operational misuse

These controls ensure that every payment remains authentic, traceable and trustworthy.

---

# Security Philosophy

Security is enforced throughout the payment lifecycle rather than at a single point.

```
Payment Request

↓

Authentication

↓

Authorization

↓

Business Validation

↓

Gateway Security

↓

Financial Validation

↓

Audit Logging

↓

Monitoring

↓

Fraud Detection
```

Every stage contributes to financial protection.

---

# Core Security Principles

The Payment Engine follows these principles:

- Least privilege
- Zero trust between systems
- Defense in depth
- Immutable financial history
- Explicit authorization
- End-to-end auditability
- Idempotent processing
- Cryptographic verification
- Secure defaults

Security controls should never depend on client-side validation.

---

# Identity & Authentication

Every payment request must originate from an authenticated identity.

Examples include:

- Parent account
- Student account
- Finance operator
- School administrator
- System integration
- Scheduled background job

Authentication establishes identity but does not grant permissions.

---

# Authorization

After authentication, the platform evaluates permissions.

Examples:

Parent

- View own invoices
- Pay own invoices
- Download own receipts

Finance Operator

- Record offline payments
- Allocate payments
- Initiate refunds

Finance Manager

- Approve high-value refunds
- Reverse allocations
- View reconciliation reports

Permissions should be role-based and policy-driven.

---

# Gateway Authentication

Communication with payment providers must use secure authentication.

Typical mechanisms include:

- API Keys
- OAuth Tokens
- Client Certificates
- Mutual TLS (where supported)

Gateway credentials must never be exposed to client applications.

---

# Credential Management

Sensitive credentials should be stored using a secure secret management solution.

Examples include:

- Environment secrets
- Cloud secret manager
- Vault services

Credentials must never:

- Appear in source code
- Be stored in repositories
- Be logged
- Be exposed through APIs

Credential rotation should be supported without application downtime.

---

# Request Validation

Every payment request must be validated before processing.

Validation includes:

- Required fields
- Amount
- Currency
- Invoice reference
- Institution
- Payment method
- Collection channel
- Payer authorization

Requests failing validation are rejected before financial processing begins.

---

# Amount Validation

The engine verifies:

- Positive amount
- Supported precision
- Configured minimum amount
- Configured maximum amount
- Invoice eligibility
- Remaining outstanding amount (unless overpayment policy permits)

Financial assumptions must never rely on client-supplied values.

---

# Currency Validation

Every payment must use an accepted currency.

Validation includes:

- Supported currency
- Currency consistency
- Institution configuration

Mixed-currency allocations should not be permitted unless explicitly supported.

---

# Duplicate Payment Protection

Duplicate requests may occur because of:

- Browser refresh
- Network retry
- Gateway retry
- User impatience
- Mobile reconnection

Protection strategy:

```
Request

↓

Idempotency Key

↓

Existing Transaction?

↓

Yes

↓

Return Existing Result
```

Duplicate requests must never create duplicate financial records.

---

# Replay Attack Prevention

Attackers may attempt to resend previously valid requests.

Protection includes:

- Idempotency keys
- Request timestamps
- Nonces (where applicable)
- Short-lived tokens
- Signature verification

Previously processed requests should never be processed again.

---

# Webhook Security

Webhook endpoints require strict verification.

Processing steps:

```
Receive Webhook

↓

Verify Signature

↓

Validate Timestamp

↓

Check Replay

↓

Verify Provider

↓

Process Event
```

Unsigned or invalid webhooks must be rejected immediately.

---

# Signature Verification

Every provider notification should verify:

- Digital signature
- Secret key
- Request payload integrity
- Timestamp tolerance

Financial state transitions must never occur without successful verification.

---

# Fraud Detection

The platform should evaluate suspicious payment behaviour.

Examples include:

- Multiple failed payment attempts
- Rapid consecutive payments
- Unusual payment amounts
- Repeated refunds
- Excessive manual overrides
- Repeated gateway failures

Suspicious transactions may require additional review.

---

# Operational Risk Controls

Examples include:

- Large payment approval thresholds
- Refund approval thresholds
- Manual allocation review
- High-risk payment flagging
- Operator approval limits

Risk policies should be configuration-driven.

---

# Offline Payment Controls

Offline collections require additional safeguards.

Examples:

Cash

- Operator authentication
- Cash drawer assignment
- Daily reconciliation

Cheque

- Cheque number validation
- Bank verification
- Clearance tracking

Bank Transfer

- Reference verification
- Deposit confirmation

Manual financial actions require enhanced audit logging.

---

# Sensitive Data Protection

Sensitive information should be minimized.

Examples:

Store:

- Gateway transaction ID
- Payment reference
- Last four digits of card (if permitted)

Do not store:

- Full card number
- CVV
- PIN
- Authentication secrets

Sensitive fields should be encrypted where appropriate.

---

# Data Masking

Operational interfaces should mask sensitive information.

Examples:

```
Card

**** **** **** 4821
```

```
UPI

shivam******@okbank
```

Masking reduces exposure while preserving operational usefulness.

---

# Transport Security

All communication must use encrypted transport.

Requirements include:

- HTTPS
- TLS 1.2 or higher
- Strong cipher suites
- Certificate validation

Unencrypted payment traffic must never be accepted.

---

# Rate Limiting

Rate limiting protects against abuse.

Examples:

Parent Portal

- Payment initiation requests per minute

Webhook Endpoint

- Provider-specific limits

Administration APIs

- User-specific request limits

Rate limiting reduces automated attacks without affecting legitimate users.

---

# Financial Integrity Checks

Before confirming a payment, the engine verifies:

- Payment amount
- Currency
- Gateway confirmation
- Invoice eligibility
- Allocation consistency
- Duplicate detection

Every financial confirmation requires multiple independent validations.

---

# Audit Logging

Security-sensitive operations should generate immutable audit records.

Examples include:

- Payment initiation
- Offline payment entry
- Manual allocation
- Refund approval
- Refund rejection
- Credential changes
- Gateway configuration updates

Audit logs must never be editable.

---

# Monitoring & Alerting

Operational monitoring should detect abnormal behaviour.

Representative metrics:

- Failed payment rate
- Gateway timeout rate
- Duplicate payment attempts
- Refund frequency
- Manual override count
- Signature verification failures

Critical anomalies should trigger alerts.

---

# Compliance Considerations

The Payment Engine should be designed to support applicable regulatory and industry requirements.

Examples include:

- PCI DSS (where card payments are supported)
- Data protection regulations
- Institutional audit requirements
- Financial record retention policies

Compliance requirements should influence architecture from the beginning rather than being added later.

---

# Incident Response

Security incidents should follow a controlled workflow.

```
Detection

↓

Classification

↓

Containment

↓

Investigation

↓

Recovery

↓

Post-Incident Review
```

Every incident should produce a documented audit trail and corrective actions.

---

# Cross-Engine Responsibilities

| Capability | Payment Engine | Identity & Access | Gateway Adapter | Audit Engine |
|------------|----------------|-------------------|-----------------|--------------|
| Authentication | ✗ | ✓ | ✗ | ✗ |
| Authorization | ✓ | ✓ | ✗ | ✗ |
| Signature Verification | ✗ | ✗ | ✓ | ✗ |
| Financial Validation | ✓ | ✗ | ✗ | ✗ |
| Audit Recording | ✓ | ✗ | ✗ | ✓ |

Responsibility boundaries remain explicit.

---

# Business Invariants

The Payment Security architecture guarantees:

- Every financial request is authenticated.
- Every financial action is authorized.
- Gateway notifications are cryptographically verified.
- Duplicate requests are safely ignored.
- Financial records are immutable after confirmation.
- Sensitive information is protected.
- Every security-sensitive action is auditable.
- Security policies are configuration-driven wherever possible.

---

# Business Guarantees

The Payment Security, Risk Management & Fraud Controls architecture guarantees:

- Payment processing remains resilient against unauthorized access and common fraud scenarios.
- Security controls are enforced consistently across online and offline payment channels.
- Financial state transitions occur only after successful validation and verification.
- Sensitive payment information is protected throughout its lifecycle.
- Operational risks are mitigated through configurable policies, monitoring and approval workflows.
- Every security-related action is traceable through immutable audit records.
- The Payment Engine can evolve to satisfy changing regulatory and industry security requirements without altering its core financial processing model.

---

# Design Principles

The Payment Engine treats security as an integral component of financial processing rather than a separate operational concern.

By combining strong authentication, policy-driven authorization, cryptographic verification, immutable audit trails, fraud detection and operational monitoring, the platform establishes a layered security model that protects institutional revenue while preserving trust, compliance and long-term financial integrity.

Every payment is therefore processed within a secure, observable and policy-governed environment where financial correctness and security are inseparable.

---

# Real-World Payment Scenarios & Edge Cases

## Purpose

Enterprise payment systems must remain financially correct even when external systems behave unpredictably.

Payment providers may retry requests, users may refresh pages, banks may delay settlements and multiple operators may attempt conflicting actions simultaneously.

The objective of this chapter is to define deterministic behaviour for these situations so that financial correctness is preserved under all operating conditions.

The Payment Engine should never rely on ideal execution paths.

---

# Design Philosophy

Unexpected situations are inevitable.

The platform therefore follows three principles:

- Never lose money.
- Never duplicate money.
- Never lose financial history.

Whenever uncertainty exists, the system should preserve the current financial state and wait for authoritative confirmation rather than making assumptions.

---

# Category 1 — Duplicate Requests

## Scenario 1 — Parent Refreshes Payment Page

Sequence

```
Payment Request

↓

Gateway Redirect

↓

Browser Refresh

↓

Second Payment Request
```

Expected Behaviour

- Idempotency key is evaluated.
- Existing payment attempt is returned.
- No duplicate payment is created.
- User resumes the original payment flow.

---

## Scenario 2 — Mobile Application Retries Automatically

Cause

Poor network connectivity causes the application to resend the same request.

Expected Behaviour

- Existing payment attempt is reused.
- Financial processing occurs only once.
- Duplicate audit entries are avoided.

---

## Scenario 3 — Gateway Retries Capture Request

Cause

Gateway retries due to network timeout.

Expected Behaviour

- Payment reference already exists.
- Existing captured payment is returned.
- No second payment record is created.

---

# Category 2 — Webhook & Callback Ordering

## Scenario 4 — Callback Arrives Before Webhook

Sequence

```
Gateway Success

↓

Browser Callback

↓

Webhook Delayed
```

Expected Behaviour

- Callback updates only the user experience.
- Payment remains Pending.
- Financial confirmation waits for webhook.

The callback is informative rather than authoritative.

---

## Scenario 5 — Webhook Arrives Before Callback

Expected Behaviour

- Payment is confirmed.
- Receipt generated.
- Allocation completed.

When the callback arrives later, it simply displays the already confirmed payment.

---

## Scenario 6 — Duplicate Webhooks

Sequence

```
Webhook

↓

Retry

↓

Retry

↓

Retry
```

Expected Behaviour

- Signature verified.
- Idempotency validated.
- Event processed once.
- Remaining requests acknowledged without repeating financial operations.

---

## Scenario 7 — Webhooks Arrive Out of Order

Example

```
Captured

↓

Authorized
```

Expected Behaviour

- Current payment state evaluated.
- Older lifecycle event ignored.
- Payment remains Captured.

Financial state never regresses.

---

# Category 3 — Gateway Failures

## Scenario 8 — Gateway Timeout

Sequence

```
Capture Request

↓

Timeout

↓

Unknown Result
```

Expected Behaviour

- Payment remains Pending.
- Status synchronization scheduled.
- No financial assumptions made.

---

## Scenario 9 — Gateway Returns Temporary Error

Expected Behaviour

- Retry according to retry policy.
- Preserve payment attempt.
- Avoid duplicate capture.

---

## Scenario 10 — Gateway Unavailable

Expected Behaviour

- Reject new payment initiation if required.
- Existing payments remain unaffected.
- Operational alerts generated.

---

# Category 4 — Concurrent Financial Operations

## Scenario 11 — Two Parents Pay the Same Invoice Simultaneously

Example

Outstanding

₹20,000

Parent A pays

₹20,000

Parent B pays

₹20,000

Expected Behaviour

- First confirmed payment settles invoice.
- Second payment follows institutional overpayment policy.
- No invoice becomes negatively outstanding.

---

## Scenario 12 — Two Operators Allocate the Same Payment

Expected Behaviour

- Optimistic locking detects conflict.
- One allocation succeeds.
- Second operation retries with updated settlement state.

---

## Scenario 13 — Concurrent Refund Requests

Expected Behaviour

- Refundable balance recalculated.
- Second refund prevented from exceeding available refundable amount.

---

# Category 5 — Allocation Edge Cases

## Scenario 14 — Payment Larger Than Outstanding

Example

Outstanding

₹15,000

Payment

₹20,000

Expected Behaviour

Remaining ₹5,000 handled according to institutional policy:

- Advance balance
- Parent credit
- Refund
- Manual review

---

## Scenario 15 — Partial Allocation Followed by Refund

Example

Payment

₹30,000

↓

Allocated

₹20,000

↓

Refund

₹5,000

Expected Behaviour

- Available payment balance reduced.
- Existing allocation preserved.
- Refund references original payment.

---

## Scenario 16 — Invoice Cancelled Before Allocation

Expected Behaviour

- Allocation rejected.
- Payment remains available.
- Finance operator notified.

---

# Category 6 — Offline Payments

## Scenario 17 — Cheque Bounces After Allocation

Sequence

```
Cheque Received

↓

Allocated

↓

Bank Rejects Cheque
```

Expected Behaviour

- Payment marked failed.
- Allocation reversal created.
- Outstanding recalculated.
- Ledger reversal initiated.

Historical payment remains preserved.

---

## Scenario 18 — Duplicate Cash Entry

Expected Behaviour

- Duplicate detection triggered.
- Operator warned.
- Financial confirmation required before persistence.

---

## Scenario 19 — Bank Transfer Without Reference

Expected Behaviour

- Payment held for manual review.
- Allocation deferred.
- Finance team notified.

---

# Category 7 — Refund Processing

## Scenario 20 — Refund Provider Timeout

Expected Behaviour

- Refund remains Processing.
- Retry scheduled.
- Original payment unaffected until provider confirmation.

---

## Scenario 21 — Partial Refund After Multiple Allocations

Expected Behaviour

- Refund references original payment.
- Settlement recalculated.
- Allocation history preserved.

---

## Scenario 22 — Refund Requested After Full Settlement

Expected Behaviour

- Refund permitted only according to institutional policy.
- Settlement updated after successful refund.

---

# Category 8 — Settlement & Reconciliation

## Scenario 23 — Settlement Batch Missing

Expected Behaviour

- Payment remains financially settled.
- Bank settlement marked Pending.
- Reconciliation Engine investigates.

---

## Scenario 24 — Provider Settles Incorrect Amount

Expected Behaviour

- Settlement exception recorded.
- Financial records remain unchanged.
- Reconciliation process initiated.

---

## Scenario 25 — Duplicate Settlement Batch

Expected Behaviour

- Duplicate settlement ignored.
- Existing batch retained.
- Exception logged.

---

# Category 9 — Infrastructure Failures

## Scenario 26 — Database Commit Succeeds but Event Publication Fails

Expected Behaviour

- Outbox record preserved.
- Retry worker republishes event.
- Financial consistency maintained.

---

## Scenario 27 — Receipt Generation Fails

Expected Behaviour

- Payment remains confirmed.
- Receipt generation retried asynchronously.
- Financial records unaffected.

---

## Scenario 28 — Notification Delivery Fails

Expected Behaviour

- Receipt remains valid.
- Delivery retried.
- Parent may download receipt manually.

---

# Category 10 — Administrative Operations

## Scenario 29 — Operator Attempts Manual Status Change

Expected Behaviour

- Direct status modification rejected.
- Approved business workflow required.
- Audit record created.

---

## Scenario 30 — Institution Changes Allocation Policy

Expected Behaviour

- Existing allocations remain unchanged.
- New policy applies only to future allocations.

Historical financial behaviour is never rewritten.

---

# Edge Case Design Principles

The Payment Engine follows these principles whenever unusual situations occur:

- Preserve immutable financial history.
- Never duplicate confirmed financial events.
- Never silently discard funds.
- Wait for authoritative confirmation before changing financial state.
- Prefer explicit reversal over modification.
- Preserve complete audit trails.
- Ensure all recovery operations are idempotent.

---

# Cross-Engine Behaviour Summary

| Scenario | Payment Engine | Invoice Engine | Ledger Engine | Reconciliation Engine |
|-----------|----------------|----------------|---------------|-----------------------|
| Duplicate Payment | Ignore duplicate | No change | No duplicate entry | Notified if required |
| Refund | Process refund | Update settlement view | Reverse accounting entry | Track reconciliation |
| Cheque Bounce | Reverse payment | Outstanding recalculated | Reverse journals | Flag exception |
| Gateway Timeout | Preserve pending state | No change | No posting | Monitor outcome |
| Settlement Mismatch | Record exception | No change | No change | Resolve discrepancy |

---

# Business Guarantees

The Payment Engine guarantees:

- Financial correctness is preserved under failure conditions.
- Duplicate requests never create duplicate financial records.
- Payment state never regresses because of delayed events.
- Every financial correction is represented by new immutable records.
- Operational failures never corrupt payment history.
- External system failures are isolated from core financial records.
- Recovery operations are deterministic and repeatable.
- Every exceptional scenario remains fully auditable.

---

# Design Principles

Enterprise payment processing must assume that external systems, networks and users behave unpredictably.

By explicitly modelling real-world scenarios and defining deterministic responses for each, the Payment Engine achieves resilience without sacrificing financial integrity.

Every exception—whether caused by gateways, banks, operators or infrastructure—is handled through immutable financial events, clear ownership boundaries and repeatable recovery workflows, ensuring that institutional finances remain accurate, trustworthy and fully traceable under all operating conditions.
---

# Core Algorithms, Transaction Strategy & Execution Model

## Purpose

The Payment Engine executes high-value financial operations that require deterministic behaviour, transactional consistency and resilience against infrastructure failures.

This chapter defines the execution model used to process payments, allocations, refunds and financial events while ensuring that every operation is:

- Atomic
- Idempotent
- Auditable
- Recoverable
- Scalable

It serves as the engineering contract for implementing the Payment Engine.

---

# Engineering Philosophy

Every financial operation should produce exactly one correct outcome.

The engine should tolerate:

- Network failures
- Gateway retries
- Duplicate requests
- Concurrent users
- Infrastructure failures
- Process restarts

without creating inconsistent financial records.

The guiding principles are:

- Prefer correctness over speed.
- Never lose financial history.
- Never process the same financial event twice.
- Publish events only after successful persistence.

---

# Execution Pipeline

Every financial operation follows the same high-level execution pipeline.

```
Incoming Request

↓

Authentication

↓

Authorization

↓

Business Validation

↓

Idempotency Check

↓

Transaction Start

↓

Domain Processing

↓

Persist Changes

↓

Write Audit Records

↓

Write Outbox Events

↓

Commit Transaction

↓

Publish Events

↓

Return Response
```

No external communication should occur inside the database transaction unless absolutely required.

---

# Transaction Boundaries

Financial operations should execute within clearly defined transaction scopes.

Typical boundary:

```
BEGIN

↓

Validate Business Rules

↓

Persist Payment

↓

Persist Allocation

↓

Persist Receipt Metadata

↓

Persist Audit

↓

Persist Outbox Events

↓

COMMIT
```

After commit:

```
Publish Events

↓

Notifications

↓

Receipt Rendering

↓

Analytics

↓

Cache Updates
```

This minimizes lock duration while guaranteeing consistency.

---

# Payment Collection Algorithm

The collection algorithm processes a new payment request.

```
Receive Request

↓

Validate Identity

↓

Validate Invoice

↓

Validate Amount

↓

Check Idempotency

↓

Create Payment Attempt

↓

Initiate Gateway Session

↓

Persist Attempt

↓

Return Payment Session
```

The algorithm does not mark a payment as confirmed.

Confirmation occurs only after authoritative gateway verification.

---

# Payment Confirmation Algorithm

Payment confirmation is driven by trusted gateway events.

```
Receive Gateway Webhook

↓

Verify Signature

↓

Validate Timestamp

↓

Check Idempotency

↓

Load Payment

↓

Validate Current State

↓

Update Payment Status

↓

Create Allocation

↓

Generate Receipt Metadata

↓

Write Audit Record

↓

Store Outbox Events

↓

Commit
```

Only verified gateway notifications may transition financial state.

---

# Allocation Algorithm

The Allocation Engine distributes available funds across financial obligations.

```
Load Available Balance

↓

Load Outstanding Obligations

↓

Resolve Allocation Policy

↓

Sort Obligations

↓

Allocate Funds

↓

Update Settlement Summary

↓

Persist Allocation Lines

↓

Publish Allocation Event
```

Allocation order is determined by institution configuration.

---

# Refund Algorithm

Refund processing executes as a separate financial workflow.

```
Receive Refund Request

↓

Validate Refund Eligibility

↓

Check Refundable Balance

↓

Approval Workflow

↓

Initiate Gateway Refund

↓

Persist Refund Record

↓

Update Settlement Summary

↓

Generate Refund Receipt Metadata

↓

Publish Refund Events
```

The original payment remains immutable.

---

# Idempotency Strategy

Every externally initiated financial request must include an idempotency identifier.

```
Incoming Request

↓

Idempotency Key

↓

Lookup Existing Operation

↓

Found?

↓

Return Existing Result

↓

Else

↓

Execute Normally
```

Idempotency keys should have configurable expiration policies.

Operations protected include:

- Payment initiation
- Payment confirmation
- Allocation
- Refunds
- Offline payment entry
- Receipt generation requests

---

# Concurrency Control

Financial operations may execute concurrently.

Examples:

- Two parents paying the same invoice.
- Two operators allocating the same payment.
- Multiple refund requests.
- Simultaneous webhook retries.

Recommended strategy:

- Optimistic locking for business entities.
- Short-lived database transactions.
- Retry on serialization conflicts.
- Row-level locking only where necessary.

The objective is to maximize throughput without sacrificing consistency.

---

# Locking Strategy

Locks should protect financial correctness rather than entire workflows.

Examples:

Lock:

- Payment row
- Allocation summary
- Invoice settlement summary

Avoid locking:

- Notification processing
- Receipt rendering
- Analytics
- Reporting

Long-running locks should be avoided.

---

# Retry Strategy

Retries should distinguish between transient and permanent failures.

| Failure Type | Retry |
|-------------|-------|
| Network timeout | Yes |
| Temporary gateway outage | Yes |
| Database deadlock | Yes |
| Validation failure | No |
| Authorization failure | No |
| Duplicate request | Return existing result |
| Invalid signature | No |

Retry behaviour must always remain idempotent.

---

# Outbox Pattern

Events should never be published directly from business transactions.

Recommended flow:

```
Business Transaction

↓

Persist Outbox Event

↓

Commit

↓

Outbox Worker

↓

Publish Event

↓

Mark Delivered
```

This guarantees reliable event delivery even if downstream infrastructure is temporarily unavailable.

---

# Saga Coordination

Some business operations span multiple systems.

Example:

```
Payment Confirmed

↓

Allocation

↓

Receipt

↓

Ledger

↓

Notification
```

Each step owns its own transaction.

Failures are resolved through compensating actions rather than distributed transactions.

---

# Failure Recovery

If an operation fails after persistence:

```
Committed Data

↓

Pending Outbox

↓

Recovery Worker

↓

Resume Processing
```

If an operation fails before commit:

```
Rollback

↓

Retry (if applicable)
```

Recovery workers should be restart-safe.

---

# Event Ordering

Business events should preserve causal ordering.

Example:

```
PaymentCaptured

↓

PaymentAllocated

↓

ReceiptGenerated

↓

SettlementUpdated

↓

RefundProcessed
```

Consumers should never observe dependent events out of sequence.

---

# Event Delivery Guarantees

The Payment Engine guarantees:

- At-least-once event publication.
- Idempotent event consumers.
- Ordered events per aggregate.
- Durable event persistence.
- Recoverable publication.

Consumers must be designed to tolerate duplicate events.

---

# Background Processing

Long-running operations should execute asynchronously.

Suitable candidates include:

- Receipt PDF rendering
- Email delivery
- WhatsApp notifications
- Settlement synchronization
- Gateway polling
- Analytics updates
- Dashboard refreshes

Financial state transitions should not wait for these tasks.

---

# Performance Strategy

The Payment Engine should optimize for both correctness and throughput.

Recommended practices:

- Batch event publication.
- Batch settlement updates where safe.
- Precompute settlement summaries.
- Index payment, invoice and allocation references.
- Avoid unnecessary joins in transactional queries.
- Cache read models only after successful commits.

---

# Scalability Model

The architecture should support horizontal scaling.

Key principles:

- Stateless application services.
- Shared database with transactional guarantees.
- Distributed worker queues.
- Independent gateway adapters.
- Independent notification services.
- Event-driven integration.

No application instance should rely on local memory for financial state.

---

# Observability

Every financial workflow should expose operational telemetry.

Representative metrics:

- Payment success rate
- Gateway latency
- Average allocation duration
- Refund processing time
- Event publication latency
- Outbox queue depth
- Duplicate request rate
- Retry count

Metrics enable proactive operational monitoring.

---

# Logging Strategy

Structured logs should include:

- Correlation ID
- Payment ID
- Invoice ID
- Refund ID
- Gateway Reference
- User ID
- Processing Stage
- Execution Time

Sensitive information must never be logged.

---

# Engineering Invariants

The execution model guarantees:

- Every financial transaction is atomic.
- Every financial request is idempotent.
- Events are published only after successful persistence.
- Business state never depends on notification success.
- Long-running processes execute asynchronously.
- Recovery operations are deterministic.
- Event consumers may safely receive duplicates.
- Financial history remains immutable.

---

# Business Guarantees

The Core Algorithms and Execution Model guarantee:

- Deterministic execution under concurrent workloads.
- Safe recovery from infrastructure failures.
- Reliable integration with external payment providers.
- High-throughput processing without sacrificing financial correctness.
- Consistent transaction boundaries across all payment workflows.
- Event-driven integration with downstream engines.
- Predictable behaviour under retries, failures and restarts.
- A production-ready execution model suitable for enterprise-scale financial systems.

---

# Design Principles

The Payment Engine is designed around deterministic execution, explicit transaction boundaries and resilient event-driven processing.

By combining atomic database transactions, idempotent algorithms, optimistic concurrency, reliable event publication and asynchronous background processing, the platform ensures that every financial operation is executed exactly as intended—even in the presence of failures, retries or concurrent activity.

This execution model provides the engineering foundation required for building a highly available, horizontally scalable and enterprise-grade payment platform where financial correctness is never compromised.
---

# AI Implementation Blueprint

## Purpose

This chapter provides the technical implementation blueprint for the Payment Engine.

It translates the business architecture into an implementation-ready specification that AI coding agents and software engineers can directly use to build the Payment Engine.

The blueprint defines:

- Module organization
- Folder structure
- Domain models
- Database schema
- Service architecture
- Repository contracts
- API contracts
- Event contracts
- Background workers
- Testing strategy
- Deployment guidelines
- Acceptance criteria

The implementation should remain aligned with Domain-Driven Design (DDD), Clean Architecture and Event-Driven Architecture.

---

# Recommended Module Structure

```
payment-engine/

│

├── application/

│   ├── commands/

│   ├── queries/

│   ├── handlers/

│   ├── dto/

│   └── services/

│

├── domain/

│   ├── aggregates/

│   ├── entities/

│   ├── value-objects/

│   ├── policies/

│   ├── events/

│   ├── exceptions/

│   └── repositories/

│

├── infrastructure/

│   ├── persistence/

│   ├── gateway/

│   ├── messaging/

│   ├── notifications/

│   └── storage/

│

├── presentation/

│   ├── rest/

│   ├── webhook/

│   ├── admin/

│   └── parent/

│

├── workers/

│

├── config/

│

└── tests/
```

The module should expose a clear separation between business logic and infrastructure.

---

# Domain Aggregates

Primary aggregates include:

```
Payment

Receipt

Refund

Allocation

PaymentAttempt
```

Each aggregate owns its own lifecycle and business invariants.

Cross-aggregate updates should occur through domain events rather than direct modification.

---

# Core Entities

Representative entities include:

```
Payment

PaymentAttempt

GatewayTransaction

PaymentAllocation

AllocationLine

Receipt

Refund

SettlementSummary
```

Entities should encapsulate business behaviour instead of acting as passive data containers.

---

# Value Objects

Representative value objects include:

```
Money

Currency

PaymentReference

ReceiptNumber

RefundReference

GatewayReference

AllocationPolicy

PaymentMethod

PaymentStatus
```

Value objects should be immutable.

---

# Database Tables

Recommended tables:

```
payments

payment_attempts

payment_allocations

allocation_lines

receipts

refunds

gateway_transactions

settlement_summaries

payment_events

outbox_events

payment_audit_logs
```

Every table should include:

- Primary key
- Created timestamp
- Updated timestamp
- Version column (optimistic locking where applicable)

---

# Relationships

```
Payment

│

├── Payment Attempts

├── Gateway Transactions

├── Allocations

├── Receipts

└── Refunds
```

Settlement summaries should reference the payment but may be stored separately for reporting performance.

---

# Recommended Indexes

Create indexes for:

- payment_reference
- gateway_transaction_id
- invoice_id
- receipt_number
- refund_reference
- settlement_batch_id
- payment_status
- created_at

Composite indexes should be added based on production query patterns.

---

# Application Services

Representative services:

```
PaymentService

AllocationService

ReceiptService

RefundService

SettlementService

GatewayService

PaymentValidationService
```

Services coordinate business operations but should not contain persistence logic.

---

# Repository Contracts

Typical repositories:

```
PaymentRepository

AllocationRepository

ReceiptRepository

RefundRepository

GatewayTransactionRepository

SettlementRepository
```

Repositories expose domain-focused operations rather than generic CRUD methods.

Example:

```
findPaymentByReference()

findRefundableBalance()

findOutstandingInvoices()

findSettlementSummary()

savePayment()

saveAllocation()
```

---

# Gateway Adapter Interface

Every payment provider implements a common contract.

Example interface:

```
createPaymentSession()

capturePayment()

verifyWebhook()

refundPayment()

queryPaymentStatus()

querySettlement()
```

Business logic should never depend on provider-specific APIs.

---

# REST API Endpoints

Representative endpoints:

```
POST

/payments
```

Initiate payment.

---

```
GET

/payments/{id}
```

Retrieve payment details.

---

```
POST

/payments/{id}/allocate
```

Allocate payment.

---

```
POST

/payments/{id}/refund
```

Initiate refund.

---

```
GET

/payments/{id}/receipt
```

Retrieve receipt metadata.

---

```
POST

/webhooks/{provider}
```

Receive gateway notifications.

---

```
GET

/payments/search
```

Search payments.

---

# Event Definitions

Representative domain events:

```
PaymentInitiated
```

```
PaymentCaptured
```

```
PaymentAllocated
```

```
ReceiptGenerated
```

```
RefundRequested
```

```
RefundCompleted
```

```
SettlementUpdated
```

Every event should contain:

- Event ID
- Aggregate ID
- Aggregate Type
- Event Type
- Event Timestamp
- Correlation ID
- Payload

---

# Background Workers

Recommended workers include:

```
Outbox Publisher

Receipt Renderer

Notification Dispatcher

Gateway Status Sync

Settlement Synchronizer

Retry Processor

Audit Archiver
```

Workers should be stateless and idempotent.

---

# Configuration Model

Configuration should define:

- Supported gateways
- Allocation policy
- Refund approval thresholds
- Receipt numbering
- Currency
- Retry policy
- Timeout policy
- Notification channels
- Security limits

Business rules should never be hardcoded.

---

# Validation Layer

Validation should occur in multiple stages.

```
Request Validation

↓

Business Validation

↓

Financial Validation

↓

Gateway Validation

↓

Persistence Validation
```

Each layer should produce meaningful domain-specific errors.

---

# Security Integration

The Payment Engine integrates with:

```
Identity Provider

↓

Authorization Engine

↓

Secret Manager

↓

Gateway Security

↓

Audit Engine
```

Sensitive configuration should never be exposed to application code.

---

# Logging Standards

Every request should include:

- Correlation ID
- User ID
- Institution ID
- Payment Reference
- Execution Time
- Processing Stage

Logs should be structured and machine-readable.

---

# Observability

Expose metrics for:

- Payment success rate
- Payment failure rate
- Allocation latency
- Refund latency
- Gateway response time
- Webhook processing time
- Duplicate request rate
- Retry count
- Event publication latency

Metrics should integrate with the organization's monitoring platform.

---

# Testing Strategy

The Payment Engine should include multiple layers of automated testing.

### Unit Tests

Verify:

- Allocation rules
- Refund calculations
- Validation policies
- Domain entities
- Value objects

---

### Integration Tests

Verify:

- Database persistence
- Gateway adapters
- Event publication
- Transaction behaviour
- Repository implementations

---

### Contract Tests

Verify:

- Payment gateway APIs
- Webhook payload compatibility
- Event schemas
- REST API contracts

---

### End-to-End Tests

Representative scenarios:

- Parent pays invoice.
- Payment allocated.
- Receipt generated.
- Refund processed.
- Settlement synchronized.

The entire workflow should execute successfully.

---

# Deployment Considerations

The Payment Engine should support:

- Horizontal scaling
- Rolling deployments
- Zero-downtime migrations
- Feature flags
- Configuration-driven gateway activation
- Independent worker deployment

Infrastructure changes should not affect financial correctness.

---

# Coding Standards

Implementation should follow these principles:

- Single Responsibility Principle
- Dependency Injection
- Immutable value objects
- Explicit transaction boundaries
- Event-driven communication
- Small cohesive services
- Strong typing
- Comprehensive error handling

Business logic should remain independent of frameworks.

---

# Acceptance Criteria

The Payment Engine implementation is considered complete when:

- Payments can be initiated through supported channels.
- Gateway confirmations are processed securely.
- Allocations follow configured policies.
- Receipts are generated and distributed.
- Refunds are processed correctly.
- Settlement summaries remain accurate.
- Events are published reliably.
- Duplicate requests are handled safely.
- Financial history remains immutable.
- All critical workflows are covered by automated tests.

---

# Implementation Principles

The Payment Engine should be implemented as a modular, domain-driven and event-oriented financial service.

Business rules must remain isolated from infrastructure concerns, external payment providers and presentation layers.

By following this blueprint, implementation teams and AI coding agents can produce a secure, scalable and maintainable Payment Engine that faithfully reflects the financial architecture defined throughout this document while remaining adaptable to future business requirements and technological evolution.