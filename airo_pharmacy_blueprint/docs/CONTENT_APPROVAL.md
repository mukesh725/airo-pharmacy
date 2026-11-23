# AIRO Pharmacy — Content Matrix & Verification Register
**Version:** 1.0 | **Date:** 2026-11-18 | **Status:** PENDING REVIEW — Awaiting Gate B Approval  
**Working Roles:** Pharmacist-in-Charge (PIC), Brand/Content Approver, Legal Reviewer  
**Design Reference:** [`docs/design.md`](./design.md) (Seed Design Tokens, WCAG 2.2 AA)

---

## 1. Content Verification Standards

In accordance with South Carolina Board of Pharmacy advertising regulations, FTC health claim substantiation guidelines, and [`docs/06_ANTIGRAVITY_RULES.md`](./06_ANTIGRAVITY_RULES.md):
- Every operational claim, service description, or pricing statement is tagged with its verification status.
- Items marked **`[UNVERIFIED - DRAFT PLACEHOLDER]`** must display draft qualifiers or neutral inquiries on the public site until formally signed off by the PIC.
- Claims of clinical superiority, guaranteed outcomes, or comparative cost savings are strictly prohibited.

---

## 2. Page Content Outlines & Claims Register

### 2.1 Global Header & Emergency Notice
| Copy Block | Stated Text / Claim | Verification Status | Legal / Clinical Rationale |
| :--- | :--- | :---: | :--- |
| **Emergency Notice** | *"If you are experiencing a medical emergency, call 911 immediately. This website provides general information and does not provide emergency medical services."* | **[VERIFIED STANDARD]** | Mandatory safety disclaimer across all public healthcare portals. |
| **Phone Action** | `(843) 640-3036` | **[VERIFIED - OPERATIONAL]** | Directly connects to Charleston facility. |
| **Address Action** | `1027 Physicians Dr, Suite 215, Charleston, SC 29414` | **[VERIFIED - OPERATIONAL]** | Confirmed suite location. |

---

### 2.2 Homepage (`/`)
| Section | Copy / Claim | Verification Status | Reviewer Notes |
| :--- | :--- | :---: | :--- |
| **Hero Title** | *"A Community Pharmacy Built Around You."* | **[APPROVED DRAFT]** | Welcoming, non-comparative brand claim. |
| **Brand Proposition**| *"The Right Medication, for the Right Patient, at the Right Cost."* | **[APPROVED DRAFT]** | Approved core brand motto. |
| **Service Pillar 1** | *Custom Compounding:* Specialized formulations, allergen-free capsules, and pediatric liquids prepared to your physician's exact specifications. | **[UNVERIFIED - DRAFT]** | PIC must confirm compounding equipment and USP compliance readiness. |
| **Service Pillar 2** | *Direct Pharmacist Access:* Speak directly with our licensed pharmacy team for consultations, medication reviews, and transfer assistance. | **[APPROVED DRAFT]** | Core independent pharmacy standard. |
| **Service Pillar 3** | *Medication Synchronization:* Simplify your health routine by coordinating all maintenance medications to a single monthly schedule. | **[APPROVED DRAFT]** | Standard community adherence program. |
| **Transfer Banner** | *"Transferring your prescriptions to AIRO Pharmacy takes less than 2 minutes. Just give us a call at (843) 640-3036."* | **[APPROVED DRAFT]** | Directs action to phone; zero web form. |

---

### 2.3 About AIRO Pharmacy (`/about`)
| Section | Copy / Claim | Verification Status | Reviewer Notes |
| :--- | :--- | :---: | :--- |
| **Our Story** | AIRO Pharmacy was established to restore personal connection and transparent care to community pharmacy practice in Charleston, South Carolina. | **[APPROVED DRAFT]** | Authentic local narrative. |
| **Our Standards** | Practicing under the supervision of licensed South Carolina pharmacists, adhering to the highest standards of safety, accuracy, and patient privacy. | **[VERIFIED STANDARD]** | Aligned with SC Pharmacy Practice Act. |
| **Charleston Dedication**| Proudly serving patients, families, and healthcare providers across West Ashley and the greater Charleston Lowcountry region. | **[APPROVED DRAFT]** | Regional scope definition. |

---

