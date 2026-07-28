# Smart FinTech Solutions

# Border Radius Engineering Specification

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

This document defines the complete border radius system used throughout the Smart FinTech Solutions platform.

Border radius contributes to the visual identity, usability, and consistency of the interface.

Every component must use predefined border radius tokens.

Border radius values must never be hardcoded.

---

# Scope

This specification applies to:

- Entire Application
- Buttons
- Cards
- Inputs
- Tables
- Charts
- Dialogs
- Drawers
- Navigation
- Dropdowns
- Badges
- Tags
- Avatars
- Images
- Tooltips
- Toasts
- Progress Indicators
- Skeleton Loaders

---

# Design Philosophy

The application follows a modern enterprise design language.

Border radius should create interfaces that feel:

- Professional
- Clean
- Structured
- Trustworthy
- Consistent

Rounded corners should soften the interface without making it playful.

Excessive rounding is prohibited.

---

# Engineering Rules

Always use border radius tokens.

Never hardcode values.

Never write:

```tsx
rounded-[11px]

rounded-[19px]

style={{ borderRadius: "13px" }}
```

Never invent new radius values.

---

# Radius Architecture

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

# Radius Scale

| Token | Value |
|--------|---------|
| none | 0px |
| xs | 2px |
| sm | 4px |
| md | 6px |
| lg | 8px |
| xl | 12px |
| 2xl | 16px |
| 3xl | 24px |
| full | 9999px |

Only these radius values may be used.

---

# Component Radius Mapping

| Component | Radius |
|------------|---------|
| Buttons | lg |
| Inputs | lg |
| Textareas | lg |
| Select | lg |
| Cards | xl |
| Dashboard Widgets | xl |
| Tables | xl |
| Charts | xl |
| Dialogs | 2xl |
| Drawers | 2xl |
| Dropdown Menus | lg |
| Popovers | lg |
| Tooltips | md |
| Badges | full |
| Pills | full |
| Avatars | full |
| Progress Bars | full |
| Skeletons | lg |
| Images | xl |

Components must use their assigned radius token.

---

# Buttons

Default

```
lg
```

Primary

```
lg
```

Secondary

```
lg
```

Ghost

```
lg
```

Outline

```
lg
```

Destructive

```
lg
```

Loading

Must preserve the same radius.

---

# Form Controls

Inputs

```
lg
```

Textarea

```
lg
```

Checkbox

```
sm
```

Radio

```
full
```

Switch

```
full
```

OTP Fields

```
lg
```

Date Picker

```
lg
```

---

# Cards

Cards should use:

```
xl
```

Nested cards should keep the same radius.

Do not progressively increase radius.

---

# Tables

Container

```
xl
```

Rows

No radius

Header

Inherits container

Expandable sections

```
lg
```

Sticky headers must not introduce new radius values.

---

# Charts

Chart Container

```
xl
```

Tooltip

```
lg
```

Legend

No radius unless interactive.

---

# Navigation

Sidebar

No outer radius

Navigation Items

```
lg
```

Active Navigation Item

```
lg
```

Breadcrumb Chips

```
full
```

---

# Dialogs

Dialog Container

```
2xl
```

Confirmation Dialog

```
2xl
```

Alert Dialog

```
2xl
```

Authentication Dialog

```
2xl
```

---

# Drawers

Drawer Panel

```
2xl
```

Only visible edges should appear rounded.

---

# Dropdowns

Dropdown

```
lg
```

Context Menu

```
lg
```

Command Palette

```
2xl
```

---

# Tooltips

Tooltip

```
md
```

Tooltip arrow should visually match the container.

---

# Toast Notifications

Toast Container

```
xl
```

Action Button

Uses button radius token.

---

# Badges

Status Badge

```
full
```

Notification Badge

```
full
```

Filter Chip

```
full
```

Tag

```
full
```

---

# Avatars

User Avatar

```
full
```

Team Avatar

```
full
```

Organization Logo

May use

```
lg
```

if brand guidelines require.

---

# Images

Profile Images

```
full
```

Dashboard Images

```
xl
```

Document Preview

```
lg
```

Marketing Images

```
2xl
```

---

# Empty States

Illustration Container

```
xl
```

Action Button

Uses button radius token.

---

# Error States

Alert Container

```
xl
```

Action Button

Uses button radius token.

---

# Loading Components

Skeleton Card

```
lg
```

Skeleton Button

Uses button radius token.

Skeleton Avatar

```
full
```

---

# Interactive States

Hover

Must preserve border radius.

Pressed

Must preserve border radius.

Focused

Must preserve border radius.

Disabled

Must preserve border radius.

Loading

Must preserve border radius.

Radius should never animate.

---

# Responsive Behavior

Border radius remains consistent across:

Desktop

Laptop

Tablet

Mobile

Do not change radius values based on screen size.

---

# Dark Mode

Border radius remains unchanged.

Only colors and elevation change.

---

# Accessibility

Border radius must not reduce usability.

Interactive components must maintain:

- Visible focus indicators
- Clear boundaries
- Adequate touch targets

---

# Performance

Border radius is inexpensive.

Avoid clipping large animated elements with excessive nested rounded containers.

Minimize unnecessary overflow clipping.

---

# CSS Variables

Expose radius tokens through CSS variables.

Example

```
--radius-none

--radius-xs

--radius-sm

--radius-md

--radius-lg

--radius-xl

--radius-2xl

--radius-3xl

--radius-full
```

---

# Tailwind Integration

Expose semantic radius utilities.

Examples

```
rounded-input

rounded-card

rounded-dialog

rounded-button

rounded-avatar

rounded-badge

rounded-tooltip
```

Never use arbitrary radius utilities.

---

# Folder Structure

Create dedicated radius configuration.

```
src/

theme/

border-radius.ts

radius-tokens.ts
```

---

# Required README

Create:

```
src/theme/README.md
```

The README must explain:

- Radius philosophy
- Token definitions
- Component mappings
- Theme integration
- Engineering rules

---

# Engineering Rules

Always use radius tokens.

Always use semantic utilities.

Never hardcode radius values.

Never invent one-off radius values.

Never animate border radius.

Maintain consistent visual language.

---

# Definition of Done

Border radius implementation is complete only if:

✓ Uses radius tokens

✓ No hardcoded radius values

✓ Consistent across components

✓ Theme integrated

✓ Responsive

✓ Accessible

✓ Production ready

---

# Final Rule

Border radius is part of the visual identity of the product.

Every component must use predefined radius tokens to ensure a consistent, professional, and predictable user experience.

The design system owns border radius.

Components only consume radius tokens.