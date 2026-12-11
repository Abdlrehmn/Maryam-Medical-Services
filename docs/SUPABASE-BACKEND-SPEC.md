# MMS: Supabase backend implementation spec (for Codex)

Project: Maryam Medical Services public website (`mms-platform`), Next.js App Router + TypeScript + Zod.
Goal: connect the existing inquiry forms to a secure Supabase-backed submission pipeline, then add dynamic catalog and admin capabilities in later phases.

> **Decision status:** The eight initial owner decisions are approved and recorded in Section 12. Implementation phases remain incomplete until their acceptance criteria are verified.

> **Read first**
> - `AGENTS.md`: this repo uses a newer Next.js with breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next-specific code (routing, caching, `cookies()`, route handlers, `proxy`/`middleware`).
> - `README.md` and `docs/`.
> - Do not assume APIs from memory (Next 16, React 19, Zod 4, Supabase client libs). Check the installed versions in `package.json` / `node_modules`.

---

## 0. Current state (what exists today)

- Forms: `src/components/inquiries/inquiry-form.tsx` (client component, variants `contact` and `quote`). At the start of Phase 1, it validates with Zod and only shows a local preview; nothing is sent or stored. Phase 1 replaces this behavior.
- Catalog: static data in `src/features/catalog/catalog-data.ts` (12 categories, 66 products, FAQs, services). Used by pages, header menu, sitemap, `ProductCatalogBrowser` (client component importing `products`).
- Images: optional photos via `public/products/<slug>.webp`, linked by `npm run images` into `src/features/media/product-images.ts` (see `docs/PRODUCT-IMAGES.md`).
- Config: `src/config/site.ts` (site URL, WhatsApp URL helpers, `allowIndexing` flag). Env documented in `.env.example`.
- Tests: `tests/*.test.ts` run via `npm run test:theme` / `test:site` (`tsc` with Node16 resolution, then `node --test`). Test files must not import anything that needs the Next.js runtime.
- CI: `.github/workflows/ci.yml` (lint, typecheck, test, build).
- Style: path alias `@/*` -> `src/*`, strict TypeScript, concise component files, existing CSS class names (`inquiry-field`, `inquiry-field__error`, `button-primary`, etc.).

Planned stack: **Supabase** (Postgres, Auth, Storage) + **Next.js server code** + **Resend** email notification.

---

## 1. Phases and priority

| Phase | Deliverable | Priority |
|---|---|---|
| 1 | Inquiry forms save to Supabase + email notification to MMS | Must |
| 2 | Catalog (categories, products, images) served from Supabase, static data kept as fallback | Should |
| 3 | `/admin` area: login, inquiries inbox, product/category CRUD, image upload | Should |
| 4 | Hardening, tests, monitoring, backups, docs | Must |

Do the phases in order. Each phase must be shippable on its own (build green, site works).

---

## 2. Things the human (site owner) must do first

Codex cannot do these. Ask the owner to confirm each before relying on it.

1. Create a Supabase project. Pick the region nearest to users (e.g. Mumbai `ap-south-1` or Singapore). Save the **database password**.
2. Collect from Project Settings -> API:
   - Project URL
   - Publishable key (`sb_publishable_...`) (older projects: `anon` key)
   - Secret key (`sb_secret_...`) (older projects: `service_role` key). **Server-only. Never expose.**
3. In Authentication settings: **disable public sign-ups** (admins are created manually). Set Site URL to the production domain and add `http://localhost:3000` as an allowed redirect for dev.
4. Create the first admin user (Auth -> Users -> Add user, email + password). Do not send its password to Codex. Configure the admin profile through the reviewed, authorized setup procedure.
5. Configure a dedicated MMS business inbox in `INQUIRY_NOTIFICATION_EMAIL` when decided. **Pending: user must provide the business inbox.** Configure Resend and verify the sending domain before live email delivery.
6. Add environment variables to `.env.local` for development and to the appropriate Vercel environments when separately approved. Never commit them (`.env*` is git-ignored except `.env.example`).
7. Use Supabase Free for development/testing only. Free projects may pause after low activity and do not receive automatic database backups. Production requires a paid plan and a reviewed backup/restore plan; recheck current terms and quotas before launch.
8. Configure separate Turnstile widgets/keys for development and production. Live submissions fail closed if Turnstile verification is unavailable or misconfigured; development may use Turnstile test keys.

