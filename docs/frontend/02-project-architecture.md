# Smart FinTech Solutions

# Project Architecture Specification

Version: 1.0

Status: Active

Related Documents

- 00-frontend-master.md
- 01-design-system.md
- 03-ui-components.md
- 16-state-management.md

---

# Purpose

This document defines the complete frontend architecture.

The architecture is considered FINAL.

Do NOT redesign it.

Do NOT introduce alternative folder structures.

Do NOT move files unless explicitly instructed.

Every generated file must integrate into this architecture.

---

# Architecture Philosophy

The architecture prioritizes:

Scalability

Maintainability

Reusability

Consistency

Separation of Concerns

Developer Experience

Enterprise Standards

Every folder has a single responsibility.

---

# Core Principles

Always follow these principles.

1.

Never duplicate components.

Always reuse existing ones.

---

2.

Never recreate functionality.

Extend existing functionality.

---

3.

Composition over inheritance.

---

4.

Keep business logic separate from UI.

---

5.

Pages should remain thin.

Most logic belongs inside features, hooks, services, or stores.

---

6.

Prefer reusable abstractions.

---

7.

Never place business logic inside components.

---

8.

Avoid prop drilling.

Use Zustand or Context when appropriate.

---

9.

Prefer configuration over duplication.

---

10.

Every folder should have a single purpose.

---

# Project Structure

The project uses the following high-level structure.

src/

app/

components/

features/

hooks/

providers/

services/

store/

lib/

config/

constants/

types/

theme/

styles/

assets/

---

# App Directory

The app directory contains:

Routing

Layouts

Templates

Pages

Loading UI

Error UI

Metadata

Never place reusable business components inside app/.

---

# Components

components/

contains only reusable UI.

It should never contain feature-specific business logic.

Components should be reusable across multiple modules.

---

# UI Components

components/ui

Contains shadcn components.

Rules:

Never modify unless absolutely necessary.

Never duplicate.

Wrap instead of editing.

---

# Common Components

components/common

Contains reusable application components.

Examples:

Forms

Buttons

Cards

Feedback

Display

Navigation

Overlay

Layout

Charts

These components define the application's reusable design language.

---

# Feature Components

Feature-specific components belong inside:

features/

Example:

features/

attendance/

students/

payments/

analytics/

settings/

Each feature owns its own components.

Do not move them into common unless reused by multiple features.

---

# Services

services/

Contains:

API clients

Mock services

Transformers

Adapters

Utilities related to backend communication.

Never place UI code here.

---

# Store

store/

Contains Zustand stores.

Rules:

One store per domain.

Avoid one global mega-store.

Examples:

authStore

themeStore

sidebarStore

notificationStore

Do not store server state.

---

# React Query

React Query manages:

Server State

Caching

Fetching

Synchronization

Never duplicate server state inside Zustand.

---

# Hooks

hooks/

Contains reusable hooks.

Examples:

useDebounce

useBreakpoint

usePagination

useTable

useDisclosure

useMediaQuery

Never place UI components here.

---

# Providers

providers/

Contains:

Theme Provider

Query Provider

Application Provider

Authentication Provider

Providers should initialize global application behavior.

---

# Lib

lib/

Contains utilities.

Examples:

formatters

validators

date helpers

number helpers

currency helpers

permissions

Never place React components here.

---

# Config

config/

Contains:

Application configuration

Navigation configuration

Theme configuration

Feature flags

Route configuration

No business logic.

---

# Constants

constants/

Contains:

Static values

Enums

Labels

Limits

Regex

Configuration constants

---

# Types

types/

Contains shared TypeScript types.

Feature-specific types should stay inside the feature.

---

# Theme

theme/

Contains design tokens.

Examples:

Colors

Spacing

Typography

Radius

Shadows

Gradients

Animations

Breakpoints

Never hardcode these values.

---

# Assets

assets/

Contains:

Images

Illustrations

Icons

Fonts

Logos

SVGs

Animations

Optimize all assets.

---

# Component Folder Structure

Every reusable component follows this pattern.

component-name/

index.ts

component-name.tsx

component-name.types.ts

component-name.constants.ts

component-name.utils.ts

component-name.test.tsx

Only create files that are actually needed.

Avoid empty placeholder files.

---

# Barrel Exports

Every folder should expose an index.ts.

Never perform deep imports.

Preferred:

import { AppButton } from "@/components";

Avoid:

import AppButton from "../../../components/common/buttons/app-button/app-button";

---

# Naming Convention

Folders

kebab-case

Examples:

page-header

text-input

glass-card

Components

PascalCase

Example:

PageHeader

TextInput

GlassCard

Files

kebab-case

Hooks

camelCase

Example:

usePagination

Stores

camelCase ending with Store

Example:

authStore

sidebarStore

Services

camelCase ending with Service

Example:

studentService

paymentService

---

# Imports

Prefer absolute imports.

Example:

@/components

@/hooks

@/services

Avoid long relative imports.

---

# Component Rules

Every reusable component should support:

Forward Ref

Variants

Accessibility

Dark Mode

Loading State

Disabled State

TypeScript

ClassName override

Composition

---

# Business Logic

Business logic belongs inside:

features

hooks

services

stores

Never inside UI components.

---

# Mock Data

During frontend development:

Every feature should use realistic mock services.

Mock data should simulate production APIs.

Switching to Supabase later should require minimal changes.

---

# File Organization Rules

Before creating a new file ask:

Can an existing file be reused?

Can an existing component be extended?

Can the logic be extracted?

Avoid unnecessary files.

---

# Code Generation Rules

Whenever generating code:

Follow existing folder structure.

Respect existing architecture.

Do not create duplicate abstractions.

Use reusable components first.

Prefer composition.

Maintain consistency.

---

# Architecture Validation Checklist

Before completing any feature verify:

✓ Correct folder

✓ Correct naming

✓ No duplicated component

✓ Uses existing design system

✓ Uses existing providers

✓ Uses existing stores

✓ Uses reusable hooks

✓ Uses absolute imports

✓ Proper barrel exports

✓ No business logic inside UI

✓ Mock services only

✓ TypeScript compliant

✓ Production ready

---

# Final Rule

If there is uncertainty between creating something new and reusing an existing implementation:

Always prefer reusing the existing implementation.

The architecture is designed for long-term scalability.

Respect it at all times.

---

End of Document