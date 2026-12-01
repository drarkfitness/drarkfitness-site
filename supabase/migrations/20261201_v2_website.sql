-- Dr. ARK website v2 schema.
-- Safe to run more than once. Paste the whole file into Supabase > SQL Editor > New query > Run.
-- It only ADDS columns, tables, policies and triggers; it never deletes or rewrites existing data.

begin;

-- 1. FAQs: groups, "show on home", and a version so the new site's FAQs do not appear on the old site.
alter table public.faqs add column if not exists group_name   text     not null default 'The program';
alter table public.faqs add column if not exists show_on_home boolean  not null default false;
alter table public.faqs add column if not exists site_version smallint not null default 1;

-- 2. Client results: structured case fields (category = goal tag, consent_given = consent, already exist).
alter table public.client_results add column if not exists age_range   text;
alter table public.client_results add column if not exists focus       text;
alter table public.client_results add column if not exists limits_note text;

-- 3. Free resources.
create table if not exists public.resources (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  type        text not null default 'other' check (type in ('pdf','diet_chart','course_link','video','other')),
  file_url    text,
  link_url    text,
  published   boolean not null default false,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

-- 4. Long page text (markdown) with a medical review workflow.
create table if not exists public.content (
  id uuid primary key default gen_random_uuid()
);
alter table public.content add column if not exists slug           text;
alter table public.content add column if not exists title          text;
alter table public.content add column if not exists description    text;
alter table public.content add column if not exists body_md        text not null default '';
alter table public.content add column if not exists status         text not null default 'draft';
alter table public.content add column if not exists kind           text not null default 'page';
alter table public.content add column if not exists reviewed_by    text;
alter table public.content add column if not exists reviewed_at    date;
alter table public.content add column if not exists next_review_at date;
alter table public.content add column if not exists updated_at     timestamptz not null default now();
create unique index if not exists content_slug_key on public.content (slug);
do $$ begin
  alter table public.content add constraint content_status_check
    check (status in ('draft','pending','approved','published','archived'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.content add constraint content_kind_check
    check (kind in ('page','condition','tool'));
exception when duplicate_object then null; end $$;

-- 5. Page views: where the visitor came from and which page.
alter table public.page_views add column if not exists source text;
alter table public.page_views add column if not exists page   text;

-- 6. Daily keep-alive so the free plan does not pause the project.
create table if not exists public.heartbeat (id int primary key default 1, beat_at timestamptz);
create or replace function public.keepalive() returns timestamptz
  language sql security definer set search_path = public as $$
  insert into public.heartbeat (id, beat_at) values (1, now())
  on conflict (id) do update set beat_at = excluded.beat_at
  returning beat_at;
$$;
revoke all on function public.keepalive() from public;
grant execute on function public.keepalive() to anon, authenticated;

-- 7. Change log: who changed what, when, and the old value.
create table if not exists public.change_log (
  id         bigserial primary key,
  table_name text not null,
  row_key    text,
  old_value  jsonb,
  new_value  jsonb,
  changed_by uuid,
  changed_at timestamptz not null default now()
);
create or replace function public.log_change() returns trigger
  language plpgsql security definer set search_path = public as $$
begin
  insert into public.change_log (table_name, row_key, old_value, new_value, changed_by)
  values (
    tg_table_name,
    coalesce(to_jsonb(old)->>'id', to_jsonb(old)->>'key', to_jsonb(old)->>'slug'),
    to_jsonb(old),
    case when tg_op = 'DELETE' then null else to_jsonb(new) end,
    auth.uid()
  );
  return coalesce(new, old);
end $$;
drop trigger if exists log_change on public.site_content;
create trigger log_change after update or delete on public.site_content   for each row execute function public.log_change();
drop trigger if exists log_change on public.client_results;
create trigger log_change after update or delete on public.client_results for each row execute function public.log_change();
drop trigger if exists log_change on public.faqs;
create trigger log_change after update or delete on public.faqs           for each row execute function public.log_change();
drop trigger if exists log_change on public.resources;
create trigger log_change after update or delete on public.resources      for each row execute function public.log_change();
drop trigger if exists log_change on public.content;
create trigger log_change after update or delete on public.content        for each row execute function public.log_change();

-- 8. Row level security for the new tables. Existing tables' policies are left as they are.
-- Only emails listed in public.admins may change resources and pages or read the change log.
-- After running this file, add your admin login email once:
--   insert into public.admins (email) values ('your-login-email') on conflict do nothing;
create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;  -- no policies: not readable through the API

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.resources  enable row level security;
alter table public.content    enable row level security;
alter table public.heartbeat  enable row level security;
alter table public.change_log enable row level security;

drop policy if exists "public reads published resources" on public.resources;
create policy "public reads published resources" on public.resources for select to anon, authenticated using (published);
drop policy if exists "admin manages resources" on public.resources;
create policy "admin manages resources" on public.resources for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public reads published content" on public.content;
create policy "public reads published content" on public.content for select to anon using (status = 'published');
drop policy if exists "admin manages content" on public.content;
create policy "admin manages content" on public.content for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin reads change log" on public.change_log;
create policy "admin reads change log" on public.change_log for select to authenticated using (public.is_admin());

-- 9. New settings for the new site (existing keys are not changed until launch).
insert into public.site_content (key, value) values
  ('v2_price_pkr', '80000'),
  ('v2_price_usd', '499'),
  ('v2_price_pkr_split', '42500'),
  ('v2_price_usd_split', '265'),
  ('doors_open', 'false'),
  ('next_start_date', ''),
  ('youtube', ''),
  ('facebook', ''),
  ('linkedin', ''),
  ('welcome_video_youtube', '')
on conflict (key) do nothing;

commit;

-- Check: this should list the new tables.
select table_name from information_schema.tables
where table_schema = 'public' and table_name in ('resources','content','heartbeat','change_log')
order by table_name;
