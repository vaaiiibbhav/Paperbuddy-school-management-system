# Smart FinTech Solutions

# Card Components Engineering Specification

> Version: 1.0
>
> Status: Active
>
> Category: Component System
>
> Owner: Frontend Engineering Team
>
> Priority: Critical

---

# Purpose

This document defines every reusable card component used throughout the Smart FinTech Solutions platform.

Cards are the primary surface for presenting grouped information, metrics, actions, and business content.

Every feature displaying grouped content must use the standardized card component library.

Custom card implementations are prohibited.

---

# Scope

This specification applies to:

- Dashboard Widgets
- KPI Cards
- Analytics
- Employee Cards
- User Cards
- Finance Cards
- Reports
- Notifications
- Activity Timeline
- Profile Pages
- Settings
- Landing Pages

---

# Design Philosophy

Cards should:

- Group related information
- Improve readability
- Emphasize important content
- Support quick actions
- Scale across layouts

A card represents a single logical unit of information.

Cards should never become miniature pages.

---

# Card Architecture

```
Card

↓

Header

↓

Body

↓

Footer (Optional)

↓

Actions (Optional)
```

Every reusable card follows this structure.

---

# Component Library

The application defines the following reusable card components.

| Component | Purpose |
|------------|----------|
| Card | Base component |
| CardHeader | Header section |
| CardBody | Main content |
| CardFooter | Footer actions |
| KPICard | Dashboard metrics |
| MetricCard | Single metric |
| StatCard | Statistics |
| UserCard | User information |
| EmployeeCard | Employee details |
| ProfileCard | Profile summary |
| FinanceCard | Financial summaries |
| ReportCard | Report previews |
| ActivityCard | Timeline items |
| NotificationCard | Notifications |
| ChartCard | Chart wrapper |
| SummaryCard | General summaries |
| CardSkeleton | Loading |
| CardEmpty | Empty state |
| CardError | Error state |

Only these reusable components may be used.

---

# Base Card Structure

```
Card

├── Header

├── Body

└── Footer
```

Sections remain optional depending on use case.

---

# Card Header

The header may contain:

- Title
- Subtitle
- Badge
- Status
- Avatar
- Actions

Only one primary title is permitted.

---

# Card Body

Contains the primary content.

Examples

- Text
- Metrics
- Forms
- Tables
- Charts
- Lists
- Images

The body should remain uncluttered.

---

# Card Footer

The footer may contain:

- Buttons
- Links
- Metadata
- Summary
- Last Updated

Avoid placing primary business content in the footer.

---

# Card Actions

Supported actions include:

- Edit
- Delete
- Export
- Refresh
- Share
- More Menu

Actions belong in the header unless specified otherwise.

---

# Card Variants

Supported variants

- Default
- Elevated
- Outlined
- Filled
- Interactive
- Glass

Variants consume design tokens.

---

# KPI Card

Purpose

Display high-priority business metrics.

Contents

- Icon
- Title
- Value
- Trend
- Percentage Change
- Sparkline (Optional)

Used primarily on dashboards.

---

# Metric Card

Displays:

- Metric Name
- Numeric Value
- Unit
- Comparison

Supports compact layouts.

---

# Stat Card

Displays:

- Label
- Statistic
- Description

Supports:

- Success
- Warning
- Error
- Neutral

---

# User Card

Displays:

- Avatar
- Name
- Email
- Role
- Status

Optional

- Quick Actions

---

# Employee Card

Displays:

- Employee Photo
- Name
- Department
- Position
- Status
- Attendance

Supports quick navigation.

---

# Profile Card

Displays:

- Avatar
- Name
- Bio
- Contact Information
- Organization

---

# Finance Card

Displays:

- Revenue
- Expenses
- Profit
- Balance
- Currency
- Trend

Supports financial formatting.

---

# Report Card

Displays:

- Report Title
- Description
- Generated Date
- Status
- Download Action

---

# Activity Card

Displays:

- Actor
- Activity
- Timestamp
- Status
- Related Entity

Used in timelines.

---

# Notification Card

Displays:

- Icon
- Title
- Message
- Timestamp
- Read Status

Supports swipe actions on mobile.

---

# Chart Card

Wraps a chart component.

Contains:

- Header
- Chart
- Legend
- Footer (Optional)

All dashboard charts use Chart Cards.

---

# Summary Card

