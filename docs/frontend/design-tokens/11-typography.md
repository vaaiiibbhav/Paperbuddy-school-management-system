# Smart FinTech Solutions

# Typography Engineering Specification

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

This document defines the complete typography system used throughout the Smart FinTech Solutions platform.

Typography is one of the primary tools for creating hierarchy, readability, trust, and consistency across the application.

Every page, component, layout, chart, table, form, dialog, notification, and report must use the typography tokens defined in this specification.

Typography values must never be hardcoded inside components.

---

# Scope

This specification applies to:

- Entire Application
- Dashboard
- Authentication
- Forms
- Tables
- Charts
- Reports
- Dialogs
- Drawers
- Navigation
- Notifications
- Landing Pages
- Marketing Pages
- Emails (where applicable)
- PDF Generation (where applicable)

---

# Design Philosophy

Typography should communicate:

- Trust
- Professionalism
- Precision
- Simplicity
- Clarity
- Financial Stability

The interface should feel similar in quality to enterprise products like:

- Stripe
- Linear
- Vercel
- GitHub
- Ramp
- Mercury
- Notion

Typography should never feel playful or decorative.

---

# Engineering Rules

Always use typography tokens.

Never hardcode:

- font-size
- font-weight
- line-height
- letter-spacing

Never use arbitrary Tailwind values.

Avoid:

```tsx
text-[15px]
font-[530]
leading-[23px]
tracking-[0.8px]
```

Always use semantic typography classes.

---

# Typography Architecture

Typography Flow

```
Design Tokens

↓

CSS Variables

↓

Tailwind Theme

↓

Reusable Typography Components

↓

Application
```

Components should consume typography tokens.

They must never define typography.

---

# Mandatory Font Family

Primary Font

```
Inter
```

Fallback

```
system-ui

Segoe UI

Roboto

Helvetica

Arial

sans-serif
```

Inter must be loaded using Next.js Font Optimization.

Never import fonts using CSS.

---

# Monospace Font

Used For

- Code
- JSON
- SQL
- IDs
- API Keys
- Financial References

Primary

```
JetBrains Mono
```

Fallback

```
ui-monospace

SFMono-Regular

Consolas

monospace
```

---

# Font Loading

Use:

```
next/font/google
```

Never use:

```
@import

Google CDN CSS
```

Fonts must be optimized.

---

# Font Sizes

| Token | Size |
|---------|------|
| xs | 12px |
| sm | 14px |
| base | 16px |
| lg | 18px |
| xl | 20px |
| 2xl | 24px |
| 3xl | 30px |
| 4xl | 36px |
| 5xl | 48px |
| 6xl | 60px |

Never invent additional font sizes.

---

# Font Weights

| Token | Weight |
|---------|----------|
| Thin | 100 |
| Extra Light | 200 |
| Light | 300 |
| Regular | 400 |
| Medium | 500 |
| Semi Bold | 600 |
| Bold | 700 |
| Extra Bold | 800 |

Do not use font-weight 900.

---

# Line Heights

| Token | Value |
|---------|----------|
| Tight | 1.15 |
| Compact | 1.3 |
| Normal | 1.5 |
| Relaxed | 1.7 |
| Loose | 2 |

Use typography tokens only.

---

# Letter Spacing

Tokens

```
Tighter

Tight

Normal

Wide

Wider
```

Negative letter spacing should only be used for large headings.

---

# Typography Roles

The application typography consists of the following semantic roles.

Display

Heading

Title

Subtitle

Section Title

Card Title

Body

Caption

Label

Helper Text

Overline

Code

Metric

Currency

Navigation

Button

Table

Status

Badge

Timeline

Chart

Tooltip

---

# Display Typography

Purpose

Landing Pages

Hero Sections

Major Statistics

Welcome Screens

Characteristics

Largest font size

Bold

Minimal usage

---

# Heading Typography

Used For

Major page headings

Dashboard titles

Settings pages

Reports

Each page should contain only one primary heading.

---

# Section Titles

Used For

Cards

Sections

Groups

Forms

Tables

Charts

Should create clear hierarchy.

---

# Body Typography

Primary content.

Must prioritize readability.

Maximum recommended paragraph width:

75 characters

Avoid extremely long paragraphs.

---

# Caption Typography

Used For

Descriptions

Metadata

Hints

Footnotes

Secondary Information

Captions should never compete with body text.

---

# Labels

Used For

Forms

Filters

Dropdowns

Checkboxes

Switches

Labels should always remain visible.

Do not rely solely on placeholders.

---

# Helper Text

Used For

Validation

Descriptions

Guidance

Input Assistance

Should remain visually secondary.

---

# Navigation Typography

Navigation should use:

Medium Weight

Consistent Size

High Contrast

Never use large headings inside navigation.

---

# Button Typography

Buttons should use:

Medium Weight

Single Line

Centered

Never wrap button text.

---

# Table Typography

Header

Semi Bold

Body

Regular

Metadata

Muted

Numeric Columns

Monospace alignment where appropriate.

---

# Chart Typography

Charts require:

Titles

Axis Labels

Legends

Tooltips

Data Labels

Maintain consistency.

---

# Financial Typography

Financial values require special handling.

Currency

Medium Weight

Large Numbers

Semi Bold

Profit

Uses financial color token.

Loss

Uses financial color token.

Never communicate profit or loss using typography alone.

Always pair with semantic colors.

---

# Number Formatting

Large values should use locale-aware formatting.

Examples

```
₹1,25,000

₹4.2M

15.8%

1,250 Users
```

Never manually concatenate formatted values.

---

# Text Alignment

Default

Left

Numeric

Right

Titles

Left

Buttons

Center

Avoid justified text.

---

# Truncation

Long text should:

Truncate

Tooltip on hover

Never overflow containers.

---

# Wrapping

Support

Word Wrapping

Line Clamp

Responsive Layout

Never allow layout breaking.

---

# Accessibility

Minimum font size

12px

Default body

16px

Support browser zoom.

Never disable zoom.

Maintain WCAG AA compliance.

---

# Responsive Typography

Typography must scale across:

Desktop

Laptop

Tablet

Mobile

Use responsive typography tokens.

Never hardcode media queries inside components.

---

# Dark Mode

Typography colors must come from semantic color tokens.

Never define text colors directly.

---

# Localization

Typography must support:

Longer translated strings

RTL compatibility

Different currency formats

Variable text lengths

---

# Performance

Load only required font weights.

Preload primary fonts.

Avoid loading unused font families.

Optimize font rendering.

---

# Folder Structure

Create dedicated typography configuration.

```
src/

theme/

typography.ts

font-tokens.ts

font-config.ts

text-styles.ts
```

---

# Required README

Create:

```
src/theme/README.md
```

The README must explain:

- Typography architecture
- Token usage
- Font loading
- Theme integration
- Responsive typography
- Dark mode support
- Engineering rules

---

# Engineering Rules

Always use semantic typography.

Always use Inter.

Always use Next Font.

Always support responsive typography.

Always support localization.

Always support accessibility.

Never hardcode typography values.

Never bypass typography tokens.

---

# Definition of Done

Typography implementation is complete only if:

✓ Uses typography tokens

✓ No hardcoded font sizes

✓ No hardcoded font weights

✓ Responsive

✓ Accessible

✓ Localized

✓ Optimized

✓ Theme aware

✓ Production ready

---

# Final Rule

Typography is a core part of the product identity.

Every text element must communicate clarity, professionalism, and trust.

Components consume typography tokens.

The design system owns typography.