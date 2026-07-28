# Smart FinTech Solutions

# Theme System Engineering Specification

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

This document defines the complete theme architecture for the Smart FinTech Solutions platform.

The theme system controls the visual appearance of the application while keeping every component implementation unchanged.

Theme changes must occur entirely through design tokens.

Components must never contain theme-specific logic.

---

# Scope

This specification applies to:

- Entire Application
- Dashboard
- Authentication
- Landing Pages
- Navigation
- Forms
- Tables
- Charts
- Dialogs
- Drawers
- Popovers
- Tooltips
- Notifications
- Empty States
- Error States
- Marketing Pages

---

# Design Philosophy

The application supports multiple visual themes using a single component system.

Themes change presentation.

Themes never change behavior.

A component should render identically regardless of the active theme.

Only design tokens should change.

---

# Supported Themes

The application supports the following themes.

| Theme | Description |
|--------|-------------|
| Light | Default application theme |
| Dark | Optimized low-light theme |
| System | Automatically follows operating system preference |

No additional themes may be introduced without updating this specification.

---

# Theme Architecture

```
Design Tokens

↓

CSS Variables

↓

Theme Provider

↓

Tailwind Configuration

↓

shadcn/ui Components

↓

Application Components
```

Application components must never directly determine colors.

---

# Mandatory Library

Theme management must use:

```
next-themes
```

Responsibilities

- Theme persistence
- System preference detection
- Theme switching
- SSR compatibility

No alternative theme library may be used.

---

# Theme Provider

A single global Theme Provider must wrap the application.

Responsibilities

- Active theme management
- System theme detection
- Persistent user preference
- Theme synchronization

Multiple theme providers are prohibited.

---

# Theme Persistence

The selected theme must persist across:

- Page Refresh
- Browser Restart
- Authentication
- Navigation

The user's preference must always take precedence over the system theme.

---

# Theme Switching

Theme switching must update:

- Colors
- Borders
- Shadows
- Glass surfaces
- Charts
- Icons
- Focus rings
- Code blocks
- Scrollbars
- Skeleton loaders

Theme switching must not require a page reload.

---

# Theme Tokens

Every theme must define values for:

Background

Foreground

Primary

Secondary

Accent

Surface

Muted

Border

Input

Ring

Success

Warning

Danger

Info

Chart Colors

Financial Colors

Glass Tokens

Shadow Tokens

Radius Tokens

Typography Tokens

Spacing Tokens

Animation Tokens

Every token must exist in every supported theme.

---

# Semantic Color Mapping

Components consume semantic tokens only.

Examples

```
background

foreground

primary

secondary

muted

accent

card

popover

destructive

border

input

ring
```

Components must never reference hexadecimal values.

---

# Theme Responsibilities

The theme system owns:

- Colors
- Shadows
- Borders
- Focus Rings
- Glass Effects
- Surface Hierarchy
- Chart Palette
- Financial Palette

The component owns:

- Layout
- Behavior
- Accessibility
- Interaction
- Business Logic

---

# Component Behavior

Changing the active theme must never modify:

- Component Structure
- Component State
- Component Logic
- Validation
- Navigation
- Accessibility
- Keyboard Behavior

Only visual presentation changes.

---

# Light Theme

Characteristics

- High readability
- Bright surfaces
- Low visual noise
- Clear separation
- Professional appearance

Primary working environment.

---

# Dark Theme

Characteristics

- Reduced eye strain
- Balanced contrast
- Lower shadow intensity
- Improved border visibility
- Reduced brightness

Dark mode must not simply invert colors.

Each token requires a dedicated dark value.

---

# System Theme

When enabled

The application follows the operating system preference.

If the operating system changes while the application is open,

the application should automatically update.

---

# Chart Themes

Charts must automatically adapt.

Update

- Grid lines
- Labels
- Tooltips
- Axis
- Legend
- Background
- Data colors

Charts must remain readable in every theme.

