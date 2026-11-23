# AIRO Pharmacy — User Experience (UX) Flows & Wireframe Specifications
**Version:** 1.0 | **Date:** 2026-11-18 | **Status:** PENDING REVIEW — Awaiting Gate B Approval  
**Scope:** Informational Public Storefront (Zero Ecommerce / Zero PHI)  
**Design Reference:** [`docs/design.md`](./design.md) (Seed Design Tokens, WCAG 2.2 AA)

---

## 1. Primary User Journeys (UX Flows)

### Journey 1: Immediate Mobile Access (Find, Verify & Call)
**User Persona:** P-1 (Mobile Visitor seeking immediate access).

```
[User arrives on Homepage on Mobile]
                 ↓
[Hero displays headline & quick-info pill]
(Address: 1027 Physicians Dr, Suite 215 • Hours: Mon–Fri 9am–6pm)
                 ↓
[User taps primary action: "Call (843) 640-3036"]
                 ↓
[Native Mobile Phone Dialer launches immediately]
                 ↓
[User connects directly with an AIRO Pharmacy staff member]
```

- **Frictionless Fallback:** If the user prefers in-person visits, tapping `Get Directions` opens their default navigation app (Apple Maps or Google Maps) with coordinates pinned directly to the Physicians Dr facility.

---

### Journey 2: Prescription Transfer Guidance (Zero PHI Entry)
**User Persona:** P-3 (Caregiver / New Patient transferring an ongoing medication).

```
[User taps "Transfer Prescriptions" in Navigation / Banner]
                 ↓
[User lands on /services/transfer]
                 ↓
[Clear 3-Step Visual Card Sequence]
  1. Call AIRO Pharmacy at (843) 640-3036
  2. Tell us your name and where your prescription is currently filled
  3. Our pharmacists contact your previous pharmacy to transfer the file
                 ↓
[Notice Card: "No paperwork or online forms needed."]
                 ↓
[Primary Action Button: "Call Pharmacy to Transfer"]
```

- **Security & Privacy Boundary:** The page intentionally has **no text input forms**. Patients are never asked to enter medication names, dosage, or personal identifiers on the web page.

---

### Journey 3: Specialized Compounding Exploration
**User Persona:** P-2 (Patient with dye allergy or child needing liquid formulation).

```
[User navigates to /services/compounding]
                 ↓
[Overview of Compounding Expertise]
(Pediatric liquid formulations, allergen/dye-free capsules, specialized veterinary care)
                 ↓
[Safety & Standards Assurance]
(Prepared under strict USP 795 / 797 guidelines by licensed pharmacists)
                 ↓
[How Your Doctor Orders Compounding]
("Ask your prescriber to send your prescription directly to AIRO Pharmacy in Charleston")
                 ↓
[CTA: "Speak with Our Compounding Pharmacist" -> tel:+18436403036]
```

---

### Journey 4: Local Delivery Information
**User Persona:** P-1 / P-3 (Homebound resident or busy caregiver).

```
[User navigates to /services/delivery]
                 ↓
[Delivery Overview Card]
(Local Charleston courier delivery available for maintenance medications)
                 ↓
[Service Boundaries & Scheduling Details]
(Covering Charleston, West Ashley, and surrounding communities)
                 ↓
[Call-to-Schedule CTA]
("Call our team at (843) 640-3036 to verify delivery to your address")
```

---

## 2. Wireframe Specifications & Component Anatomy

### 2.1 Global Header & Navigation (`<Header>`)
- **Desktop Anatomy (>= 1024px):**
  - Left: AIRO Pharmacy Wordmark (Seed typography, `#1c3a13`, 18px bold).
  - Center: Nav links (`About`, `Services`, `Insurance & Savings`, `Contact`, `FAQ`).
  - Right: Quick Action Pill Button: `Call (843) 640-3036` (Height 44px, background `#1c3a13`, text `#fcfcf7`, radius `1000px`).
- **Mobile Anatomy (< 1024px):**
  - Left: AIRO Pharmacy Wordmark.
  - Right: Quick Dial Icon (`tel:+18436403036`) + Accessible Hamburger Menu Button (min 44x44px touch target).
  - Drawer Menu: Full-screen overlay in `#f6f7ef` with 24px spacing, keyboard trap, and explicit close button.

### 2.2 Homepage Hero Section (`<Hero>`)
- **Background:** Clean high-contrast `#f6f7ef` surface with subtle natural border.
- **Copy Hierarchy:**
  - Badge (xs: 10px uppercase tracking): `CHARLESTON, SC • INDEPENDENT COMMUNITY PHARMACY`
  - Headline (3xl: 32px / 4xl: 36px desktop): *A Community Pharmacy Built Around You.*
  - Subhead (md: 14px / lg: 16px, weight 350, line-height 24px): *The Right Medication, for the Right Patient, at the Right Cost. Personalized care, custom compounding, and dedicated clinical support.*
- **Action Group:**
  - Button 1 (Primary Pill `#1c3a13`): `Call (843) 640-3036`
  - Button 2 (Secondary Outline): `Directions & Hours`
- **Floating Info Pill:**
  - Location: `1027 Physicians Dr, Suite 215, Charleston` • `Mon–Fri 9am–6pm`

### 2.3 Service Cards Grid (`<ServicesGrid>`)
- 3-Column Responsive Grid (1 col mobile, 2 col tablet, 3 col desktop).
- Card Anatomy:
  - Surface: `#f6f7ef` background, border 1px solid rgba(28, 58, 19, 0.08), radius `16px`.
  - Icon: Minimalist single-tone SVG (`#1c3a13`).
  - Title: 18px bold (`#1c3a13`).
  - Description: 14px base (`#1c3a13` at 85% opacity).
  - Text Link: `Learn More →` with 3px focus ring on `:focus-visible`.

### 2.4 Global Footer (`<Footer>`)
- Dark high-contrast footer (`color.surface.base: #000000` with text `#fcfcf7`).
- Elements:
  - Column 1: AIRO Pharmacy logo + mission statement + physical address.
  - Column 2: Navigation Links (About, Services, Transfer, Compounding, Delivery).
  - Column 3: Contact & Hours details (`(843) 640-3036`, `airopharmacy@airopharma.com`).
  - Column 4: Regulatory & Legal notices (Notice of Privacy Practices, Terms, Accessibility Statement).
  - Emergency Warning Bar: *"Medical Emergency: If you are experiencing a life-threatening medical emergency, call 911 immediately. This website is informational only."*

---

## 3. Accessibility & Keyboard Navigation Specification (WCAG 2.2 AA)

1. **Skip to Main Content Link:** First focusable element on every page; hidden visually until focused; jumps keyboard focus past navigation directly to `<main id="main-content">`.
2. **Tab Order & Landmarks:**
   - Logical tab flow: Skip Link -> Header Logo -> Navigation Links -> Action Button -> Main Hero -> Content Landmarks -> Footer.
3. **Focus States:** Every focusable element displays an explicit 3px outline in `#1c3a13` with 2px offset on `:focus-visible`. Outlines are never suppressed (`outline: none` without replacement is strictly prohibited).
4. **Touch Target Sizing:** All mobile touch targets (links, buttons, menu icons) enforce a minimum bounding box of **44px by 44px**.
5. **Screen Reader Live Regions:** Dynamic announcements (such as mobile menu open/close) communicate state via `aria-expanded` and `aria-label`.

