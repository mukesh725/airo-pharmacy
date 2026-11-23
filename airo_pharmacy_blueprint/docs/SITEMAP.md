# AIRO Pharmacy — Information Architecture & Sitemap
**Version:** 1.0 | **Date:** 2026-11-18 | **Status:** PENDING REVIEW — Awaiting Gate B Approval  
**Scope:** Informational Public Presence (Zero Ecommerce / Zero PHI)  
**Design Reference:** [`docs/design.md`](./design.md) (Seed Design Tokens, WCAG 2.2 AA)

---

## 1. Global Navigation Architecture

The site structure is optimized for instant mobile comprehension, rapid access to pharmacist contact, and clear education on AIRO Pharmacy’s community services.

```
AIRO Pharmacy Informational Web Platform
│
├── / (Home — What is AIRO Pharmacy)
├── /about (Independent Pharmacy Mission & Charleston Community Care)
├── /services (Services Overview Hub)
│   ├── /services/compounding (Specialized & Custom Formulations)
│   ├── /services/transfer (How to Transfer Prescriptions — Step-by-Step)
│   ├── /services/delivery (Charleston Local Delivery Information)
│   ├── /services/medication-sync (Medication Synchronization & Packaging)
│   └── /services/screenings (Health Screenings & Wellness Consultations)
├── /insurance-savings (Insurance Coverage & Transparent Pricing Philosophy)
├── /contact (Location, Operating Hours, Interactive Map, Direct Phone)
├── /faq (Frequently Asked Questions)
└── /legal
    ├── /legal/privacy (HIPAA Notice of Privacy Practices - NPP)
    ├── /legal/terms (Website Terms of Use)
    └── /legal/accessibility (WCAG 2.2 AA Accessibility Statement)
```

---

## 2. Page Specifications & Content Hierarchy

### 2.1 `/` — Home (What is AIRO Pharmacy)
- **Primary Intent:** Introduce AIRO Pharmacy, communicate the core proposition (*"The Right Medication, for the Right Patient, at the Right Cost"*), provide immediate operating hours/phone, and highlight key service pillars.
- **Header:** Sticky minimalist navigation with AIRO wordmark, quick dial button `(843) 640-3036`, and accessible hamburger menu on mobile.
- **Hero Section:**
  - Headline: *A Community Pharmacy Built Around You.*
  - Subhead: *Personalized medication care, custom compounding, and reliable local delivery in Charleston, SC.*
  - Primary CTAs: `Call Pharmacy` (primary pill button `#1c3a13`) and `Get Directions` (secondary outline button).
  - Quick Info Bar: Address snapshot (`1027 Physicians Dr, Suite 215`) + Today's Hours snapshot.
- **Pillar Highlights (3 Cards):**
  1. *Custom Compounding:* Tailored formulations, allergen-free alternatives, pediatric liquids.
  2. *Direct Pharmacist Access:* Speak directly with our clinical team without automated phone mazes.
  3. *Cost & Insurance Support:* Transparent pricing options, generic alternatives, and local delivery.
- **Transfer Prescription Banner:** Clear, simple instructions to transfer prescriptions by phone.
- **Emergency Disclaimer Footer Banner:** *"If you are experiencing a medical emergency, call 911 immediately."*

### 2.2 `/about` — About AIRO Pharmacy
- **Primary Intent:** Share the pharmacy’s background, independent community care philosophy, and commitment to the Lowcountry region.
- **Sections:**
  - *Our Story:* Why independent pharmacy care matters in Charleston.
  - *Our Pharmacists:* Dedicated clinical guidance, patient advocacy, and accessible counseling.
  - *The AIRO Difference:* High-touch service, medication packaging, compounding expertise.
  - *Community Focus:* Serving Charleston, West Ashley, and surrounding neighborhoods.

