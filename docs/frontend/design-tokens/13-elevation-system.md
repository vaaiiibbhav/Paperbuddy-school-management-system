# Smart FinTech Solutions

# Elevation System Engineering Specification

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

This document defines the complete elevation system used throughout the Smart FinTech Solutions platform.

Elevation creates visual hierarchy without relying on excessive colors or borders.

Every component must communicate its importance through a consistent elevation model.

Elevation must never be randomly assigned.

---

# Scope

This specification applies to:

- Entire Application
- Dashboard
- Cards
- Dialogs
- Drawers
- Popovers
- Tooltips
- Navigation
- Floating Action Panels
- Command Palette
- Dropdowns
- Menus
- Tables
- Charts

---

# Design Philosophy

Elevation represents depth.

More elevation means:

- Higher importance
- Temporary interaction
- User focus
- Floating interface

Less elevation means:

- Background information
- Passive UI
- Stable layouts

Use elevation to establish hierarchy instead of visual clutter.

---

# Engineering Rules

Never use random shadows.

Never hardcode:

```css
box-shadow: ...
```

Never invent new elevation values.

Always consume predefined elevation tokens.

---

# Elevation Architecture

```
Elevation Tokens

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

# Elevation Levels

The application consists of seven elevation levels.

| Level | Usage |
|---------|-----------------------------|
| 0 | Base Surface |
| 1 | Cards |
| 2 | Hover Cards |
| 3 | Navigation |
| 4 | Popovers |
| 5 | Dialogs |
| 6 | Command Palette |
| 7 | Critical Overlay |

Never create additional levels.

---

# Elevation Level 0

Purpose

Application Background

Page Surface

Main Layout

Characteristics

No Shadow

Subtle Background

Border Optional

---

# Elevation Level 1

Purpose

Cards

Statistics

Forms

Widgets

Tables

Characteristics

Very Soft Shadow

Subtle Border

No Blur

---

# Elevation Level 2

Purpose

Hovered Cards

Selected Widgets

Interactive Containers

Characteristics

Slightly Increased Shadow

Higher Contrast Border

Used only during interaction.

---

# Elevation Level 3

Purpose

Sticky Navigation

Sidebar

Top Navigation

Floating Toolbars

Characteristics

Medium Shadow

Persistent Elevation

Never distract from page content.

---

# Elevation Level 4

Purpose

Dropdown Menus

Context Menus

Date Pickers

Tooltips

Hover Cards

Characteristics

Clearly above navigation.

Small floating appearance.

---

# Elevation Level 5

Purpose

Dialogs

Confirmation Modals

Authentication Popups

Characteristics

Strong focus.

Background dimming required.

Backdrop blur enabled.

---

# Elevation Level 6

Purpose

Command Palette

Quick Search

Global Actions

Characteristics

Highest interactive layer.

Always centered.

Dominant visual focus.

---

# Elevation Level 7

Purpose

Critical Overlays

Emergency Alerts

Blocking Actions

Security Warnings

Characteristics

Reserved for exceptional situations.

Should rarely be used.

---

# Shadow Tokens

Every elevation level maps to a shadow token.

| Token | Usage |
|--------|-------------------------|
| shadow-xs | Level 1 |
| shadow-sm | Level 2 |
| shadow-md | Level 3 |
| shadow-lg | Level 4 |
| shadow-xl | Level 5 |
| shadow-2xl | Level 6 |
| shadow-overlay | Level 7 |

Never apply raw shadow values.

---

# Border Rules

Lower elevations should use:

Soft Borders

Higher elevations should use:

Reduced Borders

Shadow becomes more important than borders.

---

# Hover Elevation

Interactive components should elevate only one level.

Example

Card

Level 1

↓

Hover

Level 2

Never jump multiple levels.

---

# Active State

Pressed components should reduce elevation.

Example

Button

Level 2

↓

Pressed

Level 1

Creates natural tactile feedback.

---

# Cards

Default

Level 1

Hover

Level 2

Selected

Level 2

Expanded

Level 3

---

# Dashboard Widgets

Default

Level 1

Hover

Level 2

Expanded

Level 3

Drag State

Level 4

---

# Navigation

Sidebar

Level 3

Top Navigation

Level 3

Bottom Navigation

Level 3

---

# Dialogs

Overlay

Level 7

Dialog Surface

Level 5

Dialog Actions

Remain inside same elevation.

Do not stack multiple dialog elevations.

---

# Drawers

Drawer

Level 5

Overlay

Level 7

---

# Dropdowns

Always

Level 4

Never exceed dialog elevation.

---

# Tooltips

Always

Level 4

Tooltips should never appear above dialogs.

---

# Command Palette

Always

Level 6

Only one command palette may exist at a time.

---

# Floating Buttons

Floating Action Button

Level 3

Hover

Level 4

Pressed

Level 2

---

# Notifications

Toast

Level 4

Notification Drawer

Level 5

Alert Banner

Embedded

No additional elevation.

---

# Tables

Tables remain

Level 1

Sticky Header

Level 2

Floating Toolbar

Level 3

---

# Charts

Chart Container

Level 1

Tooltip

Level 4

Legend

Level 1

---

# Authentication

Login Card

Level 2

Verification Dialog

Level 5

OTP Dialog

Level 5

---

# Blur System

Only use backdrop blur on:

Dialogs

Drawers

Command Palette

Glass Navigation

Never blur normal cards.

---

# Z-Index Mapping

| Elevation | Z-Index |
|------------|----------|
| Base | 0 |
| Sticky Content | 10 |
| Navigation | 100 |
| Dropdown | 200 |
| Popover | 300 |
| Drawer | 400 |
| Dialog | 500 |
| Command Palette | 600 |
| Toast | 700 |
| Critical Overlay | 800 |

Never use arbitrary z-index values.

Never use:

9999

10000

999999

All z-index values must map to elevation tokens.

---

# Dark Mode

Dark mode requires:

Reduced shadow opacity.

Greater reliance on borders.

Avoid heavy shadows.

---

# Accessibility

Elevation must never be the only indicator.

Combine with:

Border

Color

Focus

Animation

Icons

Labels

---

# Performance

Use GPU accelerated rendering.

Avoid stacking multiple heavy shadows.

Avoid excessive backdrop blur.

Never animate box-shadow continuously.

Prefer opacity and transform animations.

---

# CSS Variables

Expose elevation through CSS variables.

Example

```
--shadow-xs

