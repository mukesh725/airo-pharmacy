# AIRO Pharmacy — Security Architecture & Threat Model (Gate C)
**Status:** APPROVED | **Scope:** Public Informational Presence (Non-PHI)  
**Security Framework:** OWASP ASVS 5.0 Level 2, OWASP Top 10, HHS OCR Tracking Guidance

---

## 1. Precise Trust Boundary Diagram

```
[ Public Internet / Visitor Browsers ]
                 │
                 │ TLS 1.3 Strict HTTPS
                 ▼
┌────────────────────────────────────────────────────────┐
│ Edge Network / CDN (Vercel / Cloudflare)               │
│ - DDoS Mitigation & Rate Limiting                      │
│ - Edge Caching of Static Pages (SSG)                   │
│ - Security Header Injection (CSP, HSTS, X-Content-Type)│
└───────────────────────┬────────────────────────────────┘
                        │
                        ▼
┌────────────────────────────────────────────────────────┐
│ Public Web Application (Next.js 15 App Router)        │
│ - Server-Rendered Semantic HTML                        │
│ - Seed Design Tokens & WCAG 2.2 AA Components          │
│ - Zero Third-Party Analytics / Zero Ad Pixels          │
│ - Zero Database Connections (Static/Server Non-PHI)   │
│ - Zero Public User Input Fields (Formless Model)       │
└────────────────────────────────────────────────────────┘
```

---

## 2. Data Classification Inventory

| Data Element | Classification | Storage Location | Sensitivity | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Pharmacy Name & Address** | Public | Static Bundle / HTML | Low | Verified physical location. |
| **Pharmacy Telephone** | Public | Static Bundle / HTML | Low | Actionable `tel:` link. |
| **Operating Hours** | Public | Static Bundle / HTML | Low | Operating schedule. |
| **Service Descriptions** | Public | Static Bundle / HTML | Low | Approved non-clinical copy. |
| **Patient Health Records** | **RESTRICTED / PHI** | **NONE (Zero Collection)** | **Critical** | **Strictly prohibited on public site.** |
| **Financial / Payment Data**| **RESTRICTED / PCI** | **NONE (Zero Collection)** | **Critical** | **Zero ecommerce in MVP.** |

---

## 3. STRIDE Threat Model & Mitigations

| Threat Category | Potential Vector | Engineering Mitigation | Negative Security Test |
| :--- | :--- | :--- | :--- |
| **S**poofing | Attacker creates fake lookalike pharmacy site | Strict DNSSEC, TLS 1.3 certificates, DMARC/SPF/DKIM on `airopharma.com`. | Certificate verification & DNS CAA checks. |
| **T**ampering | Client-side script injection modifying phone/address | Strict CSP (`default-src 'self'`), read-only static generation, zero inline scripts. | Attempt script injection in URL or query params. |
| **R**epudiation | Unauthorized modifications to published pharmacy copy | Git-based version control with signed commits and CI/CD audit logs. | Review deployment change logs. |
| **I**nformation Disclosure | Accidental PHI leak through tracking pixels or query params | Zero tracking pixels (Meta, TikTok, GA); zero form inputs; `Referrer-Policy: strict-origin-when-cross-origin`. | Network traffic audit confirming zero third-party outbound calls. |
| **D**enial of Service | High-volume bot requests targeting the web server | CDN edge caching, static asset distribution, Cloudflare / Vercel rate limiting. | Load testing static edge endpoints. |
| **E**levation of Privilege | Attacker gains administrative access to web platform | No public user authentication; administrative deployments restricted to protected repository branches with MFA. | Verify zero public login or account endpoints. |

---

## 4. Automated Security Acceptance Criteria (OWASP ASVS 5.0)

1. **ASVS V13.1 (Security Headers):**
   - Automated tests verify presence of:
     - `Content-Security-Policy`
     - `Strict-Transport-Security`
     - `X-Content-Type-Options: nosniff`
     - `X-Frame-Options: DENY`
     - `Referrer-Policy: strict-origin-when-cross-origin`
2. **ASVS V8.1 (Privacy & Third-Party Protection):**
   - Playwright automated network inspection confirms:
     - Zero requests sent to `facebook.com`, `google-analytics.com`, `tiktok.com`, or any ad tracker.
     - Zero external font CDN calls.
3. **ASVS V5.1 (Formless Architecture):**
   - Automated DOM scan confirms zero `<form>` or `<input type="text">` elements collecting user health or personal data.