### 2.3 `/services` — Services Hub & Subpages
- **Primary Hub (`/services`):** Comprehensive directory of all services offered.
- **Subpage: `/services/compounding`:**
  - What is compounding? (Dosage customization, flavorings, veterinary care, discontinuation solutions).
  - Safety & quality controls (USP standards compliance).
  - How prescribers and patients request compounding.
- **Subpage: `/services/transfer`:**
  - Simple 3-step guide to transferring an existing prescription:
    1. Call AIRO Pharmacy at (843) 640-3036.
    2. Provide your name and current pharmacy name.
    3. Our pharmacists handle the prescription transfer directly.
  - Clear notice: *No web forms needed; all transfers handled securely over the phone.*
- **Subpage: `/services/delivery`:**
  - Information on local prescription delivery in the Charleston area.
  - Courier scheduling details and call-to-schedule CTA.
- **Subpage: `/services/medication-sync`:**
  - Synchronization of monthly refills to a single pick-up or delivery date.
  - Multi-dose blister compliance packaging options.
- **Subpage: `/services/screenings`:**
  - In-person wellness checks (Blood pressure, glucose monitoring, medication therapy management).

### 2.4 `/insurance-savings` — Insurance & Cost Support
- **Primary Intent:** Reassure patients regarding insurance acceptance and affordability.
- **Sections:**
  - *Insurance Plans Accepted:* Medicare Part D, major commercial PBMs, South Carolina Medicaid.
  - *Affordability Support:* Assistance finding manufacturer copay assistance and generic cost alternatives.
  - *Transparency Promise:* Upfront pricing before filling; zero hidden fees.

### 2.5 `/contact` — Location, Hours & Direct Contact
- **Primary Intent:** Direct, actionable navigation and communication channels.
- **Components:**
  - Full Address: `1027 Physicians Dr, Suite 215, Charleston, SC 29414`.
  - Actionable Telephone: `(843) 640-3036` (tap-to-call).
  - Email for General Non-Clinical Inquiries: `airopharmacy@airopharma.com`.
  - Stated Operating Hours table (Mon–Fri 9am–6pm, Sat 9am–3pm, Sun Closed).
  - Directions Card: Integrated map container + native links for Apple Maps and Google Maps.
  - Parking & Building Access: Ground-level parking and elevator access details.

### 2.6 `/faq` — Frequently Asked Questions
- Accordion-based answers covering:
  - How do I transfer my prescription?
  - Does AIRO Pharmacy accept my insurance?
  - How long does custom compounding take?
  - Can my doctor send prescriptions electronically?
  - How does local delivery work?

### 2.7 Legal & Privacy Suite (`/legal/*`)
- **HIPAA Notice of Privacy Practices (NPP):** Comprehensive federal privacy disclosure detailing how patient health information is protected.
- **Website Terms of Use:** Information-only disclaimers; no online prescription dispensing.
- **Accessibility Statement:** Commitment to WCAG 2.2 AA standards, contact details for accessibility accommodations.

---

## 3. Component Density & Design Tokens Alignment

Per [`docs/design.md`](./design.md), the informational experience maintains strict layout and component density standards:

| Component Type | Count / Density Guidelines | Design Tokens Enforced |
| :--- | :--- | :--- |
| **Links** | ~35 across global navigation, footer, inline CTAs | Primary `#1c3a13`, underline on hover, visible focus ring |
| **Buttons** | ~12 primary actions (Call, Directions, Transfer Info) | Pill shape (`radius.md: 1000px`), height 44px min, text `#fcfcf7` on `#1c3a13` |
| **Cards** | 4–6 feature cards across home and services | Surface strong `#f6f7ef`, border radius `radius.sm: 16px`, padding 24px |
| **Navigation** | 3 navigation anchors (Header, Mobile Drawer, Footer) | Clean typography, `Seed Sans`, 14px base, uppercase tracking |
| **Input Fields** | **Zero inputs** (no public forms, no search input in MVP) | Eliminates injection surface and accidental PHI entry |

