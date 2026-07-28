# Smart FinTech Solutions

# Backend Engineering Bible

# 08. Row Level Security (RLS)

> **Version:** 1.0  
> **Status:** Database Security Standard  
> **Audience:** Backend Engineers, Database Engineers, Security Engineers, AI Coding Agents, DevOps Engineers  
> **Priority:** Critical  
> **Applies To:** All Production PostgreSQL Tables

---

# Purpose

This document defines the Row Level Security (RLS) architecture for the Smart FinTech Solutions platform.

Row Level Security is responsible for enforcing database-level authorization by controlling which rows an authenticated identity may read or modify.

Its primary objective is to answer one question:

> **Which rows is this authenticated user allowed to access?**

RLS is the final authorization checkpoint before business data is accessed.

Every production table containing protected business data must follow the standards defined in this document.

---

# Row Level Security Philosophy

Row Level Security is one of the most important security mechanisms within the platform.

The platform follows these principles.

- Every production table should have Row Level Security enabled.
- Access is denied unless explicitly granted.
- Security should be enforced inside PostgreSQL.
- Policies should represent business rules.
- Policies should remain deterministic.
- Database security should never depend solely on frontend validation.
- Backend authorization complements RLS rather than replacing it.
- RLS should be enabled by default for all protected business tables.

---

# Responsibilities

Row Level Security is responsible for:

- Row-level data protection
- Database authorization
- Ownership enforcement
- Data isolation
- Preventing unauthorized reads
- Preventing unauthorized modifications
- Protecting business entities
- Supporting defense-in-depth

Row Level Security is not responsible for:

- User authentication
- Session management
- JWT generation
- Business workflows
- HTTP authorization
- API routing

These responsibilities belong to other architectural layers.

---

# Security Architecture

The complete security flow follows multiple independent layers.

```
Client

↓

Authentication

↓

Authorization

↓

Edge Function

↓

JWT Verification

↓

PostgreSQL

↓

Row Level Security

↓

Database Constraints

↓

Business Data
```

Every layer reinforces the previous one.

Security should never rely on a single enforcement mechanism.

---

# Relationship Between Authentication, Authorization and RLS

Each security layer has a distinct responsibility.

Authentication answers:

> Who is making the request?

↓

Authorization answers:

> What operations is the user permitted to perform?

↓

Row Level Security answers:

> Which rows may that user access?

These layers work together.

None of them replace another.

---

# RLS Architecture

Every authenticated request follows the same database access flow.

```
Authenticated User

↓

JWT Claims

↓

Supabase Client

↓

PostgreSQL

↓

RLS Policy Evaluation

↓

Authorized Rows

↓

Query Execution

↓

Result Returned
```

Unauthorized rows should never become visible.

---

# RLS Policy Types

Policies should be defined according to database operations.

Supported policy categories include:

- SELECT
- INSERT
- UPDATE
- DELETE

Each operation should have explicitly documented authorization behavior.

---

# Policy Design Principles

Every RLS policy should satisfy the following principles.

- One clear responsibility.
- Easy to understand.
- Deterministic.
- Business-driven.
- Minimal complexity.
- Predictable evaluation.
- Easy to test.
- Easy to maintain.

Policies should prioritize readability over clever implementations.

---

# Ownership-Based Policies

Ownership is one of the primary authorization models.

Examples include:

Employee

May access only:

```
Own Profile

Own Attendance

Own Notifications
```

Manager

May access:

```
Managed Employees

Department Attendance

Team Reports
```

Human Resources

May access:

```
Employee Records

Attendance Records

Employment Information
```

Administrator

May access:

```
Administrative Resources

Platform Configuration

Operational Data
```

Ownership policies should reflect business responsibilities.

---

# Resource Isolation

Business data should remain isolated.

Examples include:

- Employees cannot access other employee records.
- Managers access only managed teams.
- Departments access department resources.
- Finance accesses financial records.
- Administrators access administrative resources.

Data isolation is enforced by RLS rather than application trust.

---

# Service Role Usage

Certain backend operations require elevated privileges.

Examples include:

- Scheduled jobs
- Administrative maintenance
- Background processing
- System migrations
- Internal synchronization

Service Role usage should be:

- Documented
- Restricted
- Audited
- Minimized

Service Role credentials should never be exposed to client applications.

---

# Edge Function Integration

Edge Functions interact with the database through authenticated contexts.

Typical request flow:

```
HTTP Request

↓

JWT Verification

↓

Authenticated User

↓

Supabase Client

↓

PostgreSQL

↓

RLS Policy Evaluation

↓

Business Data
```

