# Smart FinTech Solutions

# Spacing System Engineering Specification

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

This document defines the complete spacing system used throughout the Smart FinTech Solutions platform.

Spacing creates visual rhythm, improves readability, reduces cognitive load, and establishes consistency across every screen.

Every layout, page, component, form, table, chart, dialog, and navigation element must consume spacing tokens defined in this specification.

Spacing values must never be hardcoded.

---

# Scope

This specification applies to:

- Entire Application
- Dashboard
- Authentication
- Forms
- Tables
- Charts
- Navigation
- Dialogs
- Drawers
- Cards
- Landing Pages
- Reports
- Marketing Pages

---

# Design Philosophy

Whitespace is an intentional design element.

Spacing should:

- Organize content
- Improve readability
- Create hierarchy
- Guide user attention
- Reduce clutter
- Improve touch interactions

The interface should never feel crowded.

---

# Engineering Rules

Always use spacing tokens.

Never hardcode values.

Never write:

```tsx
className="p-[22px]"
className="mt-[19px]"
className="gap-[17px]"
```

Never mix arbitrary spacing values.

Every spacing value must come from the design system.

---

# Spacing Architecture

```
Design Tokens

↓

CSS Variables

↓

Tailwind Theme

↓

Reusable Components

↓

Application
```

---

# Base Unit

The entire application uses an **8px spacing grid**.

Every spacing token must be a multiple of 4px.

Preferred spacing values are multiples of 8px.

---

# Spacing Scale

| Token | Value |
|--------|-------|
| 0 | 0px |
| 0.5 | 2px |
| 1 | 4px |
| 2 | 8px |
| 3 | 12px |
| 4 | 16px |
| 5 | 20px |
| 6 | 24px |
| 8 | 32px |
| 10 | 40px |
| 12 | 48px |
| 16 | 64px |
| 20 | 80px |
| 24 | 96px |
| 32 | 128px |
| 40 | 160px |
| 48 | 192px |
| 64 | 256px |

Do not introduce additional spacing tokens.

---

# Padding Tokens

Padding should follow semantic roles.

Examples

Page Padding

Section Padding

Card Padding

Dialog Padding

Drawer Padding

Form Padding

Table Padding

Toolbar Padding

Navigation Padding

---

# Page Padding

Desktop

48px

Laptop

40px

Tablet

32px

Mobile

20px

Maintain consistent horizontal rhythm.

---

# Section Spacing

Distance between major sections.

Desktop

64px

Tablet

48px

Mobile

32px

---

# Card Padding

Small Card

16px

Medium Card

24px

Large Card

32px

Never mix padding sizes within similar card types.

---

# Card Gap

Default

16px

Compact

12px

Large

24px

---

# Form Spacing

Field Gap

20px

Section Gap

40px

Label Gap

8px

Helper Text Gap

6px

Button Gap

16px

---

# Input Padding

Horizontal

16px

Vertical

12px

Icon Gap

12px

---

# Button Padding

Small

8px × 12px

Medium

12px × 20px

Large

16px × 24px

Icon Buttons

Square padding only.

---

# Navigation Spacing

Sidebar Item Padding

12px

Navigation Group Gap

24px

Navigation Section Gap

40px

Icon Gap

12px

---

# Table Spacing

Cell Padding

16px

Header Padding

20px

Toolbar Gap

16px

Filter Gap

12px

Pagination Gap

24px

---

# Chart Spacing

Chart Container

24px

Legend Gap

16px

Tooltip Padding

12px

Axis Gap

12px

Dashboard Widget Gap

24px

---

# Dialog Spacing

Outer Padding

24px

Header Gap

16px

Content Gap

20px

Footer Gap

20px

Button Gap

12px

---

# Drawer Spacing

Horizontal

24px

Vertical

24px

Section Gap

32px

---

# Dashboard Layout

Widget Gap

24px

Row Gap

32px

Section Gap

48px

Page Gap

64px

---

# Grid Gap

Small

16px

Medium

24px

Large

32px

Never use arbitrary grid gaps.

---

# Flex Gap

Default

12px

Toolbar

16px

Buttons

8px

Navigation

12px

Forms

20px

---

# Stack Spacing

Small

8px

Medium

16px

Large

24px

Extra Large

32px

---

# List Spacing

Item Gap

12px

Grouped Lists

16px

Timeline

20px

Notifications

12px

---

# Badge Spacing

Horizontal

8px

Vertical

4px

Icon Gap

6px

---

# Avatar Group

Overlap

8px

Gap

4px

---

# Empty States

Illustration Gap

24px

Title Gap

12px

Description Gap

16px

Action Gap

24px

---

# Error States

Icon Gap

12px

Message Gap

16px

Button Gap

20px

---

# Loading States

Skeleton Gap

16px

Section Gap

24px

Card Gap

24px

---

# Responsive Spacing

Desktop

Uses standard spacing tokens.

Tablet

Reduce one spacing level where appropriate.

Mobile

Reduce large spacing values while maintaining readability.

Never remove spacing completely.

---

# Accessibility

Minimum touch target spacing:

8px

Minimum interactive padding:

12px

Maintain sufficient spacing for keyboard focus rings.

Never create crowded interfaces.

---

# CSS Variables

Spacing should be exposed as CSS variables.

Example

```
--space-0
--space-1
--space-2
--space-4
--space-6
--space-8
--space-12
--space-16
--space-20
--space-24
--space-32
--space-40
--space-48
--space-64
```

---

# Tailwind Integration

Expose spacing through the Tailwind theme.

Examples

```
p-4

px-6

py-3

gap-6

space-y-4

space-x-3
```

Never extend spacing inside components.

---

# Folder Structure

Create dedicated spacing configuration.

```
src/

theme/

spacing.ts

spacing-tokens.ts

layout-spacing.ts
```

---

# Required README

Create:

```
src/theme/README.md
```

The README must explain:

- Spacing philosophy
- Token system
- Responsive spacing
- Layout spacing
- Component spacing
- Engineering rules

---

# Engineering Rules

Always use spacing tokens.

Always use semantic spacing.

Always maintain vertical rhythm.

Always align to the spacing grid.

Never hardcode spacing values.

Never create one-off spacing.

Never use negative margins unless explicitly documented.

---

# Definition of Done

Spacing implementation is complete only if:

✓ Uses spacing tokens

✓ No hardcoded spacing

✓ Consistent vertical rhythm

✓ Responsive

✓ Accessible

✓ Grid aligned

✓ Production ready

---

# Final Rule

Spacing defines the structure of the interface.

A consistent spacing system creates predictable layouts, improves readability, and strengthens the overall user experience.

Every component consumes spacing tokens.

The design system owns spacing.