---

# Table Themes

Tables must automatically update:

- Background
- Hover
- Selection
- Border
- Header
- Footer

No component-level overrides.

---

# Form Themes

Forms must automatically update:

- Input Background
- Border
- Placeholder
- Helper Text
- Focus Ring
- Validation Colors

Inputs remain fully accessible.

---

# Navigation Themes

Navigation automatically updates:

- Background
- Icons
- Active Item
- Hover
- Dividers
- Search

Navigation layout never changes.

---

# Dialog Themes

Dialogs update:

- Surface
- Overlay
- Shadow
- Border
- Close Button
- Focus Ring

Animations remain unchanged.

---

# Notification Themes

Toast notifications update:

- Background
- Border
- Icon Color
- Text Color

Notification behavior remains unchanged.

---

# Empty State Themes

Empty states automatically update:

- Illustration Colors
- Text
- Icons
- Background
- Actions

---

# Error State Themes

Error states continue using semantic danger tokens.

Theme switching must never reduce visibility.

---

# Focus Ring

Focus indicators must remain visible in every theme.

Focus rings must meet accessibility requirements.

Focus rings must never disappear because of theme changes.

---

# Scrollbars

Application scrollbars should support:

- Light Theme
- Dark Theme

Scrollbar styling must remain subtle.

---

# Code Blocks

Code blocks must support:

- Syntax Highlighting
- Theme Switching
- Accessible Contrast

---

# Images

Images should not be modified by theme switching.

If an illustration requires dark mode,

provide dedicated assets.

---

# Icons

Icons inherit semantic color tokens.

Icons must not define theme-specific colors.

---

# Accessibility

Every supported theme must satisfy:

WCAG AA

Interactive contrast

Focus visibility

Readable typography

Accessible charts

Theme switching must not reduce accessibility.

---

# Performance

Theme switching should:

- Avoid unnecessary re-renders
- Avoid layout shifts
- Avoid page refreshes
- Avoid flashing incorrect themes

Theme changes should complete immediately.

---

# CSS Variables

Expose all theme values through CSS variables.

Example

```
--background

--foreground

--card

--popover

--primary

--secondary

--muted

--accent

--border

--input

--ring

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

No component should directly define these values.

---

# Tailwind Integration

Tailwind must expose semantic utilities.

Examples

```
bg-background

bg-card

text-foreground

border-border

ring-ring

text-muted-foreground

bg-primary
```

Never expose raw implementation colors.

---

# shadcn/ui Integration

All shadcn/ui components must inherit theme values automatically.

Theme customization must occur through global tokens.

Component source files must remain unchanged.

---

# Folder Structure

```
src/

theme/

theme-provider.tsx

theme-config.ts

theme-tokens.ts

light-theme.ts

dark-theme.ts

system-theme.ts

css-variables.ts
```

---

# Required README

Create:

```
src/theme/README.md
```

The README must document:

- Theme architecture
- Theme provider
- CSS variable strategy
- Semantic token usage
- Theme switching
- Theme persistence
- Light and dark themes
- System theme
- Engineering rules

---

# Engineering Rules

Always use semantic theme tokens.

Always use CSS variables.

Always use next-themes.

Always support Light, Dark, and System themes.

Never hardcode theme values.

Never create theme-specific components.

Never duplicate components for different themes.

Never bypass the design system.

---

# Definition of Done

Theme implementation is complete only if:

✓ Supports Light Theme

✓ Supports Dark Theme

✓ Supports System Theme

✓ Uses semantic tokens

✓ Uses CSS variables

✓ Uses next-themes

✓ No hardcoded colors

✓ No duplicated components

✓ Accessible

✓ No layout shift during theme changes

✓ Production ready

---

# Final Rule

The theme system is responsible for the visual identity of the application.

Components remain completely independent of individual themes.

Every visual change must originate from design tokens.

The design system owns themes.

Components consume semantic tokens only.