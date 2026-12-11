# MMS Supabase implementation handoff

This document is for the agent with direct access to the connected Supabase project. It describes the database work needed by the existing MMS repository and separates Phase 1 from later phases.

## Scope and current state

- **Phase 1 only:** inquiry persistence, spam controls, notification state, and the database-backed atomic limiter. Do not build the catalog backend or admin UI as part of this handoff.
- Do not run any SQL until it has been reviewed and the owner has explicitly approved applying it to the connected project.
- The eight architecture decisions are approved in [SUPABASE-BACKEND-SPEC.md](./SUPABASE-BACKEND-SPEC.md). The notification inbox remains **PENDING — USER MUST PROVIDE BUSINESS INBOX**. This does not block saving inquiries.
- Use Supabase Free only for development/testing; production is to use a paid plan. Mumbai is preferred, Singapore is the fallback. Do not create or purchase a project on the user's behalf.
- There are currently no Supabase SDK dependencies, migrations, Supabase source modules, Supabase environment values, or auth implementation in this repository. Existing uncommitted changes are present; preserve them.

## Required for Phase 1

### Table: `public.inquiries`

This table is the durable record of a public contact or quotation form submission. All listed columns are required for the Phase 1 contract; `NULL` indicates optional/unset.

| Column | PostgreSQL type | Nullable | Default | Constraints / purpose |
|---|---|---:|---|---|
| `id` | `uuid` | No | `gen_random_uuid()` | Primary key. Server response identifier. |
| `submission_key` | `uuid` | No | None | Unique idempotency key generated once by the browser and reused for network retries. Unique constraint prevents duplicate rows. |
| `kind` | `public.inquiry_kind` enum | No | None | Exactly `contact` or `quote`. |
| `name` | `text` | No | None | `char_length(btrim(name)) BETWEEN 2 AND 120`. |
| `organization` | `text` | Yes | `NULL` | If set, max 160 characters. Empty form string maps to `NULL`. |
| `email` | `text` | No | None | Max 254 characters; Zod/server validation must confirm email syntax and trim it. |
| `phone` | `text` | Yes | `NULL` | Max 40 characters. Empty form string maps to `NULL`. |
| `topic` | `text` | Yes | `NULL` | Contact form topic, max 80 characters; absent on quote form. |
| `product_slug` | `text` | Yes | `NULL` | Optional catalog slug, max 120 characters. Do not require a product FK: quotes may refer to equipment not yet in the catalog. |
| `product_name` | `text` | Yes | `NULL` | Form's free-text product/equipment field, max 160 characters. |
| `quantity` | `integer` | Yes | `NULL` | If set, must be greater than zero. Quote form's numeric string is parsed and converted by the server. |
| `requirements` | `text` | Yes | `NULL` | Quote compatibility/configuration details, max 2,000 characters. |
| `message` | `text` | No | None | `char_length(btrim(message)) BETWEEN 8 AND 4,000`. |
| `status` | `public.inquiry_status` enum | No | `'new'` | Initial inbox state. Allowed values: `new`, `in_progress`, `replied`, `closed`, `spam`. |
| `notification_status` | `text` | No | `'pending'` | Check constraint permits `pending`, `processing`, `sent`, `failed`, `configuration_pending`. Set `configuration_pending` at insertion if Resend key, sender, or recipient is not configured. |
| `notification_attempts` | `integer` | No | `0` | Check `>= 0`; increment when a worker claims a send attempt. |
| `notification_claimed_at` | `timestamptz` | Yes | `NULL` | Lease timestamp for an atomic email worker claim; stale `processing` claims may be recovered after a documented lease interval. |
| `notification_next_attempt_at` | `timestamptz` | Yes | `NULL` | Retry scheduler due time. |
| `notification_sent_at` | `timestamptz` | Yes | `NULL` | Set only after Resend confirms acceptance. |
| `notification_provider_id` | `text` | Yes | `NULL` | Resend message ID, if returned; never contains the API key. |
| `notification_error_code` | `text` | Yes | `NULL` | Sanitized provider/internal code only, max 80 chars. Do not store raw responses, email body, secrets, or PII here. |
| `source_path` | `text` | Yes | `NULL` | Sanitized local path such as `/contact` or `/request-quote`, max 200 chars. Never trust an arbitrary absolute URL. |
| `created_at` | `timestamptz` | No | `now()` | Insert timestamp; clients must not set this. |

