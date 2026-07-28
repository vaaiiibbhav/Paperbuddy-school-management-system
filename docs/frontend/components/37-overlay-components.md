# Smart FinTech Solutions

# Overlay Components Engineering Specification

> Version: 1.0
>
> Status: Active
>
> Category: Component System
>
> Owner: Frontend Engineering Team
>
> Priority: Critical

---

# Purpose

This document defines every reusable overlay component used throughout the Smart FinTech Solutions platform.

Overlay components temporarily appear above application content to present additional information, collect user input, request confirmation, or provide contextual actions without navigating away from the current page.

Every overlay must use the standardized overlay component library.

Custom overlay implementations are prohibited.

---

# Scope

This specification applies to:

- Dashboard
- Attendance
- Finance
- Employee Management
- Reports
- Settings
- Authentication
- Profile
- Analytics
- Administration

---

# Design Philosophy

Overlays should be:

- Focused
- Contextual
- Accessible
- Non-disruptive
- Predictable

Users should always understand:

- Why the overlay appeared
- How to complete the task
- How to dismiss it
- What happens after closing it

---

# Overlay Architecture

```
User Action

↓

Overlay Trigger

↓

Overlay Container

↓

Overlay Content

↓

User Action

↓

Close Overlay

↓

Return Focus
```

Every overlay follows this lifecycle.

---

# Component Library

The application defines the following reusable overlay components.

| Component | Purpose |
|------------|----------|
| Dialog | General modal |
| AlertDialog | Destructive confirmation |
| Drawer | Side panel |
| Sheet | Contextual panel |
| Popover | Small contextual overlay |
| DropdownMenu | Action menu |
| ContextMenu | Right-click menu |
| Tooltip | Contextual hint |
| HoverCard | Rich hover preview |
| CommandPalette | Global command overlay |
| FullScreenModal | Large workflows |
| ImagePreview | Image viewer |
| LoadingOverlay | Blocking loading |
| OverlayBackdrop | Shared backdrop |

Only these reusable components may be used.

---

# Overlay Hierarchy

Priority

```
Loading Overlay

↓

Alert Dialog

↓

Dialog

↓

Drawer

↓

Popover

↓

Tooltip
```

Higher-priority overlays temporarily block interaction with lower-priority overlays.

---

# Standard Structure

```
Overlay

↓

Backdrop

↓

Container

↓

Header

↓

Content

↓

Footer

↓

Close Action
```

---

# Overlay Backdrop

Responsibilities

- Dim background
- Prevent interaction
- Improve focus
- Animate consistently

The backdrop uses design tokens.

---

# Dialog

Purpose

- Create records
- Edit records
- View details
- Short workflows

Contains

- Title
- Description
- Content
- Footer Actions

---

# Alert Dialog

Purpose

Confirm high-risk actions.

Examples

- Delete Employee
- Delete Report
- Reset Settings
- Archive Record

Must contain

- Clear warning
- Cancel
- Confirm

Confirmation actions require visual emphasis.

---

# Drawer

Purpose

Display secondary workflows while preserving page context.

Examples

- Filters
- Employee Details
- Report Preview
- Activity History

Supported positions

- Right
- Left
- Bottom (Mobile)

---

# Sheet

Purpose

Lightweight contextual panel.

Examples

- Quick Edit
- Additional Details
- Configuration

Should not replace full dialogs.

---

# Popover

Purpose

Display contextual information.

Examples

- User Profile
- Quick Actions
- Date Selection
- Short Forms

Popovers remain anchored to their trigger.

---

# Dropdown Menu

Purpose

Display multiple actions.

Examples

```
Edit

Duplicate

Archive

Delete
```

Supports:

- Keyboard navigation
- Nested menus
- Icons
- Shortcuts

---

# Context Menu

Purpose

Display actions after right-click or long press.

Examples

- Copy
- Edit
- Rename
- Delete

Context menus remain contextual.

---

# Tooltip

Purpose

Provide brief contextual guidance.

Characteristics

- Appears on hover
- Appears on keyboard focus
- Never contains interactive controls

Tooltips should remain concise.

---

# Hover Card

Purpose

Display richer contextual previews.

Examples

- Employee Summary
- User Profile
- Report Information

Supports:

- Images
- Metadata
- Quick links

---

# Command Palette

Purpose

Global application search and commands.

Supports

- Navigation
- Search
- Commands
- Recent Pages
- Keyboard Shortcuts

Activation

```
Ctrl/Cmd + K
```

---

# Full Screen Modal

Purpose

Large workflows.

Examples

- Multi-step Wizard
- Report Builder
- Employee Onboarding
- Financial Configuration

Supports:

