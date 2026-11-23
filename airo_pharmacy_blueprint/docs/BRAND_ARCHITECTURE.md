# AIRO Pharmacy — Brand Architecture & Visual Design System

**Document Version:** 2.0.0  
**Status:** Approved & Implemented  
**Date:** November 2026  
**Primary Brand Color:** AIRO Red (`#D2202A` / RGB: 210, 32, 42)  
**Standard Compliance:** WCAG 2.2 Level AA / Level AAA  

---

## 1. Brand Identity & Visual Philosophy

### 1.1 The Brand Mark
AIRO Pharmacy's visual identity centers around compassion, clinical excellence, and accessible community care:
- **"AIR":** Bold, modern typographic styling representing clarity, vital breath, and effortless patient healthcare. The stylized wave/ribbon in the letter "A" evokes fluidity and forward momentum.
- **"O" Emblem (The Heart in Hand):** A circular protective ring enclosing a vibrant heart cupped inside an open, supporting human hand. This emblem symbolizes clinical precision joined with genuine personal empathy—healthcare delivered with human warmth.
- **"Pharmacy":** Elegant, balanced typography set in the **matching AIRO Brand Red (`#D2202A`)**, uniting the brand as a cohesive single-color wordmark.
- **Removal of "Rx":** The superscript "Rx" has been intentionally removed from the brand mark to position AIRO Pharmacy as a comprehensive, holistic modern healthcare center—encompassing custom compounding, wellness consultations, medication synchronization, and community health beyond traditional prescription dispensation alone.

---

## 2. Color Token Architecture

The brand palette transitions to a high-end medical Crimson Red palette paired with crisp clinical whites, soft warm tint surfaces, and readable slate charcoals.

### 2.1 Core Palette Tokens

| Token Name | Hex Code | RGB | Role / Usage |
|---|---|---|---|
| `brand-red-primary` | `#D2202A` | `210, 32, 42` | Primary brand color, logo mark, primary CTAs, active highlights, key iconography. |
| `brand-red-dark` | `#A61922` | `166, 25, 34` | Hover and active interactive states, high-contrast headings, links. |
| `brand-red-deep` | `#7D1219` | `125, 18, 25` | Deep accent text, high-emphasis medical banners. |
| `brand-red-light` | `#FDF2F2` | `253, 242, 242` | Soft warm rose tint for badge backgrounds, highlight cards, and icon containers. |
| `brand-red-subtle` | `#FEE2E2` | `254, 226, 226` | Card borders, secondary badge fills, alert accents. |
| `surface-base` | `#FFFFFF` | `255, 255, 255` | Primary clean clinical white background. |
| `surface-strong` | `#F9FAFB` | `249, 250, 251` | Subtle off-white for alternate section backgrounds and elevated cards. |
| `surface-subtle` | `#F3F4F6` | `243, 244, 246` | Info pill bars, secondary container fills. |
| `surface-dark` | `#111827` | `17, 24, 39` | Rich dark slate charcoal for the footer and high-contrast night sections. |
| `text-primary` | `#111827` | `17, 24, 39` | Deep charcoal for maximum readability and zero eye fatigue. |
| `text-brand` | `#D2202A` | `210, 32, 42` | Primary brand red text for headlines, prices, and emphasis. |
| `text-secondary` | `#4B5563` | `75, 85, 99` | Neutral medium charcoal for body descriptions and subtext. |
| `text-muted` | `#6B7280` | `107, 114, 128` | Helper text, metadata, disclaimers. |
| `border-subtle` | `rgba(210, 32, 42, 0.12)` | — | Hairline borders on cards, navigation, and separators. |
| `border-medium` | `#E5E7EB` | `229, 231, 235` | Standard structural borders. |
| `border-brand` | `#D2202A` | `210, 32, 42` | Selected states, primary button outlines, active tabs. |
| `status-focus` | `#D2202A` | `210, 32, 42` | 3px accessible outline for keyboard navigation. |

---

## 3. WCAG 2.2 Accessibility & Contrast Matrix

All color pairings meet or exceed WCAG 2.2 Level AA requirements (minimum 4.5:1 for normal text, 3:1 for large text/components).

| Foreground | Background | Contrast Ratio | WCAG Compliance | Usage |
|---|---|---|---|---|
| `#FFFFFF` (White) | `#D2202A` (Brand Red) | **5.41 : 1** | **Pass (AA Normal, AAA Large)** | Primary Button Text, Brand Hero Badges |
| `#D2202A` (Brand Red) | `#FFFFFF` (White) | **5.41 : 1** | **Pass (AA Normal, AAA Large)** | Headings, Icons, Outline Buttons |
| `#A61922` (Dark Red) | `#FFFFFF` (White) | **7.20 : 1** | **Pass (AAA All Sizes)** | Hover Links, High-Contrast Text |
| `#111827` (Charcoal) | `#FFFFFF` (White) | **16.1 : 1** | **Pass (AAA All Sizes)** | Primary Body Copy |
| `#4B5563` (Gray-600) | `#FFFFFF` (White) | **7.46 : 1** | **Pass (AAA All Sizes)** | Secondary Paragraphs |
| `#FFFFFF` (White) | `#111827` (Dark Slate) | **16.1 : 1** | **Pass (AAA All Sizes)** | Footer Headings and Links |
| `#D2202A` (Brand Red) | `#FDF2F2` (Red Tint) | **4.92 : 1** | **Pass (AA Normal, AAA Large)** | Badge Labels, Icon Containers |

