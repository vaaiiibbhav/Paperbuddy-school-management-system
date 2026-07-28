# Smart FinTech Solutions

# Animation System Engineering Specification

> Version: 1.0
>
> Status: Active
>
> Category: Frontend Engineering Specification
>
> Owner: Frontend Engineering Team
>
> Priority: Critical

---

# Purpose

This document defines the complete motion and animation system used throughout the Smart FinTech Solutions application.

Animations are not decorative.

Animations communicate:

- Hierarchy
- State Changes
- User Feedback
- Navigation
- Relationships
- Progress
- Context

Every animation implemented in the application must conform to this specification.

---

# Scope

This specification applies to:

- Entire Application
- Layouts
- Pages
- Components
- Charts
- Tables
- Dialogs
- Drawers
- Forms
- Buttons
- Navigation
- Loading States
- Empty States
- Error States
- Dashboard Widgets

---

# Goals

The animation system should make the application feel:

Professional

Fast

Smooth

Premium

Modern

Confident

Enterprise Ready

Animations should improve usability instead of distracting users.

---

# Motion Principles

## 1. Motion Has Meaning

Every animation must communicate something useful.

Examples:

Page Change

Component Expansion

Success

Failure

Loading

Navigation

Focus

Hover

Selection

Do not animate for decoration.

---

## 2. Motion Should Feel Fast

Enterprise software should feel responsive.

Avoid slow animations.

Users should never wait for an animation to finish.

---

## 3. Motion Should Never Block Interaction

Animations should not prevent users from interacting with the interface.

Buttons should remain responsive.

Forms should remain usable.

---

## 4. Motion Should Guide Attention

Use animation to draw attention only to important UI changes.

Avoid animating everything simultaneously.

---

## 5. Consistency

Every interaction should use predefined animation tokens.

Never invent custom durations for individual components.

---

# Mandatory Libraries

The frontend must use the following libraries.

## Primary Motion Library

Framer Motion

Purpose:

- Component Animations
- Page Transitions
- Shared Layout Animations
- Gesture Animations
- Scroll Animations

---

## Motion Configuration

Use:

MotionConfig

Purpose:

Provide global transition defaults.

---

## Animate Presence

Use AnimatePresence for:

Dialogs

Pages

Drawers

Dropdowns

Menus

Notifications

Dynamic Lists

---

## LayoutGroup

Use LayoutGroup whenever shared layout animations are required.

Examples:

Dashboard Cards

Sidebar

Tabs

Accordions

Filters

---

## LazyMotion

Always use LazyMotion for production builds.

Purpose:

Reduce JavaScript bundle size.

Improve application startup performance.

---

# Global Motion Tokens

Every animation must use one of the following durations.

| Token | Duration |
|--------|----------|
| Instant | 0ms |
| Ultra Fast | 80ms |
| Fast | 120ms |
| Normal | 200ms |
| Medium | 280ms |
| Slow | 400ms |
| Very Slow | 600ms |

Never invent arbitrary durations.

---

# Easing Tokens

## Standard

```
cubic-bezier(0.22,1,0.36,1)
```

Use for:

General UI

---

## Deceleration

```
cubic-bezier(0,0,0.2,1)
```

Use for:

Entering Components

---

## Acceleration

```
cubic-bezier(0.4,0,1,1)
```

Use for:

Exiting Components

---

## Linear

Only use for:

Progress Indicators

Skeletons

Loading Bars

---

# Spring Presets

## Soft

Stiffness

180

Damping

22

Mass

1

---

## Standard

Stiffness

220

Damping

24

Mass

1

---

## Snappy

Stiffness

280

Damping

28

Mass

0.9

---

## Gentle

Stiffness

140

Damping

18

Mass

1.2

Never create custom spring values.

---

# Page Transition

Every page transition must include:

Opacity

TranslateY

Small Scale Adjustment

Recommended:

Opacity

0 → 1

TranslateY

