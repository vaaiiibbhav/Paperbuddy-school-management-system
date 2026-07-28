# Smart FinTech Solutions

# Backend Engineering Bible

# 09. RPC Guidelines

> **Version:** 1.0  
> **Status:** Database RPC Engineering Standard  
> **Audience:** Backend Engineers, Database Engineers, AI Coding Agents, DevOps Engineers
> **Priority:** Critical
> **Applies To:** All PostgreSQL RPC Functions

---

# Purpose

This document defines the engineering standards, architecture, design principles, implementation guidelines, and best practices for PostgreSQL Remote Procedure Calls (RPCs) used throughout the Smart FinTech Solutions platform.

RPCs encapsulate reusable business logic inside PostgreSQL, allowing multiple backend services to execute complex operations through a single, consistent interface.

Every production RPC must follow the standards defined in this document.

---

# RPC Philosophy

RPCs are not simple SQL wrappers.

They are reusable business operations executed inside PostgreSQL.

RPCs should:

- Encapsulate reusable business logic.
- Reduce duplicate SQL across services.
- Maintain transactional consistency.
- Improve performance through set-based operations.
- Centralize complex database operations.
- Provide deterministic behavior.

RPCs should never become replacements for application architecture.

Business orchestration belongs in Edge Functions.

---

# Responsibilities

RPCs are responsible for:

- Business calculations
- Multi-table operations
- Data validation
- Aggregations
- Reporting queries
- Transactional updates
- Reusable database logic
- Complex filtering

RPCs are not responsible for:

- HTTP request handling
- Authentication
- External API communication
- File uploads
- Notification delivery
- Business workflow orchestration

These responsibilities belong to the application layer.

---

# RPC Architecture

```
Client

↓

Edge Function

↓

Authentication

↓

Authorization

↓

Input Validation

↓

RPC Function

↓

Business Logic

↓

Database

↓

Result

↓

Response
```

RPCs execute only after authentication, authorization, and input validation have been completed.

---

# Why RPCs Exist

RPCs exist to solve problems that are difficult, repetitive, or inefficient to implement in application code.

Typical use cases include:

- Attendance eligibility checks
- Payroll calculations
- Dashboard aggregations
- Reporting queries
- Financial calculations
- Multi-table updates
- Bulk operations
- Business rule enforcement

Simple CRUD operations generally do not require RPCs.

---

# RPC Categories

RPCs are classified into logical categories.

## Validation RPCs

Examples:

- Check attendance eligibility
- Verify employee status
- Validate business rules

These RPCs determine whether an operation may proceed.

---

## Query RPCs

Return business information without modifying data.

Examples:

- Dashboard summaries
- Reports
- Analytics
- Search operations

Query RPCs should never modify database state.

---

## Command RPCs

Modify database state.

Examples:

- Check-in
- Check-out
- Payroll generation
- Attendance approval

Command RPCs should execute within transactions where appropriate.

---

## Aggregation RPCs

Perform complex calculations.

Examples:

- Monthly attendance
- Department statistics
- KPI generation
- Financial summaries

Aggregation RPCs should prioritize performance.

---

# Naming Standards

RPC names should clearly describe their responsibility.

Recommended format:

```
verb_noun
```

Examples:

```
checkin_eligibility

checkout_eligibility

create_attendance

approve_attendance

calculate_payroll

generate_dashboard_metrics

search_employee
```

Names should describe business intent rather than implementation details.

---

# Design Principles

Every RPC should satisfy the following principles.

- One clear responsibility.
- Deterministic behavior.
- Minimal side effects.
- Reusable.
- Predictable output.
- Transaction safe.
- Easy to test.
- Easy to understand.

Large monolithic RPCs should be avoided.

---

# Input Parameters

RPC parameters should:

- Be explicitly typed.
- Have meaningful names.
- Represent business concepts.
- Be validated before use.

Parameter lists should remain concise.

When many related values are required, consider structured input rather than excessive parameters.

---

# Return Values

Every RPC should return structured, predictable results.

Typical return information includes:

- Success status
- Business message
- Returned data
- Error details (when appropriate)

Return structures should remain consistent across the platform.

---

# Error Handling

RPCs should fail predictably.

Errors should:

- Be meaningful.
- Be deterministic.
- Avoid exposing internal implementation.
- Preserve transaction integrity.

