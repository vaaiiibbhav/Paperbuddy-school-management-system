# Smart FinTech Solutions

# Iconography Engineering Specification

> Version: 1.0
>
> Status: Active
>
> Category: Design Tokens
>
> Owner: Frontend Engineering Team
>
> Priority: Critical

---

# Purpose

This document defines the complete iconography system used throughout the Smart FinTech Solutions platform.

Icons improve recognition, reduce cognitive load, communicate actions, and strengthen visual consistency.

Every icon displayed in the application must follow this specification.

Icons must never be selected arbitrarily.

---

# Scope

This specification applies to:

- Entire Application
- Dashboard
- Navigation
- Authentication
- Forms
- Tables
- Charts
- Cards
- Dialogs
- Drawers
- Notifications
- Empty States
- Error States
- Settings
- Reports
- Landing Pages

---

# Design Philosophy

Icons should be:

- Simple
- Consistent
- Recognizable
- Functional
- Minimal
- Accessible

Icons must support content.

Icons must never replace meaningful text.

---

# Engineering Rules

Always use the approved icon library.

Never mix multiple icon libraries.

Never import SVG icons from random sources.

Never use emoji as application icons.

Never use icons as decorative elements without purpose.

---

# Approved Icon Library

Primary Library

```
Lucide React
```

All application icons must be imported from Lucide React.

No secondary icon libraries are permitted unless documented.

---

# Icon Architecture

```
Lucide React

↓

Semantic Icon Wrapper

↓

Reusable Components

↓

Application
```

Application code should consume semantic icon components rather than raw Lucide icons where possible.

---

# Icon Categories

The application uses icons for:

- Navigation
- Actions
- Status
- Feedback
- Finance
- User Management
- Notifications
- Security
- Search
- Settings
- Data Visualization
- Files
- Communication

---

# Standard Icon Sizes

| Token | Size |
|--------|------|
| xs | 12px |
| sm | 16px |
| md | 20px |
| lg | 24px |
| xl | 32px |
| 2xl | 40px |
| 3xl | 48px |

Only these sizes may be used.

---

# Icon Stroke Width

Default

```
2
```

Dense UI

```
1.75
```

Large Illustrative Icons

```
1.5
```

Maintain consistent stroke width across similar components.

---

# Navigation Icons

Navigation icons should use:

Size

```
20px
```

Weight

Default

Alignment

Center aligned

Navigation icons should always be paired with labels.

---

# Button Icons

Small Button

16px

Medium Button

20px

Large Button

20px

Icon Only Button

20px

Loading Button

Spinner replaces icon while maintaining layout.

---

# Form Icons

Supported Locations

- Prefix
- Suffix
- Validation
- Status

Form icons must not interfere with text input.

---

# Input Status Icons

Success

Validation icon

Warning

Warning icon

Error

Alert icon

Loading

Spinner

Only one status icon may appear at a time.

---

# Table Icons

Used For

- Sorting
- Filtering
- Row Actions
- Expand/Collapse
- Status
- File Type

Table icons should remain visually secondary.

---

# Chart Icons

Charts may use icons for:

- Legends
- Categories
- Actions
- Export
- Refresh

Icons must never replace chart labels.

---

# Dashboard Icons

Dashboard cards may contain:

- Primary Icon
- Trend Indicator
- Action Icon

Limit to one primary icon per card.

---

# Notification Icons

Each notification type requires a dedicated semantic icon.

Success

Check

Warning

Triangle Alert

Error

Circle Alert

Info

Info

Security

Shield

---

# Empty State Icons

Every empty state may include one illustration icon.

Use large icon size.

Do not animate continuously.

---

# Error State Icons

Every error state should contain:

- Error Icon
- Title
- Description
- Recovery Action

The icon should reinforce the message.

---

# File Icons

Use semantic icons for:

- PDF
- Spreadsheet
- Document
- Image
- Archive
- Audio
- Video

Do not rely solely on file extensions.

---

# Financial Icons

Use dedicated icons for:

- Revenue
- Expense
- Profit
- Loss
- Wallet
- Bank
- Card
- Invoice
- Tax
- Budget
- Investment
- Analytics

Use consistent icons across the application.

---

# Status Icons

Status icons should communicate:

- Active
- Inactive
- Pending
- Approved
- Rejected
- Completed
- Processing
- Failed
- Archived

Do not reuse unrelated icons for status.

---

# Avatar Icons

Default avatar placeholder

User

Organization

Team

Role

Use semantic placeholders until an image is available.

---

# Interactive States

Icons should support:

- Default
- Hover
- Active
- Focus
- Disabled
- Selected

State changes should use semantic color tokens.

Never change icon shape between states.

---

# Icon Color

Icons must use semantic color tokens.

Examples

```
text-foreground

text-muted-foreground

text-primary

text-success

text-warning

text-danger

text-info
```

Never hardcode icon colors.

---

# Icon Animation

Icons may animate for:

- Loading
- Expand
- Collapse
- Refresh
- Success
- Progress

Animations must follow the animation system specification.

Continuous decorative animation is prohibited.

---

# Accessibility

Decorative icons

```
aria-hidden="true"
```

Interactive icons

Must include accessible labels.

Buttons containing only icons must always define:

```
aria-label
```

Icons must never be the only way to communicate meaning.

---

# Responsive Behavior

Icon sizes remain consistent.

Only layout changes responsively.

Do not scale icons independently based on screen size.

---

# Dark Mode

Icons inherit semantic color tokens.

No component should manually define icon colors.

---

# Performance

Import icons individually.

Example

```tsx
import { Search } from "lucide-react";
```

Avoid importing the complete library.

Reuse icon components where possible.

---

# Icon Wrapper

Create a reusable icon wrapper component.

Responsibilities

- Standardize sizes
- Standardize colors
- Accessibility
- Loading states
- Theme compatibility

Application code should use the wrapper whenever possible.

---

# Folder Structure

```
src/

components/

icons/

Icon.tsx

StatusIcon.tsx

FinancialIcon.tsx

NavigationIcon.tsx

FileIcon.tsx

theme/

icon-tokens.ts

icon-sizes.ts
```

---

# Required README

Create:

```
src/components/icons/README.md
```

The README must document:

- Approved icon library
- Icon sizes
- Semantic icon usage
- Accessibility
- Import rules
- Theme integration
- Engineering rules

---

# Engineering Rules

Always use Lucide React.

Always use semantic icon colors.

Always use predefined icon sizes.

Always provide accessible labels for interactive icons.

Never hardcode icon sizes.

Never hardcode icon colors.

Never mix icon libraries.

Never use icons without semantic meaning.

---

# Definition of Done

Icon implementation is complete only if:

✓ Uses Lucide React

✓ Uses semantic color tokens

✓ Uses predefined sizes

✓ Accessible

✓ Theme aware

✓ Responsive

✓ Optimized imports

✓ Consistent across the application

✓ Production ready

---

# Final Rule

Icons are part of the application's visual language.

Every icon must communicate a clear purpose, remain consistent across the interface, and integrate seamlessly with the design system.

The design system owns iconography.

Components consume semantic icon tokens and reusable icon components.