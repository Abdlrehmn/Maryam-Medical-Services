# Phase 1 inquiry deployment notes

The contact and quotation forms submit through `POST /api/inquiries`. The route requires Supabase, Turnstile, a trusted hosting IP header, and an IP hashing salt. Resend is optional for persistence; without its key, sender, or recipient, the inquiry is stored with `configuration_pending` notification state.

## Environment

Set the variables listed in `.env.example` in the local environment and deployment secret manager. `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is not used by the public forms. The service secret, Turnstile secret, Resend key, cron secret, and IP hash salt are server-only. Use different Supabase and Turnstile credentials for development and production. The `INQUIRY_NOTIFICATION_EMAIL` business inbox and a verified `RESEND_FROM_EMAIL` must be supplied by MMS before notifications can be delivered.

The route accepts the configured `ALLOWED_APP_ORIGIN` and permits localhost origins in development. On Vercel it reads only Vercel's `x-real-ip` header; on Cloudflare Pages it reads `cf-connecting-ip`. Other production hosts fail closed until trusted proxy extraction is configured in code.

## Generate canonical database types

The generated `Database` type must come from the applied Sydney development database, not from the reference SQL file. Configure `SUPABASE_DB_URL` in the local shell without printing it, then run:

```powershell
npx supabase gen types typescript --db-url "$env:SUPABASE_DB_URL" --schema public > src/lib/supabase/database.types.ts
```

Do not include the database URL in `.env.example`, source control, or logs. Regenerate the file after an approved schema change.

## Email retry

The initial request is saved before notification delivery. Each notification claim uses a conditional database update, increments the attempt count, uses the inquiry ID as Resend's idempotency key, and schedules bounded retries. A scheduler can call `POST /api/cron/inquiry-notifications` with `Authorization: Bearer <INQUIRY_CRON_SECRET>`. The route processes at most 20 due records per call. Configure the scheduler and its cadence in the deployment provider; no schedule is enabled by this repository change.

The privacy page documents the inquiry fields and current providers. MMS still needs to provide the retention period and a dedicated privacy contact before production launch.
