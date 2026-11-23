# AIRO Pharmacy — Copy-and-Paste Antigravity Prompts
Each prompt assumes repository root contains `docs/` documents in this package. Execute sequentially only after the prior phase's review.

## Prompt 0 — Discovery / PRD refinement
/plan
Read all project docs. Act as product manager, pharmacy commerce architect, and security reviewer. Verify consistency and list every missing decision; do not invent facts. Revise `docs/01_PRD.md` into an approval-ready PRD with user stories, P0/P1/P2 requirements, testable acceptance criteria, role matrix, content approval, and strict separation between OTC commerce and prescription-service intake. Do not write application code. Provide an unresolved-questions register and STOP for Gate A approval.

## Prompt 1 — UX and site map
/plan
Based on the approved PRD, produce `docs/SITEMAP.md`, `docs/UX_FLOWS.md`, and `docs/CONTENT_APPROVAL.md`. Draft page outlines for home, about, services, prescription transfers/refills information, compounding, delivery, insurance/cost support, testing, OTC catalog and contact. Label every operational/service/discount fact UNVERIFIED until approved; include WCAG 2.2 AA and mobile behavior. No clinical recommendations or PHI forms. Produce wireframe descriptions, not production code. STOP for Gate B.

## Prompt 2 — Architecture / threat model
/plan
Review approved PRD and architecture. Produce ADRs, precise trust-boundary diagram, ERD, data classification inventory, endpoint inventory, third-party vendor due diligence/BAA checklist, STRIDE threat model and security acceptance tests. Recommend a NON-PHI public hosting configuration and a separately gated PHI service only if required. Identify why Stripe or other PSP cannot be assumed approved for a pharmacy. Do not code. STOP for Gate C.

## Prompt 3 — Scaffold only
/plan
Implement only the approved NON-PHI public app foundation using pinned supported versions of Next.js, TypeScript, Tailwind and the selected component library. Initialize repo scripts for typecheck, lint, unit tests, Playwright, build and CI. Add strict env validation, `.env.example` placeholders, basic CSP/headers, logging redaction, documentation. Do not create patient forms, authentication or payment flows. Run tests and report output. STOP for review.

## Prompt 4 — Homepage / public content
/plan
Implement home, services, contact, about, FAQ and public legal page shells using approved content only. Display the verified brand, phone, address and hours; show drafts instead of invented claims. Responsive, accessible and SEO-ready; use placeholders for unapproved facts. Add test cases covering navigation, keyboard accessibility, contact actions, and mobile layouts. Prohibit PHI entry in public forms. STOP after browser screenshots and test logs.

## Prompt 5 — OTC catalog
/plan
Implement strictly approved OTC/non-drug product catalog with server-controlled publish, eligibility and age/fulfillment controls; public product search; product detail pages; basic inventory snapshots; secure content admin approval. Implement tests that reject any Rx/pharmacy-only product in catalog and cart API even if a client submits a forged SKU. No payment integration yet. STOP and request SKU/PIC approval.

## Prompt 6 — Checkout (requires PSP written approval)
/plan
ONLY if payment processor has approved AIRO Pharmacy merchant activity and fulfillment/tax policies are signed off: implement server-priced OTC cart, hosted checkout, signature-verified webhook, idempotent order state machine, refunds and order-reconciliation tests. Never handle PAN/CVV. Never include patient PHI in checkout metadata, receipts or analytics. Demonstrate replay, spoofing, price manipulation and ineligible-SKU negative tests. STOP for merchant/security approval before live payments.

## Prompt 7 — Secure patient services (DEFERRED and separately approved)
/plan
Proceed ONLY if Gate G is explicitly approved: legal/PIC authorization, HIPAA risk analysis, BAAs, secure hosting, verified identity and staff SOPs. Create isolated service/DB and carefully scoped transfer/refill intake. Request means 'staff review requested', not prescription acceptance, fulfillment or medical advice. Implement ownership/assignment authorization, immutable redacted audit, no-store cache, non-PHI notifications, MFA for staff, comprehensive negative tests. Use synthetic patient data only. STOP for independent security review; never launch automatically.

## Prompt 8 — Release audit
/plan
Do not change product scope. Verify every PRD acceptance criterion with evidence; run unit/integration/e2e, typecheck/lint/build, dependency/secret scans, accessibility, security authorization, payment replay checks, CI approvals, backup restoration and rollback exercises. Generate `docs/RELEASE_REPORT.md` with pass/fail, exact commands, risk severity, unresolved blockers and approver checklist. Do not deploy without explicit approval.

## Reusable feature execution prompt
Implement only requirement [F-XX] from approved PRD. First list assumptions, files, data sensitivity, attack surface, API schema, role permissions, edge cases and tests; stop for approval. Once approved, write minimal change plus test cases for success, validation failures, IDOR/role abuse, error and retry. Execute checks and report verifiable evidence and remaining risks.
