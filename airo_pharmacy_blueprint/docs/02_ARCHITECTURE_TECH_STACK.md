# AIRO Pharmacy — Technical Stack & System Architecture
Status: proposed / conditional.

## Guiding design
Separate an **anonymous/public OTC commerce boundary** from an **authenticated PHI boundary**. Prefer modular monolith for public store; use a distinct restricted application/service and database for future patient requests rather than mixing PHI and carts. No need for microservices beyond this risk boundary.

## Recommendation by component
- Public frontend: Next.js App Router + React + TypeScript + Tailwind CSS + shadcn/ui. Pin supported versions at scaffold time and run framework security updates.
- Public CMS: typed content stored in public DB or a managed CMS restricted to non-PHI. Draft -> review -> publish approvals.
- OTC commerce: PostgreSQL + Drizzle or Prisma; server-validated product/order rules; transactions and idempotent order state machine.
- Payments: **do not choose Stripe by default**. Pharmacy activities may fall in restricted online-pharmacy categories. Obtain written merchant underwriting/approval and use that processor's hosted checkout. Never persist PAN/CVV.
- Public deployment: managed Next.js hosting permitted for NON-PHI workloads only; ensure telemetry, forms, caches and logs do not capture PHI. Example Vercel/public edge, but verify contracts and data exposure.
- PHI service (only after Gate C): Next.js/TypeScript or a small Node service on Google Cloud Run; Cloud SQL for PostgreSQL (private connectivity), Secret Manager, Cloud KMS, Cloud Logging configured to avoid PHI in event bodies, private object storage where needed; execute applicable BAA and confirm covered-product/settings scope. Google Cloud supports these components under documented HIPAA arrangements, but deployment configuration must still be validated.
- Identity: managed auth with verified support for required HIPAA obligations, BAA as appropriate, MFA for staff, strict session and RBAC/ABAC. Do not assume a generic auth SaaS is HIPAA-appropriate.
- Messaging: PHI-free transactional status notifications through approved providers or a fully vetted BAA-backed secure messaging system; never include meds/conditions in default email/SMS.
- Observability: separate public telemetry and restricted PHI-area logs; security audit store; redact all PII/ePHI at ingress and error capture.
- Tests: Vitest, Playwright, API integration, access-matrix tests; secret scanning, SAST, SCA, IaC scanning.
- CI/CD: GitHub Actions with protected branches, dependency review, ephemeral test DB, approval for staging/prod, signed artifacts if practical.

## Logical architecture
```
Visitor browser
  |-- Public site / OTC shop (NO PHI) -- Public API -- Public PostgreSQL
  |                                      |-- approved hosted payment PSP
  |                                      |-- public non-PHI content
  |
  `-- Patient services (PHI; gated) -- Auth+MFA as needed -- PHI API
                                          |-- policy enforcement
                                          |-- isolated private PostgreSQL
                                          |-- immutable audit events
                                          `-- staff review / approved communication

Operations: separate secrets, IAM, logs, backup plans, DNS/routing, release approvals.
```

## Trust boundaries
TB1 public browser to application: TLS, session, server authorization, rate limits, input controls.
TB2 public commerce to payment processor: signed server-only checkout configuration, webhook signature + replay protection, no card capture.
TB3 patient browser to PHI boundary: secure account verification; no trackers/advertising pixels; strict no-store headers; session protection and consent/privacy notices.
TB4 staff to PHI boundary: MFA, device/access policy, least-privilege roles, audit.
TB5 app to third parties: inventory and messaging integrations only through vetted vendor contracts; minimum data; retry/idempotency.
TB6 developer/AI to source/infra: least-privilege agent; no production credentials, PHI or unrestricted deployment access.

## Request flows
Public catalog: server fetches approved OTC SKUs -> browser shows public data. Product admin changes audited.
OTC checkout: server independently recalculates basket/tax/shipping -> creates order pending -> redirects to approved hosted PSP -> signed webhook settles order in transaction -> operations fulfillment.
Patient request (later): secure auth/verification -> input validation -> encrypted PHI record -> work queue -> assigned staff review -> customer status sans PHI in external notifications. No pharmacy prescription record modification by website without explicitly approved integration.

## Security/availability defaults
Use deny-by-default authorization on every server action; owner/tenant policies; CSRF defenses; CSP and secure headers; secure/httpOnly/SameSite cookies; per-route throttles; outbound egress controls; no-store cache on authenticated responses; encryption in transit and at rest; scoped service accounts; audited backups + restoration; hard production/staging separation.

## Hosting decision gate
For public side, choose based on operations budget/performance. For PHI, require documented BAA, supported services, configuration review, security risk analysis, and legal approval BEFORE sending real patient data. “HIPAA-compliant cloud” is not sufficient.