Displays summarized information.

Examples

- Monthly Summary
- Attendance Summary
- Financial Summary

---

# Card Sizes

Supported sizes

```
xs

sm

md

lg

xl
```

Size definitions use spacing and layout tokens.

---

# Card States

Every card supports:

- Default
- Hover
- Focus
- Selected
- Disabled
- Loading
- Empty
- Error

State behavior remains consistent.

---

# Interactive Cards

Interactive cards support:

- Keyboard navigation
- Focus ring
- Hover feedback
- Press state

Interactive cards use semantic buttons or links.

---

# Loading State

Loading cards display:

- Skeleton Header
- Skeleton Content
- Skeleton Footer

Card dimensions remain stable.

---

# Empty State

Empty cards include:

- Illustration
- Title
- Description
- Optional Action

Empty cards preserve layout consistency.

---

# Error State

Error cards include:

- Error Icon
- Message
- Retry Action

Errors remain localized.

---

# Elevation

Elevation is controlled exclusively through elevation tokens.

Hardcoded shadows are prohibited.

---

# Borders

Borders consume semantic border tokens.

Card borders remain consistent across themes.

---

# Radius

Cards use approved radius tokens.

Custom border radius values are prohibited.

---

# Spacing

Internal spacing uses spacing tokens.

Padding remains consistent across all card types.

---

# Accessibility

Cards must support:

- Keyboard navigation
- Screen readers
- Focus visibility
- Semantic headings
- Accessible actions

Interactive cards require accessible labels.

---

# Responsive Behavior

Desktop

Grid-based layouts.

Tablet

Reduced columns.

Mobile

Single-column stacking.

Cards adapt without changing content hierarchy.

---

# Animation

Cards may animate:

- Hover
- Selection
- Loading
- Expansion

Animations follow the Animation System.

---

# Performance

Cards should:

- Avoid unnecessary re-renders
- Memoize expensive content
- Lazy-load heavy children
- Keep DOM depth minimal

---

# Styling

Cards consume:

- Color Tokens
- Elevation Tokens
- Radius Tokens
- Typography Tokens
- Motion Tokens
- Spacing Tokens

Hardcoded styling values are prohibited.

---

# Component API

```
<Card />

<CardHeader />

<CardBody />

<CardFooter />

<KPICard />

<MetricCard />

<StatCard />

<UserCard />

<EmployeeCard />

<ProfileCard />

<FinanceCard />

<ReportCard />

<ActivityCard />

<NotificationCard />

<ChartCard />

<SummaryCard />

<CardSkeleton />

<CardEmpty />

<CardError />
```

---

# Folder Structure

```
src/

components/

cards/

Card.tsx

CardHeader.tsx

CardBody.tsx

CardFooter.tsx

KPICard.tsx

MetricCard.tsx

StatCard.tsx

UserCard.tsx

EmployeeCard.tsx

ProfileCard.tsx

FinanceCard.tsx

ReportCard.tsx

ActivityCard.tsx

NotificationCard.tsx

ChartCard.tsx

SummaryCard.tsx

CardSkeleton.tsx

CardEmpty.tsx

CardError.tsx

card.types.ts

card.variants.ts

card.tokens.ts

index.ts

README.md
```

---

# Required README

Create:

```
src/components/cards/README.md
```

The README must document:

- Card architecture
- Component variants
- Card hierarchy
- Accessibility
- Responsive behavior
- Engineering rules

---

# Engineering Rules

Always use reusable card components.

Always separate header, body, and footer.

Always use design tokens.

Always support loading, empty, and error states.

Always preserve accessibility.

Never hardcode spacing.

Never hardcode shadows.

Never create feature-specific base card implementations.

Never overload cards with unrelated content.

---

# Definition of Done

Card components are complete only if:

✓ All reusable card types implemented

✓ Responsive

✓ Accessible

✓ Theme-aware

✓ Loading state implemented

✓ Empty state implemented

✓ Error state implemented

✓ Uses design tokens

✓ Storybook documented

✓ Unit tested

✓ Production ready

---

# Final Rule

Cards are the foundational content containers of the Smart FinTech Solutions platform.

Every grouped piece of information must be presented using the standardized card component library to ensure consistency, scalability, accessibility, and maintainability.

The component library owns all reusable card behavior, styling, and structure.

Feature modules consume approved card components without modifying their core implementation.