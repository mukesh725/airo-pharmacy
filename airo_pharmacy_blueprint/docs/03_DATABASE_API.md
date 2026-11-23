# AIRO Pharmacy — Database Schema & API Specification
Design draft. Use separate databases/projects for public commerce and future patient PHI. All identifiers use UUID/ULID; timestamps UTC; immutable audit event identifiers.

## Public database entities (NON-PHI)
- `content_pages(id, slug UNIQUE, title, body_json, status[DRAFT|IN_REVIEW|PUBLISHED], approved_by, published_at, version, created_at, updated_at)`.
- `service_pages(id, slug UNIQUE, display_name, approved_copy, eligibility_note, published, content_version)`.
- `otc_products(id, sku UNIQUE, name, description, category, regulatory_class[OTC|NON_DRUG], active, online_sale_allowed, age_gate_required, fulfillment_modes, tax_code, image_key, approved_at, created_at)`.
- `inventory(id, product_id FK, available_qty, reserved_qty, location_code, updated_at)` (avoid advertising real-time accuracy without integration).
- `product_prices(id, product_id FK, currency, unit_amount_cents, valid_from, valid_to, approved_by)`.
- `carts(id, opaque_session_id, expires_at, created_at)`.
- `cart_items(id, cart_id FK, product_id FK, quantity)`.
- `orders(id, order_no UNIQUE, customer_email, status, subtotal_cents, tax_cents, shipping_cents, total_cents, fulfillment_method, created_at, updated_at, idempotency_key UNIQUE)`.
- `order_items(id, order_id FK, product_id FK, sku_snapshot, name_snapshot, qty, unit_amount_cents, tax_cents)`.
- `payments(id, order_id FK, processor, processor_checkout_id UNIQUE, processor_payment_ref UNIQUE, status, amount_cents, received_at)`.
- `webhook_events(id, provider_event_id UNIQUE, event_type, processing_status, received_at, processed_at)`.
- `public_admin_users(id, identity_subject UNIQUE, role, status)`.
- `content_approvals(id, object_type, object_id, reviewer_id, decision, reason, created_at)`.
Do not collect health conditions, prescription names, insurance identifiers or free-form symptom notes in this boundary.

## Separate PHI database (DEFERRED: not for initial public store)
- `patient_accounts(id, external_identity_subject UNIQUE, status, verified_at, created_at)`.
- `patient_profiles(id, patient_id FK, legal_name_enc, dob_enc, preferred_contact_enc, encrypted_address, created_at)`.
- `service_requests(id, patient_id FK, request_type[TRANSFER|REFILL_ASSIST|DELIVERY_INQUIRY|PA_ASSIST], state, assigned_staff_id NULL, created_at, updated_at, version)`.
- `request_payloads(id, request_id FK UNIQUE, encrypted_payload, encryption_key_version, schema_version)` (minimize fields; per type explicit schema).
- `request_status_history(id, request_id FK, prior_state, next_state, actor_id, reason_code, created_at)`.
- `staff_users(id, subject UNIQUE, access_role, active, mfa_required, last_reviewed_at)`.
- `request_assignments(id, request_id FK, staff_id FK, assigned_at, unassigned_at)`.
- `audit_events(id, actor_id, actor_role, action, resource_type, resource_id, outcome, timestamp, correlation_id, metadata_redacted)` append-only, access controlled, retention policy.
- `consent_records(id, patient_id, notice_version, consent_type, granted_at, withdrawn_at)` where applicable; do not treat checkbox consent as a substitute for all legal processing requirements.
- `vendor_delivery_events(id, request_id, provider, event_ref, status, timestamp)` no raw payload in audit logs.
Retention: TBD with records counsel/PIC. Row-level security can provide defense-in-depth but is never a replacement for service authorization.

## Order state machine
PENDING_PAYMENT -> PAID -> FULFILLMENT_PENDING -> FULFILLED; alternate EXPIRED, CANCELLED, REFUND_PENDING, REFUNDED, FAILED. Idempotent transaction; reconcile checkout session and amount against authoritative server order; avoid fulfillment on browser return alone.

## PHI request state machine (gated)
SUBMITTED -> VERIFY_IDENTITY -> STAFF_REVIEW -> AWAITING_EXTERNAL -> RESOLVED | DECLINED | CANCELLED. Invalid transitions denied; audit every state change; pharmacist operational systems remain source of dispensing truth.

## Example API inventory
Public:
GET /api/catalog?category=... (published OTC only)
GET /api/catalog/:slug (published)
POST /api/cart/items (anonymous throttled; zod validated)
POST /api/checkout/session (server derives prices, tax, eligibility)
POST /api/webhooks/processor (raw-body signature check, replay protection)
GET /api/orders/:opaqueToken (short-lived, minimal order info)
POST /api/admin/content/:id/approve (RBAC, audit)

Deferred PHI (separate host/app):
POST /api/secure/requests (authenticated, resource ownership, schema, no-cache)
GET /api/secure/requests/:id (owner or assigned staff only)
PATCH /api/secure/staff/requests/:id/status (staff policy and state machine)
GET /api/secure/staff/queue (assigned scope, paginated)
GET /api/secure/staff/audit (restricted compliance role, redacted)

## Security acceptance tests
- No public API reveals PHI or unapproved products.
- User A cannot fetch/modify user B request by replacing ID (IDOR).
- Content admin cannot access PHI; staff cannot approve own privileged policy changes.
- Payment webhook fake signature rejected; repeated event fulfills once.
- Cart manipulation never changes authoritative price or purchasable class.
- System neither suggests nor validates medical treatment; ambiguous requests escalated to pharmacist.
- PHI endpoints: HTTP Cache-Control no-store, no tracking scripts, structured redaction of error logs.
