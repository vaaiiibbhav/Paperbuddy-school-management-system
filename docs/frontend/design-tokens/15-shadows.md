# Smart FinTech Solutions

# Shadow System Engineering Specification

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

This document defines the complete shadow system used throughout the Smart FinTech Solutions platform.

Shadows provide depth, improve visual hierarchy, indicate interaction, and separate layers without relying on additional colors or borders.

Every shadow used within the application must come from predefined design tokens.

Shadow values must never be hardcoded.

---

# Scope

This specification applies to:

- Entire Application
- Dashboard
- Cards
- Forms
- Tables
- Charts
- Navigation
- Drawers
- Dialogs
- Dropdowns
- Tooltips
- Hover Cards
- Command Palette
- Toast Notifications
- Floating Toolbars
- Search Panels

---

# Design Philosophy

Shadows should communicate depth.

They should never become visual decoration.

The interface should appear:

- Clean
- Premium
- Professional
- Modern
- Lightweight

The design language favors subtle shadows over heavy elevation.

---

# Engineering Rules

Always use semantic shadow tokens.

Never write:

```css
box-shadow: 0 5px 15px rgba(0,0,0,.2);

box-shadow: 0 0 30px #000;

style={{ boxShadow: "..." }}
```

Never hardcode shadow values.

Never mix multiple shadow systems.

---

# Shadow Architecture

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

# Shadow Principles

Shadows communicate:

- Elevation
- Interaction
- Focus
- Separation
- Floating Surfaces

Shadows must never communicate:

- Success
- Error
- Warning
- Status

Use semantic colors for state.

Use shadows only for depth.

---

# Shadow Tokens

The application consists of the following shadow tokens.

| Token | Usage |
|--------|-----------------------------|
| none | Flat Surfaces |
| xs | Low Elevation |
| sm | Cards |
| md | Hover State |
| lg | Navigation |
| xl | Dropdown |
| 2xl | Dialog |
| overlay | Critical Overlay |
| inner | Pressed Elements |

Only these shadow tokens may be used.

---

# Shadow Token Definitions

## none

Used for:

- Base Layout
- Background
- Static Containers

No visible shadow.

---

## xs

Used for:

- Thin Containers
- Dividers
- Light Floating Elements

Very subtle depth.

---

## sm

Used for:

- Cards
- Statistics Widgets
- Tables
- Forms

Default application shadow.

---

## md

Used for:

- Hovered Cards
- Active Widgets
- Interactive Panels

Should indicate interaction.

---

## lg

Used for:

- Sticky Navigation
- Floating Toolbars
- Action Bars

Creates persistent elevation.

---

## xl

Used for:

- Dropdown Menus
- Popovers
- Date Pickers
- Context Menus

Must clearly float above page content.

---

## 2xl

Used for:

- Dialogs
- Authentication
- Confirmation Windows
- Large Floating Containers

Reserved for high-priority UI.

---

## overlay

Used only for:

- Critical Alerts
- Emergency Modals
- Security Warnings

Should rarely appear.

---

## inner

Used for:

- Pressed Buttons
- Active Inputs
- Toggle Components

Represents inward interaction.

---

# Component Shadow Mapping

| Component | Shadow |
|------------|----------|
| Page | none |
| Section | none |
| Card | sm |
| Hover Card | md |
| Button | none |
| Floating Button | md |
| Input | none |
| Dialog | 2xl |
| Drawer | 2xl |
| Popover | xl |
| Dropdown | xl |
| Tooltip | lg |
| Command Palette | 2xl |
| Toast | xl |
| Navigation | lg |
| Table | sm |
| Chart | sm |

---

# Buttons

Default

No shadow.

Hover

No elevation change unless the design explicitly requires floating buttons.

Pressed

Use:

```
inner
```

Shadow must never replace animation feedback.

---

# Cards

Default

```
sm
```

Hover

```
md
```

Selected

Remain at

```
md
```

Expanded

Remain at

```
md
```

Do not continuously increase shadow intensity.

---

# Forms

Inputs

No outer shadow.

Focus

Use semantic focus ring.

Do not use shadow for validation.

Validation states must use color tokens.

---

# Tables

Table Container

```
sm
```

Sticky Toolbar

```
lg
```

Floating Filter Panel

```
xl
```

---

# Charts

Chart Container

```
sm
```

Tooltip

```
xl
```

Legend

No shadow.

---

# Navigation

Sidebar

```
lg
```

Top Navigation

```
lg
```

Floating Navigation

```
lg
```

Navigation Items

No shadow.

---

# Dialogs

Dialog Container

```
2xl
```

Backdrop

No shadow.

Use overlay with backdrop blur.

---

# Drawers

Drawer

```
2xl
```

Floating Actions

```
lg
```

---

# Dropdowns

Dropdown

```
xl
```

Nested Menus

Same shadow token.

Do not increase elevation for nesting.

---

# Tooltips

Tooltip

```
lg
```

Keep lightweight.

Avoid heavy floating appearance.

---

# Toast Notifications

Toast

```
xl
```

Stacked Toasts

Use identical shadow token.

---

# Command Palette

Always use

```
2xl
```

No additional shadow effects.

---

# Hover States

Hover may increase shadow by one token.

Example

```
sm

↓

md
```

Never skip multiple levels.

---

# Active States

Pressed components should reduce perceived elevation.

Use:

```
inner
```

or remove shadow entirely.

---

# Disabled Components

Disabled components must not appear elevated.

Remove unnecessary shadows.

---

# Dark Mode

Dark mode shadows must:

- Reduce opacity
- Avoid muddy appearance
- Preserve depth
- Work with surface colors

Borders become more important than shadow.

---

# Accessibility

Shadow must never be the only visual indicator.

Combine with:

- Color
- Border
- Focus Ring
- Motion
- Typography

Interactive state must remain understandable without shadows.

---

# Performance

Animate:

- opacity
- transform

Avoid animating:

- box-shadow
- filter
- blur

Shadow animations are expensive.

Keep shadow transitions minimal.

---

# CSS Variables

Expose shadow tokens as CSS variables.

```
--shadow-none

--shadow-xs

--shadow-sm

--shadow-md

--shadow-lg

--shadow-xl

--shadow-2xl

--shadow-overlay

--shadow-inner
```

---

# Tailwind Integration

Expose semantic utilities.

Examples

```
shadow-card

shadow-hover

shadow-navigation

shadow-dropdown

shadow-dialog

shadow-overlay

shadow-inner
```

Never expose raw shadow utilities to application code.

---

# Theme Integration

Shadow tokens must automatically support:

- Light Theme
- Dark Theme
- System Theme

Theme switching must update shadows without modifying components.

---

# Folder Structure

```
src/

theme/

shadows.ts

shadow-tokens.ts

shadow-presets.ts
```

---

# Required README

Create:

```
src/theme/README.md
```

The README must document:

- Shadow philosophy
- Token hierarchy
- Component mapping
- Theme integration
- Performance considerations
- Engineering rules

---

# Engineering Rules

Always use semantic shadow tokens.

Always map shadows to elevation.

Never hardcode box-shadow values.

Never create custom shadows.

Never animate box-shadow continuously.

Never stack multiple shadow tokens on a single component unless explicitly defined.

---

# Definition of Done

Shadow implementation is complete only if:

✓ Uses shadow tokens

✓ No hardcoded box-shadow values

✓ Theme aware

✓ Consistent across components

✓ Accessible

✓ Performance optimized

✓ Production ready

---

# Final Rule

Shadows create depth, not decoration.

Every shadow must communicate a meaningful level of elevation within the interface.

The design system owns shadow definitions.

Components consume semantic shadow tokens only.