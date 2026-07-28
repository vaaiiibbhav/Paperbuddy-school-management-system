# Smart FinTech Solutions

# Enterprise Table Patterns Reference Specification

> Version: 1.0
>
> Status: Design Reference
>
> Category: Data Tables
>
> Audience: Designers, Frontend Developers, AI Coding Assistants
>
> Purpose: Define enterprise-grade table design, interactions, layouts, filtering, sorting, bulk operations, and accessibility patterns across the Smart FinTech Solutions platform.

---

# Purpose

Tables are the primary method for displaying large datasets within the platform.

Every table should help users:

- Find information quickly
- Compare records
- Perform bulk operations
- Navigate large datasets
- Take actions efficiently

Tables should function as productivity tools rather than static data displays.

---

# Table Philosophy

Every table should answer:

- What data am I viewing?
- How much data exists?
- How do I find a specific record?
- What actions are available?
- What changed?

Users should never struggle to locate information.

---

# Core Principles

Every table should be:

- Fast
- Searchable
- Accessible
- Responsive
- Predictable
- Performant
- Consistent

---

# Table Hierarchy

```
Page Header

↓

Table Title

↓

Description

↓

Primary Actions

↓

Filters

↓

Search

↓

Table

↓

Pagination

↓

Bulk Actions
```

---

# Standard Table Layout

```
Toolbar

↓

Filters

↓

Search

↓

Column Actions

↓

Table Header

↓

Rows

↓

Pagination
```

---

# Supported Table Types

The application includes:

- Student Tables
- Employee Tables
- Attendance Tables
- Finance Tables
- Payroll Tables
- Invoice Tables
- Payment Tables
- Audit Logs
- Activity Logs
- Reports

Every table follows the same interaction model.

---

# Column Structure

Columns should appear in logical order.

Example

Employee Table

```
Avatar

↓

Employee ID

↓

Employee Name

↓

Department

↓

Attendance

↓

Status

↓

Actions
```

---

# Row Height

Comfortable density

```
48–56px
```

Compact density

```
40–44px
```

Large touch-friendly density

```
56–64px
```

Density should be configurable.

---

# Column Width

Columns should:

- Auto size intelligently
- Support manual resizing
- Prevent unnecessary truncation

Avoid fixed widths whenever possible.

---

# Sticky Header

Headers should remain visible while scrolling.

Benefits:

- Maintains context
- Improves usability
- Supports large datasets

---

# Sticky Columns

Recommended for:

- Selection checkbox
- Name
- Primary identifier

Users should always know which row they are viewing.

---

# Sorting

Supported on applicable columns.

Sort order

```
None

↓

Ascending

↓

Descending
```

Sorting should be visually obvious.

---

# Multi-Column Sorting

Advanced tables may support:

```
Department

↓

Attendance %

↓

Employee Name
```

Priority indicators should be visible.

---

# Search

Search should support:

- Instant filtering
- Debounced input
- Partial matches
- Case-insensitive matching

Keyboard shortcut

```
Ctrl + K
```

Global search may integrate with table search.

---

# Filters

Supported filters

- Date Range
- Branch
- Department
- Status
- Class
- Employee
- Student
- Payment Status
- Attendance Status

Filters should remain visible.

---

# Saved Views

Users should save:

- Filters
- Sorting
- Visible columns
- Density

Saved views improve productivity.

---

# Column Visibility

Users should control:

- Hidden columns
- Visible columns
- Column order

Primary identifiers should never be removable.

---

# Column Resize

Support:

- Mouse resize
- Double-click auto-fit
- Persistent widths

Resize should not affect unrelated columns unnecessarily.

---

# Row Selection

Selection modes

Single

↓

Multiple

↓

Select All

Selected rows should remain obvious.

---

# Bulk Actions

Available after selection.

Examples

- Delete
- Archive
- Export
- Approve
- Assign
- Update Status

Bulk actions should remain contextual.

---

# Row Actions

Each row may include:

- View
- Edit
- Delete
- Duplicate
- Download
- History

Avoid hiding essential actions.

---

# Context Menu

Right-click menu may include:

- Open
- Copy
- Edit
- Delete
- Export

Menus should mirror toolbar actions.

---

# Expandable Rows

Use for:

- Additional details
- Notes
- Related records
- Timeline
- Attachments

Expanded content should remain aligned.

---

# Nested Tables

Avoid unless absolutely necessary.

