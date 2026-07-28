# Smart FinTech Solutions

# Color System Engineering Specification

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

This document defines the complete color system used throughout the Smart FinTech Solutions platform.

Colors are design tokens.

Colors are never implementation details.

Every component, layout, chart, icon, table, badge, and visualization must consume semantic color tokens instead of hardcoded values.

---

# Scope

This specification applies to:

- Entire Application
- Tailwind Theme
- shadcn/ui
- Charts
- Tables
- Forms
- Cards
- Navigation
- Dashboard
- Authentication
- Marketing Pages
- Empty States
- Error States
- Loading States

---

# Goals

The color system should be:

Consistent

Accessible

Professional

Enterprise Ready

Theme Aware

Scalable

Maintainable

Semantic

---

# Color Philosophy

Color should communicate meaning.

Never use color purely for decoration.

Every color must answer one question:

Why does this color exist?

---

# Engineering Principles

## Never

Never hardcode HEX values inside components.

Never use Tailwind utility colors directly.

Avoid:

```tsx
bg-red-500
text-blue-600
border-gray-300
```

Never use arbitrary color values.

Never mix different color palettes.

---

## Always

Use semantic tokens.

Examples

```
bg-background

bg-surface

bg-primary

bg-secondary

bg-success

bg-warning

bg-danger

text-foreground

text-muted-foreground

border-border
```

---

# Theme Architecture

Color Flow

```
Design Tokens

↓

CSS Variables

↓

Tailwind Theme

↓

shadcn Theme

↓

Reusable Components

↓

Application
```

Components never reference raw colors.

---

# Color Categories

The application color system consists of:

Primary

Secondary

Accent

Neutral

Background

Surface

Foreground

Border

Success

Warning

Danger

Info

Chart Colors

Financial Colors

Interactive Colors

Overlay Colors

Status Colors

Data Visualization Colors

---

# Brand Colors

The brand color should represent:

Trust

Technology

Reliability

Financial Stability

Professionalism

Never use oversaturated colors.

Brand colors should remain timeless.

---

# Primary Color

Purpose

Primary Actions

CTA Buttons

Links

Selected States

Focus Indicators

Navigation Highlights

Never overuse the primary color.

---

# Secondary Color

Purpose

Supporting Actions

Secondary Buttons

Background Accents

Section Highlights

---

# Accent Color

Purpose

Highlighting

Badges

Notifications

Tags

Status Chips

Accent colors should be used sparingly.

---

# Background Tokens

Required Tokens

Background

Background Secondary

Background Tertiary

Surface

Surface Elevated

Surface Floating

Surface Hover

Surface Active

Never place content directly on pure white or pure black.

Use layered surfaces.

---

# Foreground Tokens

Required Tokens

Foreground

Muted Foreground

Subtle Foreground

Disabled Foreground

Inverse Foreground

Link Foreground

---

# Border Tokens

Required Tokens

Border

Strong Border

Muted Border

Interactive Border

Focus Border

Selected Border

Error Border

---

# Semantic Status Colors

## Success

Represents:

Completed

Healthy

Approved

Positive

Verified

Paid

---

## Warning

Represents:

Pending

Attention

Reminder

Expiring

Review Required

---

## Danger

Represents:

Errors

Destructive Actions

Failed Transactions

Blocked Operations

Security Issues

---

## Info

Represents:

General Information

System Messages

Tips

Guidance

Announcements

---

# Financial Colors

Financial applications require dedicated colors.

## Profit

Used For

Revenue

Growth

Positive Balance

Successful Investments

Portfolio Gain

---

## Loss

Used For

Expenses

Decline

Negative Balance

Investment Loss

Failed Payments

---

## Neutral Financial

Used For

No Change

Pending Settlement

Unknown Values

Historical Data

---

# Dashboard Colors

Dashboard cards should primarily use:

Neutral Surfaces

Primary Highlights

Minimal Accent Colors

Avoid rainbow dashboards.

---

# Data Visualization Colors

Charts must use a predefined palette.

Maximum recommended colors per chart:

8

If additional categories exist:

Group into

Other

Never generate random colors.

---

# Chart Color Rules

Adjacent colors must remain distinguishable.

Maintain sufficient contrast.

Support dark mode.

Support color blindness.

Never rely solely on color.

Always support labels and legends.

---

# Interactive States

Every interactive component requires:

Default

Hover

Active

Pressed

Focused

Disabled

Selected

Loading

---

# Focus Ring

Every interactive element must have:

Visible Focus Ring

Keyboard Accessible

Accessible Contrast

Never remove focus outlines.

---

# Links

Links require:

Default

Hover

Visited

Focus

Active

Disabled

External

Links should always remain recognizable.

---

# Badges

Badge Variants

Primary

Secondary

Success

Warning

Danger

Info

Outline

Ghost

Neutral

---

# Tags

Tag Variants

Filled

Outlined

Soft

Interactive

Closable

Filter Tag

---

# Tables

Use colors for:

Selection

Hover

Sorting

Row States

Status Indicators

Avoid zebra striping unless necessary.

---

# Forms

Color communicates:

Focus

Validation

Errors

Disabled

Success

Warnings

Never rely on color alone.

Always provide icons or text.

---

# Empty States

Illustrations should use muted colors.

Primary actions should remain visually dominant.

---

# Error States

Errors require:

Background

Border

Text

Icon

Action Button

All using semantic tokens.

---

# Dark Mode

Every token must support:

Light

Dark

System Theme

Never create separate components for dark mode.

Only tokens should change.

---

# Accessibility

Minimum contrast ratio:

Normal Text

4.5:1

Large Text

3:1

Interactive Elements

WCAG AA compliant

Never communicate status using color alone.

---

# CSS Variables

All colors should be exposed through CSS variables.

Example

```
--background

--foreground

--primary

--secondary

--surface

--surface-hover

--surface-active

--border

--success

--warning

--danger

--info

--chart-1

--chart-2

--chart-3

--profit

--loss
```

Components consume variables.

Never raw HEX values.

---

# Tailwind Integration

Tailwind should expose semantic utilities.

Examples

```
bg-background

bg-surface

bg-primary

bg-success

text-foreground

text-muted-foreground

border-border
```

Never expose implementation colors.

---

# shadcn/ui Integration

All shadcn components must consume semantic tokens.

Never modify component colors individually.

Theme changes should happen globally.

---

# Folder Structure

Create dedicated theme files.

Recommended

```
src/

theme/

colors.ts

color-tokens.ts

semantic-colors.ts

chart-colors.ts

financial-colors.ts

tailwind-theme.ts
```

---

# Required Documentation

Every theme token should include:

Purpose

Usage

Examples

Accessibility Notes

Related Tokens

---

# Engineering Rules

Always use semantic tokens.

Always support light and dark themes.

Always ensure WCAG compliance.

Always use reusable design tokens.

Never hardcode colors.

Never introduce one-off color values.

Never bypass the design system.

---

# Definition of Done

Color implementation is complete only if:

✓ Uses semantic tokens

✓ No hardcoded colors

✓ Supports Light Mode

✓ Supports Dark Mode

✓ Accessible

✓ WCAG Compliant

✓ Charts use approved palette

✓ Financial colors are consistent

✓ Theme switching works globally

✓ Production Ready

---

# Final Rule

Color is part of the design language.

Components should never know what a color is.

Components should only know the semantic meaning of a color.

The design system owns implementation.

The component consumes meaning.