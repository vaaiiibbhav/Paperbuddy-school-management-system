# Smart FinTech Solutions

# Container System Engineering Specification

> Version: 1.0
>
> Status: Active
>
> Category: Layout System
>
> Owner: Frontend Engineering Team
>
> Priority: Critical

---

# Purpose

This document defines the complete container system used throughout the Smart FinTech Solutions platform.

Containers establish consistent content boundaries, improve readability, maintain alignment across pages, and provide predictable responsive behavior.

Every page, section, dialog, drawer, and major component must use approved container types.

Container dimensions must never be hardcoded.

---

# Scope

This specification applies to:

- Entire Application
- Dashboard
- Authentication
- Landing Pages
- Marketing Pages
- Reports
- Forms
- Tables
- Charts
- Dialogs
- Drawers
- Settings
- Profile Pages
- Analytics
- Empty States
- Error States

---

# Design Philosophy

Containers define the maximum readable area of the interface.

A container should:

- Improve readability
- Maintain visual alignment
- Prevent excessive content width
- Support responsive layouts
- Create consistent page structure

Every page should feel visually balanced regardless of screen size.

---

# Engineering Rules

Always use predefined container types.

Never define custom max-width values inside pages.

Never write:

```tsx
className="max-w-[1350px]"

className="w-[1180px]"

style={{ maxWidth: "1278px" }}
```

Never create page-specific container implementations.

---

# Container Architecture

```
Viewport

↓

Application Shell

↓

Container

↓

Grid

↓

Section

↓

Components
```

Every page must follow this hierarchy.

---

# Container Types

The application defines the following container types.

| Container | Purpose |
|------------|-----------------------------|
| fluid | Full viewport width |
| page | Standard application pages |
| dashboard | Dashboard layouts |
| content | General content |
| form | Forms |
| report | Reports |
| dialog | Dialog content |
| drawer | Drawer content |
| marketing | Landing pages |

Only these container types may be used.

---

# Fluid Container

Purpose

- Application Shell
- Navigation
- Full-width banners
- Hero sections
- Background elements

Behavior

Occupies the entire available viewport width.

---

# Page Container

Purpose

- Standard application pages
- Settings
- Profile
- Management screens

Characteristics

Centered

Maximum readable width

Responsive horizontal padding

Most application pages should use this container.

---

# Dashboard Container

Purpose

- Dashboard
- Analytics
- Executive Summary
- Monitoring

Characteristics

Optimized for large information density.

Supports dashboard grid layouts.

---

# Content Container

Purpose

- Articles
- Documentation
- Detail Pages
- Informational Screens

Prioritizes readability.

Avoid excessive line lengths.

---

# Form Container

Purpose

- Login
- Registration
- User Management
- Wizard Forms
- Settings Forms

Characteristics

Centered

Readable width

Minimal distractions

---

# Report Container

Purpose

- Financial Reports
- Statements
- Audit Reports
- Export Preview

Optimized for large structured content.

---

# Dialog Container

Purpose

- Confirmation Dialogs
- Alert Dialogs
- Authentication Dialogs
- Wizard Dialogs

Dialogs use an internal container independent of page containers.

---

# Drawer Container

Purpose

- Side Panels
- Filters
- Notifications
- Quick Edit

Drawers should provide predictable internal spacing.

---

# Marketing Container

Purpose

- Landing Pages
- Feature Pages
- Pricing
- Documentation Homepage

Allows greater visual flexibility while maintaining alignment.

---

# Maximum Width Tokens

The application defines the following maximum width tokens.

| Token | Usage |
|--------|----------------------------|
| xs | Compact dialogs |
| sm | Forms |
| md | Authentication |
| lg | Standard content |
| xl | Application pages |
| 2xl | Dashboard |
| full | Viewport |

Components consume semantic width tokens.

Never reference raw width values.

---

# Horizontal Padding

Desktop

48px

Laptop

40px

Tablet

32px

Mobile

20px

Only spacing tokens may be used.

---

# Vertical Padding

Page

48px

Section

64px

Card

24px

Dialog

24px

Drawer

24px

---

# Dashboard Layout