---

## 3. Environment variables

Add placeholders (no real values) to `.env.example` and document them in `README.md`.

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | public | Publishable (anon) key; safe in browser only with RLS on |
| `SUPABASE_SECRET_KEY` | **server only** | Service role / secret key; bypasses RLS |
| `INQUIRY_NOTIFICATION_EMAIL` | server only | Dedicated MMS inquiry inbox (pending user configuration) |
| `RESEND_API_KEY` | server only | Resend API credential |
| `RESEND_FROM_EMAIL` | server only | Verified sender identity configured in Resend |
| `IP_HASH_SALT` | server only | Random string used to hash IPs |
| `TURNSTILE_SECRET_KEY` / `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | server / public | Required for live inquiry submissions; use environment-specific keys |
| `TURNSTILE_REQUIRED` | server only | Enable verification for live environments; false only for local/test configuration |
| `INQUIRY_CRON_SECRET` | server only | Authorizes the scheduled notification retry route |

Rules: never prefix a secret with `NEXT_PUBLIC_`. Any file that reads a secret must `import "server-only"`.

---

## 4. Dependencies and tooling

```bash
npm i @supabase/supabase-js @supabase/ssr server-only
npm i resend
npm i -D supabase
```

Use **migrations**, not manual dashboard edits:

```bash
npx supabase init
npx supabase link --project-ref <ref>
npx supabase migration new init_schema     # write SQL below into supabase/migrations/
npx supabase db push
npx supabase gen types typescript --linked > src/lib/supabase/database.types.ts
```

Add scripts to `package.json`: `db:push`, `db:types`. Commit the `supabase/` folder and generated types. Re-run type generation after every schema change.

---

## 5. Database schema (migration `init_schema`)

Put this (reviewed and adjusted) into `supabase/migrations/<timestamp>_init_schema.sql`.

```sql
create extension if not exists pgcrypto;

-- Enums
create type public.product_type as enum ('equipment','disposable','part','accessory');
create type public.inquiry_kind as enum ('contact','quote');
create type public.inquiry_status as enum ('new','in_progress','replied','closed','spam');

-- updated_at helper
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- Staff profiles (admin access list)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'staff' check (role in ('admin','staff')),
  created_at timestamptz not null default now()
);

create or replace function public.current_staff_role() returns text
language sql stable security definer set search_path = pg_catalog, public as $$
  select p.role from public.profiles p where p.id = auth.uid();
$$;
revoke all on function public.current_staff_role() from public, anon;
grant execute on function public.current_staff_role() to authenticated;

-- Only an admin can manage another user's role; self-role changes are forbidden.
create or replace function public.set_staff_role(p_user_id uuid, p_role text) returns void
language plpgsql security definer set search_path = pg_catalog, public as $$
begin
  if public.current_staff_role() <> 'admin' or auth.uid() = p_user_id then
    raise exception 'not authorized';
  end if;
  if p_role not in ('admin','staff') then
    raise exception 'invalid role';
  end if;
  update public.profiles set role = p_role where id = p_user_id;
  if not found then raise exception 'profile not found'; end if;
end $$;
revoke all on function public.set_staff_role(uuid, text) from public, anon;
grant execute on function public.set_staff_role(uuid, text) to authenticated;

-- Catalog
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  short_name text not null,
  description text not null default '',
  intro text not null default '',
  glyph text not null default 'medical',
  image_path text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  category_id uuid not null references public.categories(id) on delete restrict,
  type public.product_type not null default 'equipment',
  description text not null default '',
  specs jsonb not null default '{}'::jsonb,
  featured boolean not null default false,
  image_path text,                      -- path inside Storage bucket product-images
  image_alt text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index products_category_idx on public.products (category_id) where is_active;
create index products_featured_idx on public.products (featured) where is_active;