8px → 0px

Scale

0.99 → 1

Duration

280ms

---

# Sidebar Animation

Expanded

280px

Collapsed

80px

Animation Duration

240ms

Use width interpolation.

Do not animate left positioning.

---

# Navigation Animation

Animate:

Search

Notifications

Profile Menu

Workspace Switcher

Duration

200ms

---

# Card Animation

Cards should animate:

Entrance

Hover

Selection

Loading

Refresh

Hover:

TranslateY

-2px

Scale

1.01

Duration

120ms

---

# Button Animation

Buttons should support:

Hover

Pressed

Loading

Disabled

Hover:

Scale

1.02

Pressed:

Scale

0.98

Duration

120ms

Loading buttons should never shift layout.

---

# Input Animation

Animate:

Focus

Validation

Errors

Success

Never animate text.

Only animate:

Border

Shadow

Background

---

# Table Animation

Animate:

Sorting

Filtering

Pagination

Selection

Loading

Skeleton

Avoid animating every row individually on large datasets.

---

# Chart Animation

Charts should animate only on:

Initial Load

Dataset Change

Filter Change

Never continuously animate charts.

Animations should finish within:

600ms

---

# Dialog Animation

Dialog Overlay

Fade

Dialog

Scale + Fade

Duration

220ms

Backdrop Blur

Enabled

---

# Drawer Animation

Direction

Right

TranslateX

100%

↓

0%

Duration

260ms

---

# Dropdown Animation

Fade

Scale

Duration

120ms

Never slide dropdown menus.

---

# Tooltip Animation

Fade

Small TranslateY

Duration

80ms

Tooltips should feel instant.

---

# Toast Animation

Entrance

Slide + Fade

Exit

Fade

Maximum Duration

180ms

---

# Skeleton Animation

Use shimmer animation.

Animation Duration

1.4 seconds

Infinite

Linear

Skeletons should match actual layout dimensions.

---

# Loading Indicators

Allowed:

Spinner

Skeleton

Progress Bar

Circular Progress

Linear Progress

Avoid fullscreen blocking loaders unless absolutely necessary.

---

# Stagger Animation

Use stagger only for:

Dashboard Cards

Lists

Notifications

Search Results

Maximum Delay Between Items

40ms

Maximum Total Delay

300ms

---

# Hover Effects

Allowed

Shadow

Elevation

Scale

Background

Border

Not Allowed

Bounce

Rotation

Elastic

Flash

Shake

---

# Scroll Animations

Only animate elements when they first enter the viewport.

Do not repeatedly animate on every scroll.

---

# Accessibility

Respect:

prefers-reduced-motion

When enabled:

Disable:

Scale

Slide

Parallax

Complex Motion

Replace with:

Fade

Instant State Changes

---

# Performance Requirements

Always animate:

Transform

Opacity

Never animate:

Width (unless unavoidable)

Height

Top

Left

Margin

Padding

Use GPU accelerated properties whenever possible.

---

# Engineering Rules

Always use:

Framer Motion

Motion Tokens

Spring Presets

Never:

Hardcode durations

Hardcode easing curves

Mix multiple animation libraries

Use CSS animations for complex interactions

---

# Folder Requirements

Create a dedicated motion utility module.

Recommended Structure

```
src/

lib/

motion/

motion-tokens.ts

motion-presets.ts

motion-utils.ts

motion-config.ts
```

Every reusable animation should live here.

Never duplicate motion values inside components.

---

# Definition of Done

Animation work is complete only if:

- Uses Framer Motion
- Uses predefined tokens
- Accessible
- Supports Reduced Motion
- GPU Accelerated
- No Layout Shift
- Responsive
- Smooth at 60 FPS
- No unnecessary animations
- Production Ready

---

# Final Rule

Motion is part of the product experience.

It should feel invisible, natural, and intentional.

Every animation should improve usability.

If an animation does not improve usability, it should not exist.