# AIRO Pharmacy — Product Requirements Document (PRD)
**Version:** 1.0 | **Date:** 2026-11-18 | **Status:** APPROVED (Gate A Completed)  
**Working Roles:** Product Manager, Pharmacy Commerce Architect, Application Security Reviewer  
**Design Reference:** [`docs/design.md`](./design.md) (Seed Design Tokens & Foundations, WCAG 2.2 AA)  
**Security Standards:** OWASP ASVS 5.0 Level 2, OWASP Cheat Sheet Series, HIPAA Privacy Rule

---

## 1. Executive Summary & Core Mission

AIRO Pharmacy is an independent community pharmacy located in Charleston, South Carolina.

### 1.1 MVP Scope: Pure Public Informational Presence
Per **Gate A Decision (2026-11-18)**, the MVP web platform is strictly an **Informational Public Presence**:
- **Goal:** Introduce "What is AIRO Pharmacy", articulate the care philosophy, display verified physical location and operating hours, provide frictionless telephone and directions access, explain specialized compounding and delivery capabilities, and answer common patient questions.
- **NO Ecommerce / NO Cart / NO Checkout:** Zero online product sales, zero payment processing, zero merchant underwriting dependencies for initial launch.
- **NO PHI Collection:** Zero patient intake forms, zero prescription submission fields, zero clinical data collection. Public contact is conducted strictly via telephone, physical address, and non-clinical general inquiries.

### 1.2 Brand Proposition
> *"The Right Medication, for the Right Patient, at the Right Cost."*

- **Public Stance:** Focused on individualized community care, transparency, and personal pharmacist access.
- **Copy Restrictions:** No claims of clinical superiority, absolute cost savings (e.g., "always lowest prices"), or guaranteed therapeutic outcomes may appear without documented Pharmacist-in-Charge (PIC) substantiation.

---

## 2. Business Inputs & Verification Status Register

| Item | Value / Description | Verification Status | Source / Requirement |
| :--- | :--- | :--- | :--- |
| **Legal Entity Name** | AIRO Pharmacy | **Pending** | SC Secretary of State entity verification |
| **Physical Address** | 1027 Physicians Dr, Suite 215, Charleston, SC 29414, USA | **Confirmed for Display** | Charleston facility suite |
| **Primary Phone** | (843) 640-3036 | **Actionable Link** | Click-to-call `tel:+18436403036` |
| **Primary Email** | `airopharmacy@airopharma.com` | **Informational** | General inquiries only |
| **Public Domain** | `airopharma.com` | **Target Domain** | Registrar & DNS hosting |
| **Stated Hours** | Mon–Fri 9am–6pm, Sat 9am–3pm, Sun Closed | **Draft Standard** | Displayed with holiday disclaimer |
| **NPI Assertion** | 1558260331 (Enumerated Nov 5, 2026) | **Verified (Registry only)** | NPPES Registry; not an operational pharmacy permit |
| **SC Pharmacy Permit** | South Carolina Board of Pharmacy Permit | **Required before regulated transactions** | SC LLR Lookup |
| **Pharmacist-in-Charge (PIC)**| Designated Supervising Pharmacist | **Pending Designation** | Must be verified active in SC LLR |

---

## 3. Strict Regulatory Non-Goals (Explicit Boundaries)

The web platform is explicitly **NOT**:
1. **NOT an Ecommerce Storefront:** No shopping cart, no checkout, no payment gateway, no OTC delivery commerce in MVP.
2. **NOT an Online Prescription Dispensing Engine:** No online ordering, payment, or dispensing of prescription legend drugs or controlled substances.
3. **NOT an E-Prescribing Gateway:** Electronic prescriptions must be sent by prescribers via certified NCPDP SCRIPT switches directly to the pharmacy PMS, not via web forms.
4. **NOT a Medical Intake Portal:** No open text fields or form inputs requesting medical conditions, prescription lists, dates of birth, or health insurance policy numbers.
5. **NOT an Automated Clinical Decision System:** Zero diagnostic quizzes, symptom checkers, or automated drug interaction advice.

---

## 4. User Personas & Access Control

### 4.1 Personas
- **P-1: Public Community Resident / Mobile User:** Seeking immediate pharmacy location, directions, phone number, operating hours, and pharmacist availability.
- **P-2: Patient Seeking Specialized Medication:** Learning about non-sterile/sterile compounding, customized dosing, flavoring, or blister packaging.
- **P-3: Caregiver / Family Member:** Looking for guidance on how to transfer a family member’s medications or how local delivery works.
- **P-4: Content Administrator:** Manages page text, announcements, FAQs, and published hours.
- **P-5: Pharmacist-in-Charge (PIC):** Approves service descriptions, health disclaimers, and regulatory compliance.