-- Inquiries (written only by server code with the secret key)
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  kind public.inquiry_kind not null,
  name text not null check (char_length(name) between 2 and 120),
  organization text check (char_length(organization) <= 160),
  email text not null check (char_length(email) <= 254),
  phone text check (char_length(phone) <= 40),
  topic text check (char_length(topic) <= 80),
  product_slug text check (char_length(product_slug) <= 120),
  product_name text check (char_length(product_name) <= 160),
  quantity integer check (quantity is null or quantity > 0),
  requirements text check (char_length(requirements) <= 2000),
  message text not null check (char_length(message) between 8 and 4000),
  status public.inquiry_status not null default 'new',
  notification_status text not null default 'pending' check (notification_status in ('pending','processing','sent','failed','configuration_pending')),
  notification_attempts integer not null default 0 check (notification_attempts >= 0),
  notification_next_attempt_at timestamptz,
  notification_sent_at timestamptz,
  notification_error_code text check (char_length(notification_error_code) <= 80),
  submission_key uuid not null unique,
  internal_notes text,
  user_agent text check (char_length(user_agent) <= 300),
  source_path text check (char_length(source_path) <= 200),
  created_at timestamptz not null default now(),
  handled_at timestamptz
);
create index inquiries_status_created_idx on public.inquiries (status, created_at desc);
create index inquiries_notification_retry_idx on public.inquiries (notification_next_attempt_at, created_at)
  where notification_status in ('pending','failed','configuration_pending');

-- Atomic, fixed-window rate-limit counters. Raw IPs are never stored.
create table public.inquiry_rate_limits (
  ip_hash text not null check (ip_hash ~ '^[a-f0-9]{64}$'),
  window_kind text not null check (window_kind in ('hour','day')),
  window_start timestamptz not null,
  request_count integer not null check (request_count > 0),
  primary key (ip_hash, window_kind, window_start)
);
alter table public.inquiry_rate_limits enable row level security;
revoke all on public.inquiry_rate_limits from public, anon, authenticated;

create or replace function public.consume_inquiry_rate_limit(p_ip_hash text, p_now timestamptz default now())
returns boolean language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  changed_rows integer;
  hour_start timestamptz := date_trunc('hour', p_now);
  day_start timestamptz := date_trunc('day', p_now);
begin
  if p_ip_hash !~ '^[a-f0-9]{64}$' then return false; end if;

  insert into public.inquiry_rate_limits (ip_hash, window_kind, window_start, request_count)
    values (p_ip_hash, 'hour', hour_start, 1)
  on conflict (ip_hash, window_kind, window_start) do update
    set request_count = public.inquiry_rate_limits.request_count + 1
    where public.inquiry_rate_limits.request_count < 5;
  get diagnostics changed_rows = row_count;
  if changed_rows = 0 then return false; end if;

  insert into public.inquiry_rate_limits (ip_hash, window_kind, window_start, request_count)
    values (p_ip_hash, 'day', day_start, 1)
  on conflict (ip_hash, window_kind, window_start) do update
    set request_count = public.inquiry_rate_limits.request_count + 1
    where public.inquiry_rate_limits.request_count < 20;
  get diagnostics changed_rows = row_count;
  if changed_rows = 0 then return false; end if;

  delete from public.inquiry_rate_limits where window_start < day_start - interval '1 day';
  return true;
end $$;
revoke all on function public.consume_inquiry_rate_limit(text, timestamptz) from public, anon, authenticated;
grant execute on function public.consume_inquiry_rate_limit(text, timestamptz) to service_role;

create trigger categories_updated before update on public.categories for each row execute function public.set_updated_at();
create trigger products_updated   before update on public.products   for each row execute function public.set_updated_at();

-- Row Level Security: ON for everything
alter table public.profiles   enable row level security;
alter table public.categories enable row level security;
alter table public.products   enable row level security;
alter table public.inquiries  enable row level security;

create policy "own profile" on public.profiles for select to authenticated using (id = auth.uid());

create policy "public read active categories" on public.categories for select using (is_active);
create policy "admin manage categories" on public.categories for all to authenticated
  using (public.current_staff_role() = 'admin') with check (public.current_staff_role() = 'admin');