Whenever possible, Edge Functions should execute queries using the authenticated user's context.

Service Role access should be reserved for operations requiring elevated privileges.

---

# Policy Evaluation

PostgreSQL evaluates applicable policies before executing database operations.

Policy evaluation should remain:

- Deterministic
- Predictable
- Independent of client behavior

If no policy grants access, access is denied.

Default behavior should always be deny-by-default.

---

# JWT Claims

RLS policies may use authenticated JWT claims.

Typical claims include:

- User Identifier
- Authentication Identifier
- Email
- Role
- Organization
- Metadata

Only trusted claims issued by Supabase Authentication should be used.

Client-supplied values should never influence RLS decisions.

---

# Multi-Layer Authorization

Authorization should never exist only inside RLS.

Authorization should be enforced through multiple independent layers.

```
Frontend

↓

Edge Function

↓

Authorization

↓

RLS

↓

Constraints

↓

Database
```

Multiple layers improve security and reduce risk.

---

# Table-Level Security

Every protected production table should define appropriate policies.

Each table should document:

- SELECT Policy
- INSERT Policy
- UPDATE Policy
- DELETE Policy

Tables without documented authorization behavior should not enter production.

---

# Policy Naming Standards

Policies should follow consistent naming conventions.

Examples:

```
select_own_attendance

insert_employee_record

update_department_manager

delete_notification_admin
```

Names should clearly describe policy behavior.

---

# Performance Considerations

Poorly designed policies can negatively affect performance.

Guidelines include:

- Index columns used in policies.
- Avoid unnecessary subqueries.
- Keep policy expressions simple.
- Reuse common authorization logic where appropriate.
- Measure policy performance before optimization.

Security and performance should coexist.

---

# Testing Strategy

Every policy must be tested before production deployment.

Testing scenarios should include:

- Authorized user
- Unauthorized user
- Manager
- Administrator
- Human Resources
- Finance
- Anonymous request
- Expired authentication
- Invalid JWT

Security testing should verify both successful and denied access.

---

# Table RLS Compliance Checklist

Every production table should satisfy the following checklist before deployment.

- Row Level Security enabled
- SELECT policy defined
- INSERT policy defined
- UPDATE policy defined
- DELETE policy defined
- Policy logic documented
- Supporting indexes created
- Ownership rules verified
- Service Role usage documented
- Security tests completed
- Business approval completed

No protected production table should bypass this checklist.

---

# Auditing

Changes to RLS policies should be auditable.

Audit records should capture:

- Policy creation
- Policy modification
- Policy removal
- Administrator
- Timestamp
- Reason for change

Policy history should remain available for security reviews.

---

# Monitoring

Operational monitoring should include:

- Authorization failures
- Policy violations
- Unexpected access attempts
- Service Role usage
- Slow policy execution
- Security-related database errors

Monitoring improves operational security.

---

# Common Policy Patterns

Frequently used authorization patterns include:

Self Access

Department Access

Manager Access

Administrative Override

Read-Only Access

Finance Access

Audit Access

Soft Delete Filtering

Time-Based Access

These patterns should be reused whenever appropriate.

---

# Future RLS Strategy

The RLS architecture is designed to support future platform growth.

Potential future capabilities include:

- Multi-tenant isolation
- Organization isolation
- Regional data separation
- Dynamic policy evaluation
- Attribute-Based Access Control
- Cross-organization collaboration
- Temporary access policies

The architecture should evolve without requiring major redesign.

---

# Row Level Security Anti-Patterns

The following practices are prohibited.

- Disabling RLS on production tables
- Using overly broad policies
- Trusting frontend authorization
- Relying solely on backend authorization
- Exposing Service Role credentials
- Creating unreadable policies
- Policies without supporting indexes
- Bypassing ownership validation
- Duplicate policy logic across multiple tables
- Shipping untested policies

These practices introduce unacceptable security risks.

---

# Row Level Security Engineering Principles

Every Row Level Security implementation within Smart FinTech Solutions must follow these principles.

- Enable RLS on every protected production table.
- Deny access unless explicitly permitted.
- Keep policies simple and deterministic.
- Enforce ownership at the database layer.
- Minimize Service Role usage.
- Test every authorization scenario.
- Audit all policy changes.
- Optimize policies without weakening security.
- Document every policy.
- Treat RLS as the final database authorization layer.

Row Level Security ensures that authenticated users can access only the business data they are explicitly authorized to view or modify.

Every secure database operation depends on correctly designed and consistently enforced RLS policies.