---

## 4. Logo Asset Architecture

### 4.1 Asset Inventory

1. **Full Brand Wordmark:**
   - **Path:** `/public/images/logo-airo-pharmacy.png`
   - **Specifications:** High-resolution transparent PNG with "AIR" + Heart-Hand "O" + "Pharmacy" (all in `#D2202A`), "Rx" removed, trimmed with optimal padding.
   - **Usage:** Header navigation, hero branding, footer wordmark, print collateral.
2. **Emblem Mark (The Heart in Hand):**
   - **Path:** `/public/images/logo-emblem.png`
   - **Specifications:** Square 1:1 aspect ratio containing the isolated heart-in-hand emblem in `#D2202A`.
   - **Usage:** Mobile navigation badge, favicon, social avatars, app icons.
3. **Favicon:**
   - **Path:** `/public/favicon.png`
   - **Specifications:** 64x64px antialiased emblem for browser tabs.

---

## 5. Component Design Tokens Implementation

### 5.1 Buttons (`src/components/ui/Button.tsx`)
- **Primary:** `bg-seed-red text-white hover:bg-seed-red-dark shadow-sm`
- **Secondary:** `bg-seed-red-light text-seed-red hover:bg-seed-red-subtle border border-seed-red/20`
- **Outline:** `border-2 border-seed-red text-seed-red hover:bg-seed-red hover:text-white`
- **Ghost:** `text-seed-text-primary hover:bg-seed-surface-subtle hover:text-seed-red`

### 5.2 Badges (`src/components/ui/Badge.tsx`)
- **Red/Brand:** `bg-seed-red-light text-seed-red border border-seed-red/20`
- **Solid:** `bg-seed-red text-white`
- **Outline:** `bg-transparent text-seed-red border border-seed-red`

### 5.3 Cards (`src/components/ui/Card.tsx`)
- Crisp white background (`#FFFFFF`) with subtle border `border-gray-200/80` or `border-seed-border-subtle`, gentle hover shadow, and optional brand red top accent border for featured cards.

### 5.4 Header & Navigation (`src/components/layout/Header.tsx`)
- Displays the official full brand logo (`/images/logo-airo-pharmacy.png`) with clean height scaling.
- Primary CTA: Red pill button with direct phone call icon.
- Navigation links in dark charcoal with brand red active states and hover underlines.

### 5.5 Footer (`src/components/layout/Footer.tsx`)
- High-contrast clinical dark slate background (`#111827`).
- Full white/red logo presentation, verified Charleston location, direct phone link, emergency 911 warning banner, and HIPAA privacy links.

---

## 6. Implementation Rollout Plan

1. **Tokens Configuration:** Update `src/lib/tokens.ts` with brand red palette, logo paths, and theme colors.
2. **Tailwind Config:** Extend Tailwind colors in `tailwind.config.ts` with `seed-red`, `seed-red-dark`, `seed-red-light`, and refined slate neutrals.
3. **Global Styles:** Update CSS variables in `src/app/globals.css`.
4. **Core UI Primitives:** Update `Button.tsx`, `Badge.tsx`, `Card.tsx`.
5. **Layout Components:** Update `Header.tsx` (embed official logo) and `Footer.tsx`.
6. **Page Templates:** Update `page.tsx`, `about/page.tsx`, `services/page.tsx`, `services/*`, `contact/page.tsx`, `faq/page.tsx`, `insurance-savings/page.tsx`, `legal/*`.
7. **Verification:** Run `typecheck`, `lint`, `vitest` unit tests, and `playwright` E2E screenshot tests.

---

## 7. Apple Design System Harmonization (`apple design.md`)

In accordance with `/Users/mukesh/Documents/apple design.md`, the platform integrates Apple's signature luxury digital aesthetic while maintaining strict fidelity to the AIRO Brand Red identity:

### 7.1 Foundations & Tokens
- **Typography:** Apple System SF Pro Display & Text font stack (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", sans-serif`).
- **Typographic Scale:**
  - `apple-xs: 12px` (eyebrow badges, metadata)
  - `apple-sm: 14px` (supporting body text)
  - `apple-base: 17px` (Apple's signature lead paragraph size)
  - `apple-lg: 21px` (subtitles, callouts)
  - `apple-xl: 28px` (card titles)
  - `apple-2xl: 34px` (section headers)
  - `apple-3xl: 40px` (category titles)
  - `apple-4xl: 56px - 62px` (cinematic hero headlines with `-0.025em` tracking)
- **Surfaces:**
  - `surface-apple-gray: #F5F5F7` (Apple's signature bento canvas neutral)
  - `text-apple-dark: #1D1D1F` (Apple's iconic high-contrast near-black)
  - `text-apple-subtext: #86868B` (Apple's secondary label tone)
- **Aesthetic Primitives:**
  - **Glassmorphic Navigation:** `backdrop-blur-xl bg-white/80 border-b border-black/[0.08]` with ultra-clean micro-typography.
  - **Bento Grid Layouts:** Generous corner radius (`rounded-apple-card = 24px`), hairline borders (`border-black/[0.04]`), and soft ambient shadows (`shadow-apple-card`).
  - **Pill Buttons:** Smooth pill geometry (`radius = 980px`), subtle interactive micro-scaling, and AIRO Red brand highlights.