create policy "public read active products" on public.products for select using (is_active);
create policy "admin manage products" on public.products for all to authenticated
  using (public.current_staff_role() = 'admin') with check (public.current_staff_role() = 'admin');

-- Inquiries: NO public/anon policy. Inserts happen server-side with the secret key (bypasses RLS).
create policy "staff read inquiries" on public.inquiries for select to authenticated
  using (public.current_staff_role() in ('admin','staff'));
create policy "staff update inquiries" on public.inquiries for update to authenticated
  using (public.current_staff_role() in ('admin','staff')) with check (public.current_staff_role() in ('admin','staff'));
create policy "admin delete inquiries" on public.inquiries for delete to authenticated
  using (public.current_staff_role() = 'admin');

-- Authenticated users can see their own profile; admins may read the staff list.
create policy "admin read profiles" on public.profiles for select to authenticated
  using (public.current_staff_role() = 'admin');
-- There are deliberately no client table writes to profiles. Role changes use set_staff_role().
revoke insert, update, delete on public.profiles from anon, authenticated;
revoke update on public.inquiries from anon, authenticated;
grant update (status, internal_notes, handled_at) on public.inquiries to authenticated;

-- Storage bucket for product photos (public read, staff write)
insert into storage.buckets (id, name, public) values ('product-images','product-images', true)
  on conflict (id) do nothing;
create policy "public read product images" on storage.objects for select using (bucket_id = 'product-images');
create policy "admin manage product images" on storage.objects for all to authenticated
  using (bucket_id = 'product-images' and public.current_staff_role() = 'admin')
  with check (bucket_id = 'product-images' and public.current_staff_role() = 'admin');