### 2.4 Services Directory (`/services/*`)
| Service | Detailed Copy / Claim | Verification Status | Reviewer Notes |
| :--- | :--- | :---: | :--- |
| **Compounding** (`/services/compounding`) | *"Personalized medicine tailored to unique patient needs: gluten/dye-free medications, customized strengths, pediatric flavorings, and veterinary prescriptions."* | **[UNVERIFIED - DRAFT]** | PIC must approve specific non-sterile/sterile compounding capabilities offered. |
| **Prescription Transfers** (`/services/transfer`) | *"Moving your prescriptions to AIRO is simple. Call our staff with your current pharmacy details; our pharmacists manage the transfer directly with your previous pharmacy."* | **[VERIFIED WORKFLOW]** | 100% phone-based transfer intake; zero PHI input on web forms. |
| **Local Delivery** (`/services/delivery`) | *"Reliable, professional prescription delivery available across the Charleston area for maintenance medications. Contact our team to verify delivery scheduling to your address."* | **[UNVERIFIED - DRAFT]** | Exact ZIP codes and delivery schedule to be confirmed by store operations. |
| **Medication Sync** (`/services/medication-sync`) | *"No more multiple trips to the pharmacy. We synchronize your prescription refills to a single date each month, with convenient multi-dose packaging available."* | **[APPROVED DRAFT]** | Standard community adherence workflow. |
| **Health Screenings** (`/services/screenings`) | *"In-pharmacy consultations, blood pressure checks, and medication therapy reviews."* | **[UNVERIFIED - DRAFT]** | Lab screening services (glucose/A1C) pending PIC operational readiness. |

---

### 2.5 Insurance & Savings Philosophy (`/insurance-savings`)
| Section | Copy / Claim | Verification Status | Reviewer Notes |
| :--- | :--- | :---: | :--- |
| **Insurance Acceptance** | *"We accept most major commercial insurance plans, Medicare Part D, and South Carolina Medicaid."* | **[UNVERIFIED - DRAFT]** | PBM contracted provider networks must be confirmed by billing manager. |
| **Pricing Transparency**| *"We believe in upfront pricing. If you do not have insurance or have a high-deductible plan, our team explores generic equivalents and manufacturer copay options."* | **[APPROVED DRAFT]** | Transparent, non-guaranteed assistance statement. |
| **Savings Disclaimer** | *"Medication costs vary by insurance coverage, deductible status, and manufacturer pricing. AIRO Pharmacy does not guarantee specific dollar savings."* | **[VERIFIED STANDARD]** | Mandatory legal disclaimer preventing false advertising claims. |

---

### 2.6 Contact, Location & Hours (`/contact`)
| Item | Exact Display Value | Verification Status | Notes |
| :--- | :--- | :---: | :--- |
| **Facility Address** | `1027 Physicians Dr, Suite 215, Charleston, SC 29414` | **[VERIFIED]** | Ground floor / elevator accessible. |
| **Telephone** | `(843) 640-3036` | **[VERIFIED]** | Primary voice and consultation line. |
| **Email** | `airopharmacy@airopharma.com` | **[VERIFIED]** | Non-clinical correspondence notice included. |
| **Standard Hours** | Monday – Friday: 9:00 AM – 6:00 PM<br>Saturday: 9:00 AM – 3:00 PM<br>Sunday: Closed | **[UNVERIFIED - DRAFT]** | Store operations must verify initial opening schedule. |

---

## 3. Mandatory Non-PHI Notice (Placed on Contact & Transfer Pages)

> **Important Privacy Notice:**  
> *"To safeguard your medical privacy and comply with federal HIPAA privacy regulations, this website does not collect medical histories, prescription lists, or health insurance policy numbers. Please do not send confidential medical records or prescription details via web forms or general email. All prescription transfers and clinical consultations are conducted securely by telephone or in person at our pharmacy."*

---

## 4. Gate B Content Approval Sign-Off Checklist

Before proceeding to **Phase 2 (Architecture & Threat Model)** and **Phase 3 (Next.js Application Scaffold)**, the designated approvers must sign off:

- [ ] **Content Accuracy:** All factual descriptions of services accurately represent AIRO Pharmacy's planned capabilities.
- [ ] **Regulatory Copy Review:** Health disclaimers, emergency notices, and transfer guidance comply with SC Board of Pharmacy and federal standards.
- [ ] **Non-PHI Guarantee:** Confirmation that zero medical input forms exist across the public platform.
- [ ] **Gate B Sign-Off Executed:** Approved by Brand Lead and Pharmacist-in-Charge.