**Phase 1 constraints:** primary key on `id`; unique constraint on `submission_key`; enum types as above; length/positive-quantity checks above. There are no foreign keys on inquiry product references, because public requests can concern items outside the catalog. Do not add public price columns.

**Indexes:**

- `inquiries_submission_key_key` unique index on `(submission_key)` (created by the unique constraint).
- `inquiries_status_created_idx` on `(status, created_at DESC)` for the later inbox; this may be installed now with the table.
- `inquiries_notification_retry_idx` on `(notification_next_attempt_at, created_at)` with a partial predicate for notification states `pending`, `failed`, and `configuration_pending`.
- `inquiries_notification_claim_idx` on `(notification_claimed_at)` with a partial predicate `notification_status = 'processing'`, for lease recovery.

Use an explicit status constraint or enum, not unchecked arbitrary client strings. Do not include raw IP addresses or user-agent strings in this table. Do not include internal notes/handled timestamps in Phase 1; they belong to the later staff inbox migration.

### Table: `public.inquiry_rate_limits`

One short-lived row per salted IP identifier. The row-lock algorithm makes the hour/day decision atomic for simultaneous requests.

| Column | PostgreSQL type | Nullable | Default | Constraints / purpose |
|---|---|---:|---|---|
| `ip_hash` | `text` | No | None | HMAC-SHA-256 of normalized trusted proxy IP using `IP_HASH_SALT`; check lowercase 64-character hex. Never store the IP itself. |
| `hour_window_start` | `timestamptz` | No | None | UTC fixed-hour boundary. |
| `hour_count` | `integer` | No | `0` | Check `BETWEEN 0 AND 5`. |
| `day_window_start` | `timestamptz` | No | None | UTC fixed-day boundary. |
| `day_count` | `integer` | No | `0` | Check `BETWEEN 0 AND 20`. |
| `updated_at` | `timestamptz` | No | `now()` | Used for 48-hour expiry. |

Primary key: `(ip_hash)`. Index: `(updated_at)` for expiry cleanup. No foreign keys.

### Required PostgreSQL functions

1. **`public.consume_inquiry_rate_limit(p_ip_hash text, p_now timestamptz DEFAULT now()) RETURNS boolean`**
   - `SECURITY DEFINER`, with a fixed safe `search_path` (`pg_catalog, public`), and owned by a trusted migration owner.
   - Validate `p_ip_hash` against `^[a-f0-9]{64}$`; invalid input returns false.
   - Insert a zero-count row with hour/day window boundaries using `ON CONFLICT DO NOTHING`, then `SELECT ... FOR UPDATE` that row.
   - Reset the hourly count when the stored hour boundary differs from `date_trunc('hour', p_now)`; reset the daily count when the stored day boundary differs from `date_trunc('day', p_now)`.
   - Under the same row lock, reject without incrementing if `hour_count >= 5` or `day_count >= 20`; otherwise increment both counts and update `updated_at`, then return true.
   - Delete rows with `updated_at < p_now - interval '48 hours'` (or use an explicitly scheduled cleanup with the same retention). This is bounded pseudonymous abuse-control data, not an inquiry field.
   - Revoke execute from `PUBLIC`, `anon`, and `authenticated`; grant execute only to `service_role`. Do not expose this RPC to visitors.
   - The hour/day update and acceptance decision must happen in one transaction and under the row lock. Do not replace this with `SELECT count(*)` followed by an insert.

2. No other database function or trigger is required for Phase 1. Inquiry timestamps use defaults. There is no profile role lookup until Phase 3.