```

Acceptance for the migration:
- RLS enabled on **every** table in `public`. Verify with `select tablename, rowsecurity from pg_tables where schemaname='public';`.
- An anonymous client can `select` active products/categories but **cannot** read or write `inquiries`, `profiles`, or inactive rows.
- After the first admin signs in once, insert their `profiles` row (migration or documented SQL: `insert into profiles (id,email,role) select id,email,'admin' from auth.users where email='<owner email>';`).
- Seed script (section 8) is idempotent (upsert on `slug`).

---

## 6. Phase 1: inquiries pipeline

### 6.1 Shared validation
- Extract the Zod schemas from `inquiry-form.tsx` into `src/features/inquiries/schema.ts` (**no Next/React imports**, so it can be unit-tested with the existing `node --test` setup). Export `contactInquirySchema`, `quoteInquirySchema`, and types.
- Add fields: `website` (honeypot, must be empty) and `startedAt` (ms timestamp, reject if the form was submitted in under ~3 seconds).
- Use Zod 4 idioms (check installed version; e.g. `z.email()`). Trim strings, cap lengths to match the SQL `check` constraints, quantity as integer > 0.
- Both client and server import the same schemas. **Server validation is mandatory; client validation is only UX.**

### 6.2 Supabase clients (`src/lib/supabase/`)
- `server.ts`: `createServerClient` from `@supabase/ssr` bound to Next cookies (in this Next version `cookies()` may be async; check docs).
- `client.ts`: `createBrowserClient` (needed only in admin UI).
- `admin.ts`: `import "server-only"`; `createClient(url, SUPABASE_SECRET_KEY, { auth: { persistSession: false } })`. Use **only** in route handlers / server actions, never in client components.
- Type everything with the generated `Database` type.

### 6.3 API route: `src/app/api/inquiries/route.ts` (POST)
Steps, in this order:
1. Reject non-JSON or body larger than ~20 KB (413). Reject disallowed `Origin`/`Host` (only the site origin and localhost in dev).
2. Parse and validate with Zod. Return `400` with field errors in a stable shape `{ ok:false, errors:{ field: message } }`.
3. Honeypot filled or too fast: return a normal-looking `200` but **do not store or email** (do not tell bots they failed).
4. Verify Cloudflare Turnstile server-side for live submissions. Reject invalid/expired tokens and fail closed on provider outage or missing live configuration; local testing may use official Turnstile test keys.
5. Hash the trusted hosting IP (`sha256(ip + IP_HASH_SALT)`; never store raw IP) and call the atomic `consume_inquiry_rate_limit` RPC using the server-only key. Enforce 5/hour and 20/day. Return `429` with a friendly message. The rate-limit table retains only the hash and fixed-window counts for at most approximately 48 hours.
6. Insert into `public.inquiries` with the admin client (map: `kind`, trimmed fields, `source_path`, `user_agent` truncated, `ip_hash`).
7. Send notification email (6.4) only after the row is saved. A failed or unconfigured email must not fail the request or lose the inquiry; record notification state and a sanitized error code. Never log personal inquiry content.
8. Return `{ ok:true, id }`. Never return database error text to the client. Log server-side without personal data.

### 6.4 Email notification
- **Resend only.** Send an escaped text/HTML email to `INQUIRY_NOTIFICATION_EMAIL`; set the reply address to the validated visitor email. Until the admin route exists, include the inquiry ID rather than a dead `/admin` link.
- Use a stable Resend idempotency key derived from the inquiry ID. Track `pending`, `processing`, `sent`, `failed`, or `configuration_pending`, attempt count, retry time, sent time and a sanitized error code. Claim retries atomically and use bounded backoff so concurrent workers and retries cannot duplicate notifications.
- If recipient, sender or API key is missing, save the inquiry with `configuration_pending`; no email is attempted. Retry those records after the owner configures delivery.
- Always HTML-escape user content. Never put Resend credentials in client code. Database persistence succeeds independently of email delivery.

### 6.5 Form UI changes (`inquiry-form.tsx`)
- States: `idle | submitting | success | error`. Disable the button while submitting; show spinner/label "Sending...".
- `fetch('/api/inquiries', { method:'POST', headers:{'Content-Type':'application/json'}, body })`. Map server field errors onto existing `errors` state and keep focus handling.
- Success: clear the form, show a clear confirmation ("Thank you, we'll reply as soon as possible") with `role="status"`. Error: `role="alert"` with retry.
- Add hidden honeypot input (`name="website"`, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden`, visually hidden via CSS, **not** `display:none` only) and `startedAt`.
- Add a consent line with a link to a privacy page (create `/privacy` page: what is collected, why, retention, contact). Owner must supply a privacy contact and retention duration before launch; do not invent either.
- Remove the sentence "This frontend preview does not send or store your details."

### 6.6 Copy that must be updated once the form works
Search the repo for: `frontend preview`, `does not send`, `does not transmit`, `Preview validated`, `Review request`, `frontend-only`, `Quotation request preview`, `Frontend inquiry preview`. Update (at least) the contact page, request-quote page, FAQ answer in `catalog-data.ts` ("How do I request a quotation?"), `HomeContactCTA`, About page, and metadata descriptions. Change the button label from "Review request" to "Send request".

### 6.7 Tests (Phase 1)
- Unit tests for `schema.ts` (valid/invalid contact and quote, trimming, quantity edge cases, honeypot).
- Route handler logic split into testable pure functions where possible (validation, rate-limit decision, email body builder).
- Add a `npm run test:inquiries` script like the existing ones and include it in `npm test`.

**Phase 1 acceptance:** both forms create an inquiry and show success. When Resend and the recipient are configured, a notification is sent; otherwise the inquiry remains saved with `configuration_pending`. Invalid fields show errors; honeypot/too-fast submissions are silently dropped; invalid/expired Turnstile is rejected; simultaneous requests cannot exceed the atomic limits; database failures return generic retryable errors; email failures do not lose inquiries; repeated submission keys and notification retries do not create duplicate rows/emails; no secret appears in the browser bundle. Tests using provider mocks do not count as live provider verification.

---

## 7. Phase 3 preview: admin area (build after Phase 2)

