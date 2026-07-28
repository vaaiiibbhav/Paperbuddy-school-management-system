# Smart FinTech Solutions

# Mobile UX Patterns Reference Specification

> Version: 1.0
>
> Status: Design Reference
>
> Category: Mobile User Experience
>
> Audience: Designers, Frontend Developers, AI Coding Assistants
>
> Purpose: Define mobile-first design principles, layouts, interactions, navigation, and responsive behavior across the Smart FinTech Solutions platform.

---

# Purpose

The Smart FinTech Solutions platform must provide a first-class mobile experience for administrators, teachers, employees, parents, supervisors, and field staff.

Mobile users should be able to perform every critical business task without switching to a desktop.

The mobile interface is not a reduced version of the desktop application—it is a purpose-built experience optimized for touch interaction, limited screen space, and on-the-go productivity.

---

# Mobile Design Philosophy

Every mobile screen should answer three questions immediately.

- Where am I?
- What can I do here?
- What is the next action?

Every screen should prioritize speed over information density.

---

# Mobile Principles

Every mobile interface should be:

- Fast
- Touch Friendly
- Readable
- Accessible
- Consistent
- Minimal
- Responsive
- Offline Friendly

---

# Mobile Breakpoints

Recommended breakpoints

| Device | Width |
|---------|------:|
| Small Phone | < 480px |
| Phone | 480–767px |
| Tablet | 768–1023px |
| Desktop | ≥1024px |

Never create separate applications for mobile.

---

# Mobile Layout

```
Header

↓

Content

↓

Primary Action

↓

Bottom Navigation
```

Navigation should always remain predictable.

---

# Navigation Philosophy

Mobile navigation should minimize taps.

Users should reach major sections within two interactions.

---

# Bottom Navigation

Bottom navigation is recommended for the primary application modules.

Example

```
Dashboard

Attendance

Finance

Students

More
```

Maximum items

```
5
```

---

# Secondary Navigation

Secondary sections should use:

- Drawer
- Bottom Sheet
- Tabs

Avoid deeply nested menus.

---

# Mobile Header

Include:

- Back Button
- Page Title
- Primary Action
- Overflow Menu

Keep headers compact.

---

# Mobile Drawer

Use for:

- User Profile
- Settings
- Reports
- Administration
- Help

Drawers should close after navigation.

---

# Floating Action Button

Use only when a single primary action exists.

Examples

- Add Student
- Record Attendance
- Generate Invoice

Only one floating action button should appear per screen.

---

# Touch Targets

Minimum touch target

```
44 × 44 px
```

Preferred

```
48 × 48 px
```

Never use smaller controls.

---

# Touch Spacing

Maintain minimum spacing

```
8 px
```

Prevents accidental taps.

---

# Thumb Reach

Primary actions should remain within comfortable thumb reach.

Critical actions belong near the bottom of the screen.

---

# Typography

Minimum body text

```
16px
```

Avoid small fonts requiring zoom.

---

# Mobile Forms

Forms should be:

- Single column
- Clearly grouped
- Easy to scan
- Optimized for touch

Avoid multiple columns.

---

# Mobile Keyboard

Always trigger the correct keyboard.

Examples

Email

↓

Email Keyboard

Phone

↓

Numeric Keyboard

Amount

↓

Decimal Keyboard

Improves completion speed.

---

# Sticky Actions

Primary actions should remain visible.

Example

```
Save

Cancel
```

Pinned near the bottom of long forms.

---

# Multi-Step Forms

Use when forms exceed

```
12–15 fields
```

Display:

- Current Step
- Progress Indicator
- Next
- Previous

---

# Search

Search should remain accessible from every major module.

Support:

- Instant search
- Voice search (future)
- Recent searches
- Clear button

---

# Mobile Tables

Large tables should transform into cards.

Desktop

```
Table
```

↓

Mobile

```
Card List
```

Avoid horizontal scrolling whenever possible.

---

# Mobile Cards

Each card should contain:

- Primary Title
- Secondary Information
- Status
- Quick Actions

Cards should remain compact.

---

# Card Actions

Primary actions

- View
- Edit

Secondary actions

Overflow Menu

Avoid displaying more than three visible buttons.

---

# Lists