### 4.2 Access Control
- All public pages are anonymously viewable.
- Zero patient authentication required (no patient accounts in MVP).
- Administrative content updates are restricted to authenticated administrators using MFA with deny-by-default access.

---

## 5. Functional Requirements (P0 Scope)

### F-01: Public Informational Web Pages (Priority: P0)
- **Home:** Brand introduction ("What is AIRO Pharmacy"), core pillars (Custom Care, Cost Transparency, Direct Pharmacist Access), contact hero, quick actions (Call, Directions, Transfer Info).
- **About Us:** Independent community pharmacy mission, local Charleston dedication, licensed staff philosophy.
- **Services Overview:**
  - *Compounding Pharmacy:* Explanation of personalized dosages, allergy-free formulations, liquid pediatric preparations, pet medications.
  - *Medication Synchronization & Compliance Packaging:* How multi-dose blister packs simplify daily routines.
  - *Prescription Transfer Guidance (Informational):* Step-by-step guidance on how to transfer prescriptions (by calling AIRO Pharmacy or having your doctor call).
  - *Local Delivery Information:* Service coverage overview, general Charleston delivery scheduling, call-to-schedule prompt.
  - *Wellness & Health Screenings:* Informational overview of blood pressure, blood glucose, and consultation services.
- **Contact & Location:** Interactive map, physical suite address, phone button, parking details, hours of operation.
- **Frequently Asked Questions (FAQ):** Insurance acceptance, transfer process, compounding turnaround times, delivery procedures.
- **Legal & Compliance:** Notice of Privacy Practices (HIPAA NPP), Terms of Use, Non-Discrimination Notice, and WCAG 2.2 AA Accessibility Statement.

### F-02: Actionable Frictionless CTAs (Priority: P0)
- **Click-to-Call:** Prominent tap targets (`tel:+18436403036`) launching mobile dialers directly.
- **Map Directions:** Deep links to Apple Maps / Google Maps targeting `1027 Physicians Dr, Suite 215, Charleston, SC 29414`.
- **Prescription Transfer Action:** Clear CTA: *"Transferring is simple. Call our pharmacy team at (843) 640-3036 and we handle the rest with your previous pharmacy."*
- **Emergency Disclaimer:** Visible on every page: *"If you are experiencing a medical emergency, please call 911 immediately."*

### F-03: Design System Tokens & Foundations (Priority: P0)
- Complete fidelity to [`docs/design.md`](./design.md) (Seed Design Tokens):
  - Primary text: `#1c3a13` (Deep forest green); Surface Base: `#000000`; Surface Strong: `#f6f7ef` (Light warm sage).
  - Typography: `Seed Sans` (fallback `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`).
  - Base: 14px / 19.6px line-height, weight 350. Scale: 10px, 12px, 14px, 16px, 18px, 20px, 32px, 36px.
  - Radii: 8px (xs), 16px (sm), 1000px (pill). Spacing: 4px, 5px, 6px, 7px, 8px, 10px, 10.5px, 12px.
  - Interactive states: `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`.
  - Minimum touch targets: >= 44x44px.

---

## 6. Deferred Scope (Post-MVP Roadmap)

| Module | Priority | Description | Required Gate |
| :--- | :---: | :--- | :---: |
| **OTC Catalog & Cart** | **P2** | Online shopping for approved vitamins/supplements. | Gate E (Merchant Underwriting) |
| **Online Payments** | **P2** | Hosted checkout for non-prescription orders. | Gate F (PCI-DSS & PSP Sign-Off) |
| **Patient Transfer Portal**| **P2** | Authenticated patient refill/transfer request intake. | Gate G (HIPAA Risk Review & BAAs) |

---

## 7. Non-Functional & Security Requirements

1. **Accessibility:** Strict WCAG 2.2 AA compliance; contrast ratio >= 4.5:1 (primary text `#1c3a13` on `#f6f7ef` provides 9.8:1); full keyboard navigation; screen-reader semantic landmarks.
2. **Zero PHI Exposure:** Zero form inputs collecting health/Rx data; zero tracking pixels or third-party marketing SDKs.
3. **Performance:** LCP <= 2.0s, INP <= 100ms, CLS <= 0.02, total initial JavaScript payload < 70 KB gzipped.
4. **Security Headers:** Strict CSP, HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
