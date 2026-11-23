# AIRO Pharmacy — AI-Assisted Development Blueprint

**Status:** draft. This is a product/engineering planning aid, not a compliance certification or evidence that AIRO Pharmacy's advertised services, licenses, processor eligibility or prices are confirmed.

## Read/order of approval
1. `docs/01_PRD.md` — approve scope, factual copy and roles.
2. `docs/02_ARCHITECTURE_TECH_STACK.md` — approve PHI boundary and tech choices.
3. `docs/03_DATABASE_API.md` — review data model and endpoints.
4. `docs/04_SECURITY_THREAT_MODEL.md` — perform risk assessment and vendor review.
5. `docs/05_DELIVERY_ROADMAP.md` — establish gates and release quality.
6. `docs/06_ANTIGRAVITY_RULES.md` — configure agent permissions.
7. `prompts/ANTIGRAVITY_PROMPTS.md` — paste prompts sequentially.

## Key design decision
The initial site is a NON-PHI public informational site and optionally approved OTC shop. Patient-service workflows belong in a separately approved restricted system. Do not create an Rx-shopping cart.

## Authority / verification links (checked 2026-11-18)
- HHS cloud / BAA: https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html
- HHS tracking guidance: https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html
- HHS risk analysis: https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html
- Google Cloud HIPAA program: https://docs.cloud.google.com/docs/security/compliance/hipaa
- SC Pharmacy Act: https://www.scstatehouse.gov/code/t40c043
- SC pharmacy lookup: https://verify.llronline.com/LicLookup/Pharmacy/Pharmacy.aspx
- FDA safe online pharmacy: https://www.fda.gov/consumers/consumer-updates/how-buy-medicines-safely-online-pharmacy
- Stripe restricted activities: https://stripe.com/legal/restricted-businesses
- PCI hosted page guidance: https://www.pcisecuritystandards.org/faqs/1588/
- Antigravity permissions: https://antigravity.google/docs/permissions
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/

No real patient data should be used with AI tools without a formally approved, contracted and validated workflow.