- Routes under `src/app/(admin)/admin/...` with their own layout (no public header/footer/cursor/transitions). Mark `noindex`, and add `/admin` to robots disallow.
- Auth: Supabase email + password (or magic link). Login page, logout action.
- Route protection: use the Next.js request interceptor (**in this Next version it may be named `proxy.ts` instead of `middleware.ts`; check the docs**) to refresh the Supabase session and redirect unauthenticated users from `/admin/*` to `/admin/login`. **Also** check `is_admin()` server-side inside every admin page/action. Never rely on the proxy or the UI alone.
- Pages:
  - `/admin/inquiries`: table (date, name, kind, product, status), filters (status, kind, date), search, pagination, detail view, change status, internal notes, CSV export.
  - `/admin/products` and `/admin/categories`: list, create, edit, activate/deactivate, reorder (`sort_order`), delete with confirmation.
  - Image upload: Server Action (or signed upload) to Storage bucket `product-images`; validate MIME (`image/webp|jpeg|png|avif`), max ~3 MB, generate a safe path `products/<slug>-<timestamp>.<ext>`; store `image_path`.
- After any content change call `revalidateTag`/`revalidatePath` so the public site updates.
- Keep the admin UI simple and accessible; reuse existing button/form classes where practical.

---

## 8. Phase 2: catalog from Supabase

1. **Seed**: write `scripts/seed-supabase.ts` (or `.mjs`) that reads the static `categories`/`products` and **upserts** into Supabase by `slug` (service key from env). Idempotent. Document how to run it.
2. **Data access layer** `src/features/catalog/queries.ts`: `getCategories()`, `getCategory(slug)`, `getProducts({category,type,q})`, `getProduct(slug)`, `getFeaturedProducts()`, `getProductsForCategory(slug)`. Use the **server** Supabase client with the publishable key (RLS limits it to active rows). Map DB rows to the existing `CatalogCategory` / `SampleProduct` types so components barely change.
3. **Fallback**: if Supabase is unreachable/misconfigured, fall back to the static data so the site never goes blank. Log the failure.
4. **Caching**: follow the caching model documented for this Next version (see `node_modules/next/dist/docs`). Public pages should stay static/ISR-fast; admin edits trigger revalidation by tag (`catalog`, `product:<slug>`).
5. **Update consumers**: pages (`products`, `products/[slug]`, `categories`, `categories/[slug]`), `generateStaticParams`, `sitemap.ts`, `robots.ts` (unchanged), header category menu, `FeaturedProducts`, `FAQ` stays static. `ProductCatalogBrowser` is a client component importing static `products`; change it to receive products as **props** from a server component.
6. **Images**: add `images.remotePatterns` for `<project-ref>.supabase.co` path `/storage/v1/object/public/product-images/**` in `next.config.ts`. Make `ProductImagePlaceholder` / `CategoryImagePlaceholder` prefer `image_path` (public URL) and keep the placeholder as fallback. The existing `public/products` + `npm run images` path can remain as a secondary source or be retired; document the decision.
7. Update CSP/connect rules if a Content-Security-Policy is added later (allow the Supabase origin).

**Phase 2 acceptance:** the site renders identically from DB data; editing a product in Supabase (and revalidating) updates the public page; killing the Supabase connection still serves the static fallback; sitemap lists only active products.

---

## 9. Phase 4: hardening checklist

- [ ] RLS enabled on all public tables; policies reviewed; test with an anon client and a non-staff authenticated user.
- [ ] Secret key only in server code (`server-only`); grep the built client bundle for `sb_secret` / `service_role`.
- [ ] Security headers already set in `next.config.ts`; add a **Content-Security-Policy** (report-only first) allowing Supabase and any email/Turnstile scripts.
- [ ] Origin check, body size limit, rate limit, honeypot, optional Turnstile on the inquiry route.
- [ ] No personal data in logs. IPs stored only as salted hashes. Define retention (e.g. delete spam after 30 days, close/archives after N months) and document it.
- [ ] Privacy page and consent text. Confirm legal requirements for the owner's region with them.
- [ ] Backups: confirm the Supabase plan's backup/PITR coverage; if on a plan without backups, schedule `pg_dump` exports.
- [ ] Monitoring: Vercel/Supabase logs and an alert if inquiry inserts or emails fail repeatedly. Consider a daily keep-alive/health check route if the project is on a plan that pauses.
- [ ] Add `/api/health` (returns ok + a trivial Supabase query) for uptime monitoring.
- [ ] Update `README.md` (setup, env vars, migrations, seeding, admin creation, deployment) and `.env.example`.
- [ ] CI: add dummy env values so `npm run build` passes in GitHub Actions; add the new test scripts.
- [ ] Final: `npm run lint && npm run typecheck && npm test && npm run build` all green.