Lists should support:

- Infinite scrolling (when appropriate)
- Pull to refresh
- Empty state
- Loading skeleton

---

# Pull to Refresh

Suitable for:

- Dashboard
- Attendance
- Notifications
- Reports

Do not interrupt ongoing user input.

---

# Bottom Sheets

Preferred for:

- Filters
- Sort Options
- Quick Actions
- Share
- Export

Bottom sheets should be dismissible.

---

# Dialogs

Avoid large modal dialogs.

Prefer:

Bottom Sheets

↓

Drawers

↓

Fullscreen

---

# Date Picker

Mobile date selection should use:

- Native picker where appropriate
- Accessible calendar
- Large touch targets

---

# Time Picker

Support:

- Wheel selector
- Native picker
- Keyboard input

Maintain consistency.

---

# File Upload

Support:

- Camera
- Gallery
- File Browser

Preview uploads before submission.

---

# Image Capture

Support direct camera capture for:

- Profile Photo
- Attendance Proof
- Documents
- Receipts

---

# Location Features

Support:

- GPS Permission
- Current Location
- Map Preview

Useful for attendance workflows.

---

# Notifications

Mobile notifications should:

- Be concise
- Avoid blocking content
- Auto-dismiss when appropriate

Critical alerts require acknowledgement.

---

# Offline Experience

Offline mode should support:

- Viewing cached records
- Draft creation
- Pending synchronization

Clearly indicate offline status.

---

# Synchronization

Display:

```
Pending Sync

↓

Synchronizing

↓

Completed
```

Users should understand synchronization state.

---

# Connectivity

Handle:

- Slow network
- Lost connection
- Recovery
- Retry

Never silently fail.

---

# Loading States

Prefer:

- Skeletons
- Progressive loading

Avoid full-screen spinners.

---

# Empty States

Every empty mobile screen should include:

- Illustration
- Explanation
- Primary Action

Avoid blank pages.

---

# Gestures

Support:

- Swipe
- Pull to refresh
- Long press (optional)

Never hide essential functionality behind gestures alone.

---

# Swipe Actions

Suitable for:

- Archive
- Delete
- Mark Complete

Provide confirmation for destructive actions.

---

# Scrolling

Scrolling should:

- Be smooth
- Preserve position
- Avoid nested scroll containers

Users should never become disoriented.

---

# Responsive Charts

Charts should:

- Stack vertically
- Simplify legends
- Preserve readability

Avoid dense dashboards.

---

# Dashboard Layout

Recommended order

```
KPIs

↓

Charts

↓

Activity

↓

Quick Actions
```

Prioritize important information.

---

# Mobile KPI Cards

Display:

- One primary value
- Trend
- Status

Avoid excessive details.

---

# Accessibility

Support:

- Screen readers
- Keyboard navigation (external keyboards)
- High contrast
- Reduced motion
- Large touch targets

Comply with WCAG 2.2 AA.

---

# Performance

Optimize:

- Image sizes
- Lazy loading
- Virtualized lists
- Cached requests

Minimize battery usage.

---

# Security

Support:

- Secure authentication
- Biometric login (future)
- Session timeout
- Secure storage

Sensitive information should remain protected.

---

# Mobile Anti-Patterns

Avoid:

- Tiny buttons
- Dense tables
- Multi-column forms
- Horizontal scrolling
- Hover-only interactions
- Hidden navigation
- Large modal dialogs
- Excessive animations

Enterprise mobile applications prioritize efficiency.

---

# AI Implementation Rules

AI-generated mobile interfaces must:

- Follow mobile-first responsive principles
- Use single-column layouts
- Optimize for touch interaction
- Transform tables into cards
- Support bottom navigation
- Respect accessibility requirements
- Use shared design tokens
- Preserve consistent spacing and typography
- Maintain feature parity with desktop where practical

Generated mobile experiences should be fast, intuitive, and production-ready.

---

# Final Rule

Every mobile experience within Smart FinTech Solutions should enable users to complete important business tasks quickly and confidently, regardless of device size or network conditions.

Mobile interfaces must prioritize touch usability, accessibility, responsive behavior, performance, and workflow efficiency while maintaining consistency with the overall design system and enterprise architecture.