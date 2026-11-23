# AIRO Pharmacy — Phased Development Plan
Indicative implementation sequence, **not committed dates**. Approvers are roles, not assigned people.

| Phase | Outputs | Exit gate / accountable approval |
|---|---|---|
| 0 Discovery & verification | Confirm legal name/license, PIC, domain, services, hours, promotional claims, SKU classes, geography, processor eligibility; PRD v1 | A: Owner + PIC/compliance accept MVP and verified facts |
| 1 UX/content | sitemap, information architecture, mobile wireframes, design system, content matrix, accessibility criteria | B: Brand/content owner and PIC approve all medical/discount copy |
| 2 Technical/security design | architecture ADRs, system data flows, schema/API, threat model, vendor register, CI/test plan, PHI boundaries | C: Technical lead + security/compliance approve architecture; PHI deployment separately gated |
| 3 Public website | homepage, services, contact, location, SEO, structured data, responsive layouts, FAQs, policies | D: QA, content owner and PIC approve public release |
| 4 OTC catalog | inventory rules, approved products, pricing, search/filter, admin review workflow | E: PIC + store operations approve online eligible SKUs |
| 5 OTC checkout | PSP underwriting, hosted checkout, tax/fulfillment policy, webhooks, refunds, reconciliation, receipts | F: PSP approval, payments/PCI review, QA test orders |
| 6 Secure patient services (optional later) | risk assessment, BAA register, isolated app/DB, identity, transfer/refill request flow, staff dashboard, audit | G: PIC, privacy/security, legal and operations sign off after testing |
| 7 Operations & optimization | load and accessibility tests, security regression, backup restores, incident tabletop, monitoring, SEO | H: go-live review and ongoing owner assignment |

## Feature-by-feature implementation loop (every phase)
1. Read PRD requirement + linked acceptance criteria.
2. Produce plan, files to edit, data classification and new threat surface.
3. Request human approval.
4. Implement only the bounded feature on a short-lived branch/worktree.
5. Create tests (happy path, invalid input, unauthorized, boundary errors).
6. Run lint, TypeScript, tests, build, SAST/SCA and browser checks.
7. Report exact command outcomes, screenshots, diff summary, unresolved risks.
8. Merge only after review; update docs and decisions.

## Example release criteria
- Public pages have verified contact content and no unsubstantiated discount claims.
- No PHI collection in public forms, event tracking or logs.
- Regulated product classes denied from all commerce endpoints.
- Admin changes require permissions, approval and audit.
- Successful and failed payment flows tested, idempotent order fulfillment proven.
- Monitoring, disaster recovery and alert escalation tested.
- Secure requests require their own later approval gate, not merely successful CI.

## Roles requiring owner designation
Business sponsor; Pharmacist in Charge/clinical reviewer; legal/privacy/security reviewer; product owner; lead developer; QA/test owner; fulfillment/operations owner; payment liaison. No individuals or deadlines are assigned in this plan.

## Decisions to record in `DECISIONS.md`
D-001 Phase-1 public-site only vs OTC purchase; D-002 regulated product rule; D-003 approved PSP; D-004 secure request architecture; D-005 hosting and BAA coverage; D-006 pharmacy software integration; D-007 privacy/retention; D-008 delivery service area; D-009 service/price claims; D-010 analytics policy.