--shadow-sm

--shadow-md

--shadow-lg

--shadow-xl

--shadow-2xl

--shadow-overlay
```

---

# Tailwind Integration

Expose semantic utilities.

Examples

```
shadow-card

shadow-hover

shadow-dialog

shadow-popover

shadow-command

shadow-overlay
```

Never use arbitrary shadow utilities.

---

# Folder Structure

Create dedicated elevation configuration.

```
src/

theme/

elevation.ts

shadow-tokens.ts

z-index.ts
```

---

# Required README

Create:

```
src/theme/README.md
```

The README must explain:

- Elevation philosophy
- Shadow tokens
- Z-index hierarchy
- Overlay behavior
- Dark mode handling
- Engineering rules

---

# Engineering Rules

Always use elevation tokens.

Always use semantic shadow utilities.

Always map z-index to elevation.

Never hardcode shadows.

Never hardcode z-index.

Never create floating components without an elevation level.

---

# Definition of Done

Elevation implementation is complete only if:

✓ Uses elevation tokens

✓ Uses semantic shadow utilities

✓ Uses z-index tokens

✓ No hardcoded shadows

✓ No arbitrary z-index values

✓ Dark mode optimized

✓ Accessible

✓ Performance optimized

✓ Production ready

---

# Final Rule

Elevation establishes hierarchy.

Users should understand what deserves attention without consciously thinking about it.

Every floating element must have a defined elevation level.

The design system owns elevation.

Components only consume elevation tokens.