- Step Navigation
- Progress
- Save Draft

---

# Image Preview

Purpose

View uploaded images.

Supports

- Zoom
- Pan
- Rotate
- Download
- Fullscreen

---

# Loading Overlay

Purpose

Prevent interaction during critical operations.

Examples

- Authentication
- Initial Data Load
- Organization Switching
- Database Migration

Loading overlays should be used sparingly.

---

# Header

Contains

- Title
- Subtitle
- Close Button

Only one primary title.

---

# Footer

Contains

- Primary Action
- Secondary Action

Standard order

```
Cancel

Confirm
```

---

# Close Behavior

Supported methods

- Close Button
- Escape Key
- Outside Click
- Cancel Button

Alert dialogs may disable outside click.

---

# Focus Management

Every overlay must:

- Trap focus
- Restore previous focus
- Focus first interactive element
- Prevent background navigation

---

# Stacking Rules

Maximum visible overlays

```
2
```

Examples

Allowed

```
Dialog

↓

Popover
```

Not Allowed

```
Dialog

↓

Dialog

↓

Dialog
```

Nested overlays should remain minimal.

---

# Overlay Sizes

Supported sizes

```
xs

sm

md

lg

xl

fullscreen
```

No custom sizes.

---

# Responsive Behavior

Desktop

Centered dialogs.

Tablet

Reduced margins.

Mobile

Full-width dialogs or bottom drawers.

---

# Accessibility

Overlays support:

- Keyboard navigation
- Focus trap
- Screen readers
- ARIA roles
- Escape support

Examples

```
role="dialog"

role="alertdialog"
```

All overlays require accessible titles.

---

# Keyboard Interaction

Supported keys

```
Tab

Shift + Tab

Enter

Escape

Arrow Keys
```

Escape closes overlays unless explicitly disabled.

---

# Animation

Supported animations

- Fade
- Scale
- Slide
- Collapse

Animations follow the Motion System.

Animations must remain under platform timing guidelines.

---

# Performance

Overlays should:

- Lazy-load heavy content
- Unmount after closing
- Memoize expensive children
- Avoid unnecessary re-renders

---

# Styling

Overlay components consume:

- Color Tokens
- Radius Tokens
- Elevation Tokens
- Typography Tokens
- Motion Tokens
- Spacing Tokens

Hardcoded styling values are prohibited.

---

# Technology Stack

Required libraries

- Radix UI
- Framer Motion
- shadcn/ui
- cmdk

No alternative overlay libraries may be introduced.

---

# Component API

```
<Dialog />

<AlertDialog />

<Drawer />

<Sheet />

<Popover />

<DropdownMenu />

<ContextMenu />

<Tooltip />

<HoverCard />

<CommandPalette />

<FullScreenModal />

<ImagePreview />

<LoadingOverlay />

<OverlayBackdrop />
```

---

# Folder Structure

```
src/

components/

overlays/

Dialog.tsx

AlertDialog.tsx

Drawer.tsx

Sheet.tsx

Popover.tsx

DropdownMenu.tsx

ContextMenu.tsx

Tooltip.tsx

HoverCard.tsx

CommandPalette.tsx

FullScreenModal.tsx

ImagePreview.tsx

LoadingOverlay.tsx

OverlayBackdrop.tsx

overlay.types.ts

overlay.tokens.ts

overlay.utils.ts

index.ts

README.md
```

---

# Required README

Create:

```
src/components/overlays/README.md
```

The README must document:

- Overlay hierarchy
- Component APIs
- Focus management
- Accessibility
- Animation
- Engineering rules

---

# Engineering Rules

Always use reusable overlay components.

Always trap keyboard focus.

Always restore focus after closing.

Always provide accessible titles.

Always use semantic ARIA roles.

Always consume design tokens.

Never create feature-specific modal implementations.

Never stack more than two overlays.

Never use browser confirmation dialogs.

Never bypass standardized overlay components.

---

# Definition of Done

Overlay components are complete only if:

✓ All reusable overlay components implemented

✓ Focus trap implemented

✓ Accessible

✓ Responsive

✓ Theme-aware

✓ Keyboard navigation supported

✓ Escape handling implemented

✓ Uses design tokens

✓ Storybook documented

✓ Unit tested

✓ Production ready

---

# Final Rule

Overlay components temporarily interrupt or extend user workflows without breaking application context.

Every modal, drawer, menu, tooltip, popover, and contextual interface must be implemented using the standardized overlay component library to ensure consistency, accessibility, maintainability, and predictable user interactions.

The component library owns all reusable overlay behavior, styling, accessibility, animations, and lifecycle management.

Feature modules consume approved overlay components without modifying their core implementation.