Unexpected failures should cause rollback where applicable.

---

# Transaction Guidelines

Transactions should be used whenever an RPC modifies multiple business entities.

Examples include:

- Attendance operations
- Payroll processing
- Financial transfers
- Approval workflows

Transactions should remain:

- Atomic
- Consistent
- Isolated
- Durable

Long-running transactions should be avoided.

---

# Validation Strategy

RPCs should validate:

- Business rules
- Required inputs
- Entity existence
- Current state
- Referential integrity

Validation should occur before modifying business data.

---

# Authorization Expectations

RPCs assume authentication has already occurred.

Depending on the operation, RPCs may perform additional authorization checks based on business requirements.

Authorization should never rely solely on client input.

---

# Performance Guidelines

RPCs should prioritize efficient database operations.

Guidelines include:

- Prefer set-based SQL.
- Avoid unnecessary loops.
- Minimize repeated queries.
- Use appropriate indexes.
- Reduce network round trips.
- Optimize joins.

Performance should be measured rather than assumed.

---

# SQL Standards

Inside RPCs:

- Use explicit joins.
- Avoid `SELECT *`.
- Prefer descriptive aliases.
- Keep SQL readable.
- Document complex queries.
- Avoid unnecessary nested queries.

Readable SQL is preferred over clever SQL.

---

# Business Logic Placement

Business logic should be placed according to responsibility.

Suitable for RPCs:

- Eligibility rules
- Financial calculations
- Attendance calculations
- Aggregations
- Database consistency

Not suitable for RPCs:

- HTTP handling
- External integrations
- WhatsApp messaging
- Email delivery
- File storage
- Workflow orchestration

Responsibilities should remain clearly separated.

---

# Logging and Auditing

Important RPC operations should generate appropriate audit records.

Examples include:

- Payroll generation
- Attendance approval
- Administrative changes
- Financial transactions

Audit generation should be consistent across all critical operations.

---

# Testing Requirements

Every production RPC should be tested.

Testing should verify:

- Successful execution
- Validation failures
- Authorization scenarios
- Edge cases
- Transaction rollback
- Performance expectations

Regression tests should accompany future modifications.

---

# Documentation Standard

Every RPC should include documentation covering:

- Purpose
- Inputs
- Outputs
- Business rules
- Dependencies
- Tables accessed
- Side effects
- Error conditions

Undocumented RPCs should not be deployed to production.

---

# Versioning

Breaking changes to existing RPCs should be carefully managed.

Options include:

- Backward-compatible evolution
- Versioned RPCs
- Coordinated deployment

Production integrations should not be broken unexpectedly.

---

# Monitoring

Operational monitoring should include:

- Execution time
- Failure rate
- Slow queries
- Invocation count
- Resource usage
- Error frequency

Monitoring supports continuous optimization.

---

# Security Considerations

RPCs should follow secure engineering practices.

Security requirements include:

- Parameterized SQL
- Input validation
- Principle of least privilege
- RLS compatibility
- Safe error handling
- No sensitive data exposure

Security should be considered throughout implementation.

---

# Common RPC Patterns

Frequently used RPC patterns include:

- Eligibility validation
- Summary generation
- Approval workflows
- Bulk updates
- Status transitions
- Reporting
- KPI calculation
- Financial processing

Reusable patterns improve consistency.

---

# RPC Anti-Patterns

The following practices are prohibited.

- Massive multi-purpose RPCs
- Duplicate business logic
- Hidden side effects
- Returning inconsistent structures
- Using dynamic SQL without justification
- Skipping validation
- Ignoring transactions
- Business logic duplicated in Edge Functions
- Excessively complex parameter lists
- Poorly documented functions

These practices reduce maintainability and reliability.

---

# RPC Engineering Principles

Every PostgreSQL RPC within Smart FinTech Solutions must follow these principles.

- Encapsulate reusable business logic.
- Maintain deterministic behavior.
- Keep responsibilities focused.
- Protect transactional integrity.
- Validate inputs before execution.
- Return consistent structures.
- Prioritize readability.
- Optimize only after measurement.
- Document every production RPC.
- Build RPCs that remain understandable as the platform evolves.

RPCs are the reusable business engine of the Smart FinTech Solutions backend.

They provide a consistent, secure, and maintainable interface between application services and the PostgreSQL database.