### Exact Phase 1 RLS and SQL privileges

Enable RLS on both Phase 1 tables.

| Role | `inquiries` | `inquiry_rate_limits` |
|---|---|---|
| `anon` / anonymous browser | No table privileges and no RLS policies. Cannot select, insert, update, delete, or invoke rate-limit RPC. |
| `authenticated` (before admin phase) | No table privileges and no RLS policies. Cannot select or mutate inquiries. |
| `staff` / `admin` | No Phase 1 direct table access yet; staff inbox permissions are introduced in Phase 3 with role-backed policies. No user-controlled role metadata. |
| `service_role` | Server-only insert, duplicate-key lookup, notification state updates/claims, and execution of the atomic rate-limit RPC. This key bypasses RLS and must never enter a browser bundle. |

There should be **no** anonymous insert policy on inquiries and no public inquiry read policy. Use the Supabase secret key only from the server submission module. The server authorizes each operation by selecting the intended operation itself; it must never accept a table, column, or role from the client.

The sole write path for public submissions is the Next.js route handler. It validates, applies abuse controls, and inserts with the server key. The secret key does not turn RLS off globally; it is a privileged server credential whose code path must be narrowly scoped.

## Required for Phase 1 application integration

### Environment variables

No actual values belong in this handoff, Git, or chat.

| Variable | Scope | Description / status |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public | Publishable key; safe to expose only with correct RLS/grants. Phase 1 browser does not need to write to Supabase directly. |
| `SUPABASE_SECRET_KEY` | Server only | New Supabase secret key, or legacy service-role key if that is what the project provides. Bypasses RLS; never expose. |
| `IP_HASH_SALT` | Server only | Long random secret used as the HMAC key for IP pseudonymization. Rotate/reset limiter data deliberately if changed. |
| `TURNSTILE_SECRET_KEY` | Server only | Cloudflare Siteverify secret. Never expose. Separate environment keys. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public | Turnstile widget site key, configured separately for development and production. |
| `TURNSTILE_REQUIRED` | Server only | Must be true for live/public production form submissions. Development may use official Turnstile test keys. |
| `RESEND_API_KEY` | Server only | Resend credential. |
| `RESEND_FROM_EMAIL` | Server only | Sender address already verified in Resend. Do not invent a sender/domain. |
| `INQUIRY_NOTIFICATION_EMAIL` | Server only | **PENDING — USER MUST PROVIDE BUSINESS INBOX.** One recipient; no CC. Until configured, persist the inquiry with `configuration_pending`. |
| `INQUIRY_CRON_SECRET` | Server only | If a retry endpoint is scheduled, authorize it with a constant-time secret comparison. Do not configure a production schedule without approval. |
| `NEXT_PUBLIC_SITE_URL` | Public | Existing canonical site setting; approved production value is `https://maryam-medical-services.vercel.app`. Preview deployments stay noindex. |

`.env.example` currently has only site/indexing/WhatsApp placeholders. `.gitignore` ignores `.env*` and re-allows `.env.example`; keep that protection.

### Required server-side operations

`POST /api/inquiries` should perform these operations in order:

