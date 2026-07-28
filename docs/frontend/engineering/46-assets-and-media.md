# Smart FinTech Solutions

# Assets & Media Engineering Specification

> Version: 1.0
>
> Status: Active
>
> Category: Frontend Engineering
>
> Owner: Frontend Engineering Team
>
> Priority: Critical

---

# Purpose

This document defines the standardized asset and media management architecture for the Smart FinTech Solutions frontend.

Assets include every visual and multimedia resource used throughout the application, including:

- Logos
- Icons
- Images
- Illustrations
- Videos
- Animations
- Fonts
- Documents
- Avatars
- Brand assets

The objective is to ensure every asset is optimized, reusable, scalable, cacheable, and production-ready.

---

# Objectives

The asset system must provide:

- Fast loading
- Consistent organization
- Easy maintenance
- Responsive media
- High quality
- Accessibility
- Efficient caching
- Theme compatibility

---

# Asset Philosophy

Assets are shared application resources.

No feature should own duplicate copies of the same asset.

Every reusable asset should exist in one standardized location.

---

# Supported Asset Types

The platform supports:

- SVG
- PNG
- JPG
- JPEG
- WebP
- AVIF
- GIF (limited)
- MP4
- WebM
- PDF
- JSON (Lottie)
- TTF
- OTF
- WOFF2

Unsupported formats should not be introduced without approval.

---

# Asset Categories

```
Brand Assets

↓

Icons

↓

Illustrations

↓

Images

↓

Animations

↓

Documents

↓

Media

↓

Fonts
```

---

# Folder Structure

```
public/

assets/

logos/

branding/

icons/

illustrations/

avatars/

images/

backgrounds/

empty-states/

error-states/

animations/

lottie/

videos/

documents/

fonts/

favicon/

manifest/

robots.txt

README.md
```

---

# Source Assets

Editable design assets should never be placed inside the production assets directory.

Maintain a separate design repository for:

- Figma exports
- Illustrator files
- Photoshop files
- Raw videos

Only optimized production assets belong in the application.

---

# Logos

Logos should include:

```
Primary

Secondary

Monochrome

Dark

Light

Icon Only
```

All logo variants should follow brand guidelines.

---

# Icons

The platform standardizes on:

```
Lucide React
```

Custom icons are allowed only when:

- Business-specific
- Brand-specific
- Not available in Lucide

Icons should remain SVG whenever possible.

---

# Illustrations

Illustrations support:

- Empty States
- Error States
- Onboarding
- Authentication
- Marketing

Illustrations should:

- Support light mode
- Support dark mode
- Scale responsively

---

# Images

Images include:

- Dashboard banners
- School images
- User uploads
- Reports
- Marketing

Images should always be optimized.

---

# Image Formats

Preferred order

```
AVIF

↓

WebP

↓

PNG

↓

JPEG
```

Choose the smallest format that preserves quality.

---

# Image Optimization

Use:

```
Next.js Image Component
```

Features

- Responsive sizing
- Automatic optimization
- Lazy loading
- Blur placeholders

Raw `<img>` elements are prohibited unless justified.

---

# Responsive Images

Images should define:

- Width
- Height
- Sizes
- Responsive breakpoints

Avoid layout shifts.

---

# User Uploaded Images

Supported uploads

- Student Photos
- Employee Photos
- School Logos
- Documents
- Receipts

Uploaded media should be validated before storage.

---

# Avatar Strategy

Avatar priority

```
User Upload

↓

Generated Initials

↓

Default Avatar
```

Broken images should gracefully fall back.

---

# Empty State Assets

Illustrations should remain:

- Lightweight
- Friendly
- Reusable

Avoid feature-specific artwork unless necessary.

---

# Error Illustrations

Error illustrations should:

- Reduce user anxiety
- Support recovery
- Remain visually simple

Avoid alarming imagery.

---

# Background Images

Background images should be:

- Optimized
- Compressed
- Lazy loaded where possible

Large background assets should be avoided.

---

# Video Guidelines

Supported formats

```
MP4

WebM
```

Videos should:

- Compress efficiently
- Avoid autoplay with sound
- Provide controls when appropriate

Large videos should stream.

---

# Animation Assets

Supported animation types

- CSS
- Framer Motion
- Lottie

Choose the smallest solution that satisfies the requirement.

---

# Lottie Files

Lottie animations should:

- Be optimized
- Remain under reasonable size
- Avoid excessive complexity

Only reusable animations belong in the shared library.

---

# Documents

Supported documents

- PDF
- CSV
- XLSX
- DOCX

Documents should preserve original filenames where appropriate.

---

# Font Strategy

Use:

```
Next.js Font Optimization
```

Preferred formats

```
WOFF2
```

Avoid loading unused font weights.

---

# Favicon Assets

Provide:

- Favicon
- Apple Touch Icon
- Android Icons
- PWA Icons
- Manifest Icons

All icons should be generated from the same master asset.

---

# Theme Support

Assets should support:

- Light Mode
- Dark Mode

Where necessary provide separate variants.

---

# Accessibility

Every meaningful asset should provide:

- Alternative text
- Accessible descriptions
- Keyboard accessibility where applicable

Decorative assets should be hidden from assistive technologies.

---

# Asset Naming Convention

Examples

```
school-logo.svg

dashboard-banner.webp

empty-attendance.svg

error-network.svg

avatar-default.webp

receipt-template.pdf
```

Use lowercase with hyphens.

---

# Asset Versioning

Replace assets without breaking URLs only when backward compatibility is preserved.

Major branding updates should use versioned filenames.

---

# Compression

Images should be compressed before deployment.

Avoid storing raw exports from design software.

---

# Caching Strategy

Static assets should use long-term caching.

Immutable assets should include content hashes when generated during the build process.

Browser caching should minimize repeated downloads.

---

# CDN Strategy

Static assets should be served through:

- CDN
- Edge caching
- Browser caching

Large media files should never originate directly from the application server.

---

# Security

Validate uploaded assets for:

- File type
- File size
- MIME type
- Malware (backend responsibility)

Executable uploads are prohibited.

---

# Performance

Assets should:

- Load lazily
- Compress efficiently
- Avoid duplication
- Reuse shared resources

Unused assets should be removed.

---

# Asset Ownership

Shared assets belong to the centralized asset library.

Feature modules should reference assets rather than copying them.

---

# Folder Ownership

```
Brand Assets

↓

Shared Assets

↓

Feature References
```

Ownership remains centralized.

---

# Required README

Create

```
public/assets/README.md
```

The README must document:

- Asset organization
- Naming conventions
- Compression rules
- Accessibility
- CDN strategy
- Engineering rules

---

# Engineering Rules

Always optimize assets before deployment.

Always use Next.js Image for images.

Always compress media.

Always provide meaningful alternative text.

Always centralize reusable assets.

Always validate uploaded files.

Never duplicate shared assets.

Never commit raw design exports.

Never use oversized media.

Never load unnecessary fonts.

Never embed base64 assets unless justified.

---

# Definition of Done

Asset management is complete only if:

✓ Folder structure implemented

✓ Images optimized

✓ Responsive images configured

✓ Fonts optimized

✓ Accessibility verified

✓ CDN strategy documented

✓ Compression applied

✓ Shared asset library established

✓ Fully documented

✓ Production ready

---

# Final Rule

Assets and media are shared engineering resources that contribute directly to performance, usability, branding, and accessibility.

Every asset must follow the standardized organization, optimization, caching, and accessibility strategy defined in this specification.

The engineering layer owns asset management, while feature modules consume shared assets without introducing duplication or inconsistent media handling.