---

## 10. Working rules for Codex

1. Work phase by phase; open a separate branch/commit per phase with clear messages.
2. Before each phase, list the files you will create/change; after, summarize what changed and how to verify.
3. Keep changes minimal and consistent with existing code style and CSS class names. Do not redesign pages.
4. Never commit secrets, `.env.local`, or real customer data. Use `.env.example` placeholders.
5. Prefer migrations over dashboard edits; keep `database.types.ts` in sync.
6. Do not weaken security to make something work (e.g. do not add an anonymous insert/select policy on `inquiries`, do not expose the secret key).
7. Ask the owner before anything destructive (dropping tables, deleting data, changing auth settings).
8. When docs conflict with assumptions here, trust the installed package docs and say so.
9. After each phase run lint, typecheck, tests and build, and fix failures before moving on.

---

## 11. Initial decisions (resolved)

The eight initial architecture decisions are approved. Their full record, implementation consequences and pending setup items are in Section 12. The business inbox address remains pending and does not block inquiry persistence.

---

## 12. Approved decision record

The following eight decisions were confirmed by the owner. They do not mark any implementation phase complete.

| # | Approved decision | Implementation consequences | Pending configuration | Relevant phase |
|---|---|---|---|---|
| 1 | One dedicated MMS business inbox; no CC initially. | Recipient is read from `INQUIRY_NOTIFICATION_EMAIL`; no address is invented and code changes are not needed to change it. | **PENDING — USER MUST PROVIDE BUSINESS INBOX.** Notification stays configuration-pending until then. | Phase 1 |
| 2 | Resend only. | Server-side email after database persistence, stable idempotency key, bounded retries and stored notification status. No Web3Forms. | Resend API key and verified sender identity/domain. | Phase 1 |
| 3 | One admin initially; staff may be added later with restricted permissions. | Admin manages catalog, staff, images, security and inquiry deletion. Staff may access dashboard and view/update inquiries, subject to assigned permissions. RLS and server checks enforce the matrix. | Owner admin account and secure manual provisioning. | Phase 1 foundation; permission workflows in Phase 3 |
| 4 | Mumbai preferred; Singapore fallback. Free for development/testing and paid for production. | Document Free pausing/no automatic backup risks; production requires paid continuity and reviewed backup/restore plan. | Owner creates/selects projects and pays for production tier; Codex does not create projects. | Phase 1 setup; recheck before launch |
| 5 | Turnstile on live forms, alongside honeypot and atomic rate limiting. | Server verifies tokens; invalid/expired tokens and live provider outages fail closed. Use separate development and production keys. | Site and secret keys. | Phase 1 |
| 6 | No public prices. | No price display or price data in this phase; customers request quotations. | None. | Phase 2 catalog rules |
| 7 | Canonical production domain is `https://maryam-medical-services.vercel.app`; indexing stays off until explicit launch approval. | Use canonical origin for metadata and relevant email links; previews are noindex. Do not change DNS, production deployment or indexing here. | Explicit launch-readiness approval before indexing. | Phase 1 email/canonical links; launch |
| 8 | English-only initial catalog. | Store editable content in English and avoid blocking future localization. No translation fields or localization behavior now. | None. | Phase 2 |

### Role permission matrix

| Operation | Admin | Staff |
|---|---|---|
| Access dashboard | Yes | Yes |
| View inquiries | Yes | Yes, subject to assigned permissions |
| Update inquiry status/notes | Yes | Yes, subject to assigned permissions |
| Delete inquiries | Yes | No |
| Create/edit/delete products | Yes | No |
| Manage categories | Yes | No |
| Upload product images | Yes | No |
| Manage staff | Yes | No |
| Change security settings | Yes | No |