Dashboard uses:

Dashboard Container

↓

Dashboard Grid

↓

Widgets

↓

Cards

Container width remains consistent across dashboard pages.

---

# Forms

Forms should use the Form Container.

Large enterprise forms may use the Page Container.

Avoid full-width forms unless required.

---

# Tables

Tables occupy the full width of the active container.

Do not allow tables to exceed container boundaries.

Large datasets may scroll horizontally within the table component.

The page container must remain fixed.

---

# Charts

Charts expand to the available width of their parent container.

Charts must never overflow.

Dashboard charts inherit dashboard container width.

---

# Authentication

Authentication pages should use:

Centered Form Container

The authentication layout must avoid unnecessary horizontal expansion.

---

# Settings

Settings pages should use:

Page Container

↓

Two-column layout

↓

Content sections

The container should remain consistent across all settings pages.

---

# Reports

Reports use the Report Container.

The report container should support:

- Charts
- Tables
- Summaries
- Print layouts

---

# Landing Pages

Landing pages use the Marketing Container.

Hero sections may use Fluid Containers.

Feature sections should return to the Marketing Container.

---

# Nested Containers

Nested containers are permitted only when:

- Dialog inside Dashboard
- Wizard inside Drawer
- Report Preview
- Embedded Documentation

Avoid unnecessary container nesting.

---

# Responsive Behavior

Containers adapt through:

- Horizontal padding
- Maximum width
- Grid configuration

Containers should never cause horizontal scrolling.

---

# Overflow

Container overflow is prohibited.

If content exceeds available width:

- Wrap text
- Collapse layouts
- Stack columns
- Enable internal scrolling where appropriate

The container itself must never scroll horizontally.

---

# Sticky Layouts

Sticky navigation remains outside page containers.

Sticky toolbars remain inside page containers.

Sticky positioning must preserve container alignment.

---

# Empty States

Empty states remain centered within their parent container.

Do not stretch empty state content across the full viewport.

---

# Error States

Error pages use the Content Container.

Recovery actions remain aligned with surrounding content.

---

# Accessibility

Containers must preserve:

- Reading order
- Keyboard navigation
- Screen reader flow
- Responsive zoom

Container resizing must not affect accessibility.

---

# Performance

Use CSS utilities for width management.

Avoid deeply nested containers.

Avoid redundant wrapper elements.

Container calculations should rely on CSS rather than JavaScript.

---

# CSS Variables

Expose container configuration through CSS variables.

```
--container-xs

--container-sm

--container-md

--container-lg

--container-xl

--container-2xl

--container-full

--container-padding-x

--container-padding-y
```

---

# Tailwind Integration

Expose semantic container utilities.

Examples

```
container-page

container-dashboard

container-content

container-form

container-report

container-dialog

container-marketing
```

Application code must consume semantic container classes.

---

# Folder Structure

```
src/

layouts/

Container.tsx

PageContainer.tsx

DashboardContainer.tsx

ContentContainer.tsx

FormContainer.tsx

ReportContainer.tsx

DialogContainer.tsx

theme/

container.ts

container-tokens.ts
```

---

# Required README

Create:

```
src/layouts/README.md
```

The README must document:

- Container philosophy
- Container hierarchy
- Maximum width tokens
- Responsive behavior
- Dashboard containers
- Form containers
- Engineering rules

---

# Engineering Rules

Always use approved container types.

Always use semantic width tokens.

Always maintain consistent horizontal padding.

Always keep content centered.

Never hardcode container widths.

Never create page-specific container implementations.

Never allow containers to overflow the viewport.

---

# Definition of Done

Container implementation is complete only if:

✓ Uses approved container types

✓ Uses semantic width tokens

✓ Responsive across all breakpoints

✓ No hardcoded widths

✓ No horizontal overflow

✓ Accessible

✓ Consistent across the application

✓ Production ready

---

# Final Rule

Containers define the structural boundaries of the Smart FinTech Solutions platform.

Every page must begin with an approved container to ensure consistent alignment, predictable layouts, and a cohesive user experience.

The layout system owns containers.

Components consume approved container types only.