1. Enforce JSON content type and a small request-body cap (20 KB maximum); reject malformed JSON and disallowed Origin/Host. In production allow only the configured production origin. Local development may allow `http://localhost:3000`.
2. Parse the shared Zod schema on the server. Map optional empty strings to SQL `NULL`; trim and cap each value according to table constraints. Return stable field errors without database/provider internals.
3. Require a valid UUID `submissionKey`. Look up an existing row by that key before attempting a second side effect; return the prior success result if already saved. The same request key must not send a second notification.
4. If `website` honeypot is nonempty or `startedAt` is under approximately 3 seconds old, return an ordinary success-shaped response but do not save or email.
5. Verify Turnstile via server-to-server `POST https://challenges.cloudflare.com/turnstile/v0/siteverify`. Check `success`, expected hostname, and action where configured. Tokens are single-use and expire after 300 seconds. Treat invalid, reused, expired, timeout, malformed response, missing live secret, and provider outage as verification failure; do not save. Do not reveal provider error codes to the visitor. See [Cloudflare server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).
6. Determine the source IP only from the trusted deployment proxy headers (Vercel configuration must be verified before production). Normalize it, HMAC-SHA-256 with `IP_HASH_SALT`, and never log/store the raw address. Missing salt or trusted IP fails closed. Call `consume_inquiry_rate_limit`; return 429 if false.
7. Insert an inquiry using `SUPABASE_SECRET_KEY`. Map contact and quote fields precisely: form `product` to `product_name` (and to a catalog slug only if server-verified), quote `quantity` string to positive integer, contact `topic` only for contact, blank optional values to `NULL`, plus server-derived `source_path` and generated `submission_key`. Do not trust client timestamps for `created_at`.
8. Persist before making any Resend request. On missing email config, retain the row and mark `configuration_pending`. On provider error, retain the row and mark `failed` with a sanitized code and retry time. Return a generic successful save response so email failure cannot make users resubmit and create another request.
9. Send one notification with a deterministic Resend idempotency key based on `inquiry.id`. Keep retry payload identical and retry only within Resend's documented 24-hour idempotency retention. Claim with a conditional database update/lease before sending so concurrent workers cannot both own a notification. Stop automatic retries after a bounded attempt count; retain failure state for operational follow-up.
10. Log event IDs, statuses, and sanitized error codes only; no name, email, phone, message, IP, request body, credentials, or provider body.

Resend's idempotency behavior is documented for a 24-hour window; retries must use the same key and same request payload: [Resend idempotency keys](https://resend.com/changelog/idempotency-keys). Until the admin inbox exists, notification content should identify the inquiry ID and submitted details, without linking to a non-existent `/admin` route. HTML-escape user content; set Reply-To to the validated visitor email.

### Turnstile requirements

