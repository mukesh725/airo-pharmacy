# AIRO Pharmacy — Architecture Decision Records (ADRs)
**Status:** APPROVED (Gate C) | **Scope:** Public Informational Presence  
**Design Reference:** [`docs/design.md`](./design.md) (Seed Design Tokens, WCAG 2.2 AA)  
**Security Reference:** OWASP ASVS 5.0, OWASP Top 10

---

## ADR-001: Pure Non-PHI Informational Architecture for Initial Launch
- **Context:** AIRO Pharmacy needs a verified public web presence to serve the Charleston community. Traditional pharmacy websites often mix ecommerce or unvetted web forms, creating severe HIPAA, FTC, and payment processor underwriting risks.
- **Decision:** The initial MVP is strictly a **Non-PHI Informational Website**. There is zero ecommerce (no shopping cart, no checkout, no payment gateway) and zero patient health data intake (no online prescription refills, transfers, or symptom forms). All patient requests are handled directly via telephone (`tel:+18436403036`) or in-person consultation.
- **Consequences:**
  - Dramatically shrinks the attack surface.
  - Eliminates merchant underwriting and PCI-DSS scope for Phase 1.
  - Completely avoids HIPAA BAA compliance requirements for public hosting.

---

## ADR-002: Modern Component & Token Architecture (Next.js 15, Tailwind, Seed Tokens)
- **Context:** The site requires outstanding mobile performance (LCP <= 2.0s), high-contrast accessibility (WCAG 2.2 AA), and complete adherence to the Seed design system specified in [`docs/design.md`](./design.md).
- **Decision:** Build with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.
  - All styling is mapped to semantic design tokens defined in `design.md` (e.g. `color.text.primary: #1c3a13`, `color.surface.strong: #f6f7ef`, `radius.md: 1000px`).
  - No arbitrary hex colors or ad-hoc margins.
  - Accessible primitive components built with Radix UI / shadcn foundations.
- **Consequences:**
  - Guarantees pixel-perfect consistency with the Seed aesthetic.
  - Server-side rendering (SSR) and static generation (SSG) provide instant initial page loads and excellent SEO.

---

## ADR-003: Zero Third-Party Trackers & Zero Remote Font CDN Calls
- **Context:** The HHS Office for Civil Rights (OCR) issued strict bulletins warning that third-party trackers (Meta Pixel, Google Analytics advertising features) on healthcare websites can disclose health-seeking behavior, violating HIPAA.
- **Decision:**
  - Zero commercial tracking pixels, ad beacons, or third-party session recorders will be loaded.
  - Zero external font CDN calls (e.g., Google Fonts). All typography uses local system font fallbacks matching Seed Sans proportions (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`).
- **Consequences:**
  - 100% compliance with HHS OCR tracking guidance.
  - Faster load times and zero third-party font layout shifts.

---

## ADR-004: Strict Content Security Policy (CSP) & Defense-in-Depth Headers
- **Context:** OWASP ASVS 5.0 V13 requires robust server configuration and browser defenses.
- **Decision:** Enforce modern security headers on all responses:
  - `Content-Security-Policy`: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'none';`
  - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options`: `nosniff`
  - `X-Frame-Options`: `DENY`
  - `Referrer-Policy`: `strict-origin-when-cross-origin`
  - `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), payment=()`
- **Consequences:**
  - Renders cross-site scripting (XSS), clickjacking, and unauthorized data exfiltration impossible.

---

## ADR-005: Formless Telephony & Directions Interaction Model
- **Context:** Open text inputs on public healthcare contact forms are notorious for receiving unsolicited patient medical records, insurance IDs, or symptom details.
- **Decision:** Eliminate all free-form text input fields from the public website. Interactions are strictly action-oriented:
  - Phone calls launch native dialers (`tel:+18436403036`).
  - Directions open native mapping engines with pre-configured coordinates for `1027 Physicians Dr, Suite 215, Charleston, SC`.
  - General administrative inquiries direct users to email with explicit non-clinical disclaimers.
- **Consequences:**
  - Eliminates injection attacks (SQLi, XSS) via public forms.
  - Prevents accidental collection of ePHI.