Prefer:

```
Row

↓

Drawer

↓

Detail Page
```

Nested scrolling should be minimized.

---

# Pagination

Support:

- First
- Previous
- Next
- Last

Display:

- Current page
- Total pages
- Total records

Example

```
Page 3 of 18

Showing 41–60 of 356
```

---

# Infinite Scroll

Suitable only for:

- Activity feeds
- Logs
- Notifications

Business records should generally use pagination.

---

# Virtualization

Required when:

Rows exceed

```
500+
```

Benefits:

- Lower memory usage
- Better scrolling performance
- Faster rendering

---

# Loading State

Display:

- Skeleton rows
- Header placeholders
- Disabled interactions

Avoid spinner-only loading.

---

# Empty State

Include:

Illustration

↓

Explanation

↓

Primary Action

↓

Optional Documentation

Avoid blank tables.

---

# Error State

Display:

- Error explanation
- Retry button
- Support action (optional)

Users should recover easily.

---

# Inline Editing

Suitable for:

- Status
- Notes
- Simple values

Avoid inline editing for:

- Complex forms
- Financial records
- Multi-step workflows

---

# Row Status

Status should combine:

Color

+

Badge

+

Label

Never rely solely on color.

---

# Badges

Common badges

- Active
- Pending
- Paid
- Overdue
- Present
- Absent
- Archived

Badge appearance should remain consistent.

---

# Financial Tables

Examples

Invoices

Payments

Expenses

Payroll

Columns should prioritize:

- Date
- Amount
- Status
- Customer
- Reference

Financial values should align to the right.

---

# Attendance Tables

Examples

Employee

↓

Check-In

↓

Check-Out

↓

Duration

↓

Status

↓

Location

Time-based data should align consistently.

---

# Student Tables

Columns

- Admission Number
- Name
- Class
- Section
- Attendance
- Fees
- Status

Frequently used information belongs first.

---

# Audit Tables

Columns

- Timestamp
- User
- Action
- Module
- Entity
- Details

Audit logs should remain immutable.

---

# Export

Support:

- CSV
- Excel
- PDF (where appropriate)

Exports should respect:

- Filters
- Sorting
- Visible columns

---

# Print

Print views should:

- Remove unnecessary UI
- Preserve formatting
- Include timestamps

---

# Keyboard Navigation

Support:

- Tab
- Shift + Tab
- Arrow Keys
- Home
- End
- Page Up
- Page Down
- Enter

Keyboard users should operate tables efficiently.

---

# Accessibility

Tables must include:

- Semantic HTML
- Captions
- Header associations
- Focus visibility
- Screen reader support

Follow WCAG 2.2 AA.

---

# Responsive Strategy

Desktop

Full table

Tablet

Horizontal scrolling with sticky columns

Mobile

Transform into responsive cards or stacked rows

Avoid horizontal scrolling whenever possible.

---

# Mobile Table Cards

Each record becomes:

```
Title

↓

Key Fields

↓

Status

↓

Primary Action

↓

Secondary Actions
```

Important information remains visible.

---

# Performance

Tables should:

- Virtualize large datasets
- Memoize rows
- Lazy load details
- Debounce search
- Fetch incrementally

Performance should scale with enterprise data volumes.

---

# Table Anti-Patterns

Avoid:

- Horizontal scrolling on desktop
- Tiny click targets
- Excessive nested tables
- Overloaded action menus
- More than two sticky columns
- Color-only status indicators
- Automatic refresh during editing
- Spinner-only loading

Enterprise tables prioritize usability.

---

# Recommended Technology

Use:

- TanStack Table
- TanStack Virtual

Benefits:

- Type safety
- Virtualization
- Flexible rendering
- Enterprise scalability

---

# AI Implementation Rules

AI-generated tables must:

- Use TanStack Table
- Support sorting, filtering, and pagination
- Include loading, empty, and error states
- Respect accessibility requirements
- Follow shared design tokens
- Preserve responsive behavior
- Support reusable column definitions
- Scale efficiently to large datasets

Generated tables should be modular, reusable, and production-ready.

---

# Final Rule

Every table within Smart FinTech Solutions should function as an enterprise productivity interface rather than a simple data display.

Tables must enable users to locate, analyze, manage, and act upon information quickly through consistent layouts, powerful interactions, responsive behavior, accessibility compliance, and high-performance rendering, ensuring they remain effective even with thousands of records.