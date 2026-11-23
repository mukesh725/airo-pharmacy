# AIRO Pharmacy — Threat Model and Security Controls
Status: preliminary STRIDE-based analysis; not a completed HIPAA security risk assessment.

## Assets
Personal identifiers; potential ePHI; staff credentials; admin privileges; OTC order details; processor references; website content; integrations; backup keys; audit trails; customer trust.

## Adversaries
External attackers, credential-stuffers, fraudulent OTC buyers, unauthorized patients, malicious/compromised staff, compromised dependencies, misconfigured vendors, prompt-injected AI agent content.

## Risks / mitigations / verification
| Threat | Impact | Controls | Negative test |
|---|---|---|---|
| Impersonation and account takeover | High | MFA staff, secure auth, rate limits, suspicious access detection | Repeated login, stolen session, privilege expiry |
| IDOR, record exposure | Critical | Each-request owner/assignment authorization, deny default, DB isolation | User A requests B resource |
| PHI sent to analytics, logs or LLM | Critical | No trackers on secure flows, request/body redaction, approved providers only, no PHI in AI prompts | Inspect browser network/log exports |
| SSRF via integrations | High | Allowlisted URLs, private-network blocks, timeouts, egress firewall | Internal metadata URL attempts |
| SQL injection/XSS | High | Bound params, validated schemas, safe HTML rendering, CSP | Malicious parameter + persisted text |
| CSRF/session misuse | High | SameSite cookies, origin/CSRF controls, secure/httpOnly, session rotation | Cross-origin mutation attempt |
| Price/cart manipulation | High | Server totals, SKU class rules, inventory transaction | Tamper request totals |
| Fake/replayed payment webhook | High | Signature verification, event unique key, order state machine | Replay paid event twice |
| Staff privilege escalation | Critical | Least privilege, access reviews, audit + alerts, break-glass procedure | Content admin reads PHI |
| Weak secrets/IaC | High | Secret Manager, isolated environments, CI secret scan, restricted IAM | Scan repo/container/env |
| Unlawful or unsafe medication workflow | Critical | No Rx cart, gated PIC approval, licensed systems only, pharmacist oversight | Attempt Rx add-to-cart |
| AI agent exfiltration/destructive edits | High | Sandbox, ask/deny tool permissions, no production secrets, code review | Prompt injection in repo/web content |
| Backup/ransomware and outages | High | Encrypted backups, restore drills, limited deletion permissions | Restore test and recovery drill |
| Unreviewed marketing savings claims | Medium/High | Evidence register and content approval workflow | Draft claims rejected without approval |

## Mandatory requirements before PHI ingestion
1. Determine covered-entity/business-associate relationships with counsel and PIC.
2. Perform documented organizational HIPAA risk analysis and risk management plan; designate privacy/security responsibility.
3. Obtain and confirm necessary BAAs (cloud, identity, communications, monitoring, support, any vendor handling ePHI).
4. Validate physical, technical and administrative safeguards; scoped IAM, encryption, sessions, backups, audit, breach procedures and staff training.
5. Document minimum-necessary data, lawful purpose, retention, access/deletion workflow, incident response.
6. Verify secure production hosting, no PHI in public application or AI tooling, analytics, logs, email, CI fixtures.
7. Penetration/authorization review of patient and staff flows and restore/incident drills.
8. Approve patient-facing disclaimers and escalation procedures with PIC and legal counsel.

## Specific vendor red flags
- Do not assume a generic website contact form, generic email address, CDN, analytics SDK, AI chatbot, CRM, error logger, or payment system can receive PHI.
- Hosted payments and OTC receipts must not be enriched with sensitive medication history or health conditions.
- Stripe classifies online pharmacy activity as restricted; explicit merchant approval is needed and alternative PSP may be required.
- Google Cloud BAA and eligible services do not automatically make an app HIPAA compliant.
- Public anonymous pages vs authenticated patient pages may differ legally; perform data flow review rather than blanket assumptions.

## Response standards
Use OWASP ASVS, applicable HIPAA requirements, SC Board of Pharmacy rules, FDA safe online pharmacy guidance, PCI DSS for card-payment environment (scope determined with acquiring bank/processor), accessibility and consumer advertising law.

## Release gates
Gate S0 public-site data classification and license/copy review; Gate S1 approved PSP and OTC compliance; Gate S2 approved PHI risk analysis/BAAs/staff SOPs; Gate S3 independent pen test/authorization validation, incident and recovery test, PIC sign-off.
