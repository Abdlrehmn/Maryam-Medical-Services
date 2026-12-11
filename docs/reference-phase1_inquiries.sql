-- REFERENCE DRAFT ONLY. Not applied anywhere. Use it to review the migration that ChatGPT/Codex prepares.
-- Phase 1: inquiries + atomic IP rate limiting. Follows docs/SUPABASE-CODEX-HANDOFF.md.
-- Excludes: catalog tables, profiles/roles, Storage (later phases).

begin;

create type public.inquiry_kind as enum ('contact', 'quote');
create type public.inquiry_status as enum ('new', 'in_progress', 'replied', 'closed', 'spam');

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  submission_key uuid not null,
  kind public.inquiry_kind not null,
  name text not null check (char_length(btrim(name)) between 2 and 120),
  organization text check (organization is null or char_length(organization) <= 160),
  email text not null check (char_length(email) <= 254),
  phone text check (phone is null or char_length(phone) <= 40),
  topic text check (topic is null or char_length(topic) <= 80),
  product_slug text check (product_slug is null or char_length(product_slug) <= 120),
  product_name text check (product_name is null or char_length(product_name) <= 160),
  quantity integer check (quantity is null or quantity > 0),
  requirements text check (requirements is null or char_length(requirements) <= 2000),
  message text not null check (char_length(btrim(message)) between 8 and 4000),
  status public.inquiry_status not null default 'new',
  notification_status text not null default 'pending'
    check (notification_status in ('pending', 'processing', 'sent', 'failed', 'configuration_pending')),
  notification_attempts integer not null default 0 check (notification_attempts >= 0),
  notification_claimed_at timestamptz,
  notification_next_attempt_at timestamptz,
  notification_sent_at timestamptz,
  notification_provider_id text,
  notification_error_code text check (notification_error_code is null or char_length(notification_error_code) <= 80),
  source_path text check (source_path is null or char_length(source_path) <= 200),
  created_at timestamptz not null default now(),
  constraint inquiries_submission_key_key unique (submission_key)
);

create index inquiries_status_created_idx on public.inquiries (status, created_at desc);
create index inquiries_notification_retry_idx on public.inquiries (notification_next_attempt_at, created_at)
  where notification_status in ('pending', 'failed', 'configuration_pending');
create index inquiries_notification_claim_idx on public.inquiries (notification_claimed_at)
  where notification_status = 'processing';

create table public.inquiry_rate_limits (
  ip_hash text primary key check (ip_hash ~ '^[a-f0-9]{64}$'),
  hour_window_start timestamptz not null,
  hour_count integer not null default 0 check (hour_count between 0 and 5),
  day_window_start timestamptz not null,
  day_count integer not null default 0 check (day_count between 0 and 20),
  updated_at timestamptz not null default now()
);

create index inquiry_rate_limits_updated_idx on public.inquiry_rate_limits (updated_at);

-- Atomic limiter: 5 per UTC hour, 20 per UTC day, per salted IP hash.
create or replace function public.consume_inquiry_rate_limit(p_ip_hash text, p_now timestamptz default now())
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_hour timestamptz := date_trunc('hour', p_now, 'UTC');
  v_day timestamptz := date_trunc('day', p_now, 'UTC');
  v_row public.inquiry_rate_limits%rowtype;
begin
  if p_ip_hash is null or p_ip_hash !~ '^[a-f0-9]{64}$' then
    return false;
  end if;

  -- Bounded retention of pseudonymous counters.
  delete from public.inquiry_rate_limits where updated_at < p_now - interval '48 hours';

  insert into public.inquiry_rate_limits (ip_hash, hour_window_start, hour_count, day_window_start, day_count, updated_at)
  values (p_ip_hash, v_hour, 0, v_day, 0, p_now)
  on conflict (ip_hash) do nothing;

  -- Row lock makes the decision atomic for concurrent requests.
  select * into v_row from public.inquiry_rate_limits where ip_hash = p_ip_hash for update;

  if v_row.hour_window_start <> v_hour then
    v_row.hour_window_start := v_hour;
    v_row.hour_count := 0;
  end if;
  if v_row.day_window_start <> v_day then
    v_row.day_window_start := v_day;
    v_row.day_count := 0;
  end if;

  if v_row.hour_count >= 5 or v_row.day_count >= 20 then
    update public.inquiry_rate_limits
       set hour_window_start = v_row.hour_window_start, hour_count = v_row.hour_count,
           day_window_start = v_row.day_window_start, day_count = v_row.day_count, updated_at = p_now
     where ip_hash = p_ip_hash;
    return false;
  end if;

  update public.inquiry_rate_limits
     set hour_window_start = v_row.hour_window_start, hour_count = v_row.hour_count + 1,
         day_window_start = v_row.day_window_start, day_count = v_row.day_count + 1, updated_at = p_now
   where ip_hash = p_ip_hash;
  return true;
end;
$$;

-- Security: RLS on, NO policies, access only for the server key (service_role).
alter table public.inquiries enable row level security;
alter table public.inquiry_rate_limits enable row level security;

revoke all on table public.inquiries from public, anon, authenticated;
revoke all on table public.inquiry_rate_limits from public, anon, authenticated;
grant select, insert, update on table public.inquiries to service_role;
grant select, insert, update, delete on table public.inquiry_rate_limits to service_role;

revoke all on function public.consume_inquiry_rate_limit(text, timestamptz) from public, anon, authenticated;
grant execute on function public.consume_inquiry_rate_limit(text, timestamptz) to service_role;

commit;

-- Suggested checks after applying (development project only, fake hashes):
--   1. select tablename, rowsecurity from pg_tables where schemaname = 'public';   -- both true
--   2. set role anon; select * from public.inquiries;                               -- must fail: permission denied
--   3. set role anon; select public.consume_inquiry_rate_limit(repeat('a', 64));    -- must fail: permission denied
--   4. As service_role, call the function 30 times in one hour for the same fake hash:
--      expect exactly 5 true results, the rest false; day_count never above 20.
--   5. A different fake hash must start from zero (independent counters).