`current_staff_role()` is a narrowly scoped `SECURITY DEFINER` role lookup with a fixed `search_path`; callers cannot write the role table directly. A separate `set_staff_role()` operation requires an admin and forbids changing one's own role. RLS policies grant catalog writes only to admins, inquiry read/update to admin/staff, and inquiry delete only to admins. Protected server operations repeat the role check. The phase 1 SQL and tests must verify that profile lookups do not recurse through RLS.

### Atomic rate limiting and retention

Use a Postgres RPC with a unique key on `(ip_hash, window_kind, window_start)`. `INSERT ... ON CONFLICT DO UPDATE ... WHERE request_count < limit` atomically consumes a fixed hourly and daily counter, so concurrent requests cannot exceed 5/hour or 20/day for a salted IP hash. The caller is server-only `service_role`; no anon/authenticated grants or policies are provided. Never persist the raw IP. Remove counters older than the active day plus one day (maximum approximately 48 hours); a scheduled or opportunistic cleanup keeps the table bounded. A missing trusted IP or salt fails closed. Do not use inquiry-row counting as the limiter.

### Phase 1 implementation plan

1. **Foundation/schema:** add the server-only Supabase admin client and typed inquiry records; validate environment at request boundaries; create a reviewed migration for inquiries, notification state, submission idempotency, rate-limit counters/RPC, role helpers, grants and RLS. Create migration files only; never push to a live database without explicit approval.
2. **Abuse controls:** share Zod 4 schemas between client/server; cap request body; validate JSON and allowed origin; silently drop honeypot/too-fast submissions; verify Turnstile server-side; hash the trusted hosting IP with `IP_HASH_SALT`; atomically enforce 5/hour and 20/day.
3. **Persistence/deduplication:** require a UUID submission key with a unique constraint. Network retries with the same key return the original inquiry, not a duplicate. Write using only a server-only secret key. No public policy grants inquiry reads or writes.
4. **Resend:** persist first. Send only when API key, verified sender and recipient are configured; otherwise set `configuration_pending`. Track status, attempts, next retry time, sent time and a short sanitized error code. Use Resend idempotency keyed by inquiry ID and an atomic claim before bounded retries; prevent simultaneous retry workers from duplicating a send. Do not log inquiry content.
5. **Frontend/privacy:** preserve the existing form design and site layout. Add loading, accessible success/error states, field-error focus, duplicate-submit prevention, honeypot, Turnstile, privacy consent, and a `/privacy` page. Do not invent a privacy contact or retention duration.
6. **Verification:** schema and pure-function unit tests; mocked route/provider tests for valid/invalid forms, bot checks, concurrency, database failures, email failures and duplicate prevention; SQL/RLS review; lint, typecheck, existing and new tests, production build, and client-bundle secret scan. Mocked provider checks are not live integration verification.

### Phase 1 environment variables

- Public/client-safe: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
- Server-only: `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `INQUIRY_NOTIFICATION_EMAIL`, `IP_HASH_SALT`, `TURNSTILE_SECRET_KEY`, `TURNSTILE_REQUIRED`, `INQUIRY_CRON_SECRET`.
- Use placeholders only in `.env.example`. Never put server secrets in a `NEXT_PUBLIC_` variable, Git, browser code, logs or chat.

### Remaining owner actions

- Create the development Supabase project in Mumbai (Singapore if unavailable); production project is a separate paid setup when approved.
- Configure local values in `.env.local`; configure Vercel only when separately approved. Do not paste secrets in chat.
- Provide the dedicated business inbox in `INQUIRY_NOTIFICATION_EMAIL` when decided.
- Configure Resend, its API key and a verified sender domain.
- Create separate development/production Turnstile widgets and configure keys.
- Create the owner Auth account; never share its password. Any initial profile bootstrap must follow reviewed instructions and owner authorization.
- Choose a privacy contact and retention duration before production launch.
- Explicitly authorize any live migration, production environment change, deployment, DNS change or search indexing enablement.

**Phase status:** Phase 1 development is authorized but incomplete. Phases 2–4 have not started.