- Render a widget with `NEXT_PUBLIC_TURNSTILE_SITE_KEY`; submit its token with the inquiry request.
- Server uses only `TURNSTILE_SECRET_KEY` and Cloudflare Siteverify. Client widget success is not authorization.
- Handle expiration/error callbacks by requiring a fresh token. A valid token is single-use; do not blindly replay a request after a response timeout with the old token. A retry uses a fresh Turnstile token and the original submission key.
- Production fails closed on Siteverify outage or missing configuration; do not silently skip verification. Configure separate dev and production widgets/keys. Cloudflare states tokens expire after 300 seconds and must be validated server-side: [Turnstile getting started](https://developers.cloudflare.com/turnstile/get-started/).

### Atomic limiter verification

The connected database operator should call the RPC concurrently for one known test hash and fixed time. With a clean counter, at most five calls in the same hour and twenty in the same day may return true; remaining calls must return false, with persisted counts never above the limit. Repeat at a new hour/day boundary to verify reset, verify two different hashes are independent, and verify expired rows are removed. Perform this only in an explicitly selected development/test project with synthetic hashes; never contaminate production data for tests.

## Required TypeScript database types

Generate canonical types from the connected schema with the Supabase CLI after applying the reviewed development migration; commit generated types only through the repository owner’s normal review. Phase 1's `Database['public']` types must contain:

- `Tables.inquiries.Row`, `.Insert`, and `.Update` for every Phase 1 inquiry column above. `Insert` may omit defaulted `id`, `status`, `notification_status`, `notification_attempts`, and `created_at`; it must require `submission_key`, `kind`, `name`, `email`, and `message`.
- `Tables.inquiry_rate_limits.Row`, `.Insert`, and `.Update` for the limiter row. Only server/DB function code should use the type; do not import a secret client into client components.
- `Functions.consume_inquiry_rate_limit.Args = { p_ip_hash: string; p_now?: string }` and `Returns = boolean`.
- `Enums.inquiry_kind = 'contact' | 'quote'` and `Enums.inquiry_status = 'new' | 'in_progress' | 'replied' | 'closed' | 'spam'` if represented as Postgres enums.
- Notification status remains a constrained string union: `'pending' | 'processing' | 'sent' | 'failed' | 'configuration_pending'`.

Do not hand-write a types file that claims to be generated before the connected schema is inspected. The database owner should report the actual migration/schema result so local TypeScript types can match it exactly.

## Required for Phase 2: dynamic catalog

Not part of the current database change request. If a later phase is authorized, the current spec's exact catalog model is:

- `public.categories`: `id uuid PK DEFAULT gen_random_uuid()`, unique required `slug text`, required `name`, `short_name`, `description text NOT NULL DEFAULT ''`, `intro text NOT NULL DEFAULT ''`, `glyph text NOT NULL DEFAULT 'medical'`, nullable `image_path text`, `sort_order integer NOT NULL DEFAULT 0`, `is_active boolean NOT NULL DEFAULT true`, `created_at/updated_at timestamptz NOT NULL DEFAULT now()`.
- `public.products`: `id uuid PK DEFAULT gen_random_uuid()`, unique required `slug text`, required `name text`, `category_id uuid NOT NULL REFERENCES categories(id) ON DELETE RESTRICT`, `type product_type NOT NULL DEFAULT 'equipment'`, `description text NOT NULL DEFAULT ''`, `specs jsonb NOT NULL DEFAULT '{}'::jsonb`, `featured boolean NOT NULL DEFAULT false`, nullable `image_path text`, nullable `image_alt text`, `sort_order integer NOT NULL DEFAULT 0`, `is_active boolean NOT NULL DEFAULT true`, `created_at/updated_at timestamptz NOT NULL DEFAULT now()`.
- Enum `public.product_type`: `equipment`, `disposable`, `part`, `accessory`.
- Indexes: partial `products(category_id) WHERE is_active`; partial `products(featured) WHERE is_active`; unique slug constraints.
- RLS: anonymous/public `SELECT` only where `is_active`; no anonymous writes; catalog mutations admin-only in Phase 3. English values only and no price field/display.
- Keep the current static catalog as fallback. Existing static data has 12 categories and 66 products; do not invent business specifications or prices while seeding.

## Required for Phase 3: admin, roles, and storage

Not part of the Phase 1 database implementation. The role table is only needed when admin auth/dashboard work is authorized:

### `public.profiles` (Phase 3)

| Column | Type | Nullable | Default / constraints |
|---|---|---:|---|
| `id` | `uuid` | No | PK; FK `auth.users(id) ON DELETE CASCADE` |
| `email` | `text` | Yes | No default; informational snapshot, not identity authority |
| `role` | `text` | No | `'staff'`; check in `('admin','staff')`; only secure admin operation may change it |
| `created_at` | `timestamptz` | No | `now()` |

Role authorization must come from this server-managed table, never `user_metadata`, form input, or a client-controlled JWT claim. A `current_staff_role()` helper may be `SECURITY DEFINER` with a fixed `search_path` and narrowly granted execute so RLS checks do not recursively query `profiles` under its own policy. No direct client `INSERT/UPDATE/DELETE` to profiles. A `set_staff_role(user_id, role)` function must verify the caller's database role is admin, reject self-role changes, validate target role, and be unavailable to anon. Bootstrap the first admin with a reviewed one-time database-owner procedure; do not make public signup or self-promotion possible.

### Phase 3 permission policies

- `profiles`: authenticated user may `SELECT` their own row (`id = auth.uid()`); admin may `SELECT` staff rows. No direct profile writes; role changes only through the admin-checked function.
- `inquiries`: authenticated `admin` and `staff` may `SELECT`; both may `UPDATE` only allowed inbox columns such as `status`, `internal_notes`, and `handled_at` (column grants plus RLS); only `admin` may `DELETE`. Neither role can create public submissions from the dashboard without a separately defined use case. Revoke default table privileges that exceed this matrix.
- `categories` and `products`: anon/authenticated public read policy limited to active rows; only authenticated admin may insert/update/delete. Staff has no catalog write privileges.
- For every protected operation, server route/action verifies authenticated identity and role; RLS remains an independent boundary. Never trust the interface or Proxy alone.

### Storage

- No Storage bucket is required for Phase 1.
- Phase 3 may create public-read bucket `product-images` for intentionally public product imagery. Admin-only upload/update/delete policy; staff cannot upload. Validate MIME and size server-side, generate safe object paths, and keep private staff assets out of this bucket.

## Existing application conflicts and implementation notes

- Existing forms are in `src/components/inquiries/inquiry-form.tsx`. They currently define client-only `contactSchema` and `quoteSchema` inside the client component. Contact has `topic` and optional product; quote requires organization, phone, product, positive integer quantity, and compatibility requirements. Both require name, email, and message. Only browser validation currently occurs; there is no persistence, API route, Turnstile, rate limiter, or email send.
- Form value `quantity` is currently a string, and form field `product` is free text. Server normalization must parse quantity and map product to `product_name`; it must not assume a matching product exists.
- Product/category definitions and lookups are static in `src/features/catalog/catalog-data.ts`; keep these untouched in Phase 1. Existing frontend uses preview copy in forms, contact, quote, FAQ, product page, home CTA, and about page. Update only submission-related copy when real submission is wired, and never imply the catalog values are verified stock/prices.
- Installed versions: Next.js `16.5.0`, React `19.3.1`, Zod `4.6.7`, TypeScript `6.0.3`. Next 16 uses `proxy.ts` instead of `middleware.ts`; Next request APIs such as `cookies()` are async. Phase 1 has no authentication session requirement, so it needs no `proxy.ts` and should not add one prematurely.
- Current Next config sets security headers (nosniff, frame, referrer, permissions, HSTS), but has no CSP. No Supabase image host is configured; irrelevant until catalog phase. Turnstile browser script would need a CSP allowance if CSP is introduced later.
- Current `.env.example` has site URL, indexing, and WhatsApp variables only. `.gitignore` already ignores `.env*` except `.env.example`.
- Current scripts are `lint`, `typecheck`, `test:theme`, `test:site`, and `build`; `npm test` runs the two Node test suites. CI uses Node 22 and runs `npm ci`, lint, typecheck, tests, build. New pure tests can follow the current `tsc` + `node --test` pattern, avoiding Next runtime imports.
- There is no existing Supabase/auth code or Supabase package in the current `package.json`. Phase 1 will require the approved `@supabase/supabase-js` and `server-only` packages (SSR Auth package is not required until Phase 3). No `supabase/` migration directory exists currently.
- The spec has a whole-platform schema including `profiles`, catalog tables, and Storage; only `inquiries` and `inquiry_rate_limits` are required now. Do not apply Phase 2/3 SQL just because it appears in the broader spec. The spec's role policies should use the approved admin/staff distinction if/when Phase 3 is authorized.

## Future improvements (not Phase 1 blockers)

- Scheduled retention job instead of opportunistic limiter cleanup, after the deployment schedule and database extension availability are explicitly chosen.
- Privacy-reviewed inquiry retention/archive/delete process and a documented backup/restore drill.
- Outbound email delivery monitoring/alerts and an operator-facing retry workflow in the future admin inbox.
- Per-staff inquiry assignment and row-level restrictions, if MMS later needs assigned-only access; the current baseline allows staff inquiry view/update subject to configured permissions.
- Localization, public pricing, additional catalog entities, and analytics only after separate owner approval.

## Handoff checks for the connected database operator

Before applying a development migration, inspect the connected project for existing tables, enums, policies, extensions, and conflicting names. Confirm the target is the development project, review the SQL and permissions, and request explicit approval before applying. After an approved migration, report the actual schema, test anonymous denial, exercise the limiter concurrently with synthetic hashes, and return generated TypeScript types or exact schema introspection to the repository owner. Do not report production readiness based on a successful migration alone.
