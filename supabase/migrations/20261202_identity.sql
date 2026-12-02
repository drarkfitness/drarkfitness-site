-- Dr. ARK website: identity restructure.
-- Run BEFORE the new website code is deployed. Safe to run more than once.
-- Backward compatible: the website that is live while this runs keeps working.
-- It adds columns, a view, functions and checks; it never deletes a row.
--
-- What changes for Dr. ARK:
--   * Every page has a DRAFT (what you edit) and a LIVE copy (what visitors see).
--     Editing a live page changes only its draft; the live page stays as it is.
--   * A page moves draft -> pending -> approved -> published only through the review
--     steps in the admin. The database refuses any other way, and only your admin login can do it.
--   * The old condition pages move to /who-i-help/..., the old program page is archived,
--     and every old question is unpublished (they mentioned the price and the guarantee).
--   * Deprecated settings: price_pkr, price_usd, v2_price_*, doors_open, places_left and
--     next_start_date stay in site_content but are no longer used anywhere.

begin;

-- 1. Live copy of each page.
alter table public.content add column if not exists published_title       text;
alter table public.content add column if not exists published_description text;
alter table public.content add column if not exists published_md          text;
alter table public.content add column if not exists published_at          timestamptz;

update public.content
   set published_title = title, published_description = description, published_md = body_md, published_at = coalesce(published_at, now())
 where status = 'published' and published_md is null;

-- 2. Topic pages.
alter table public.content drop constraint if exists content_kind_check;
alter table public.content add constraint content_kind_check check (kind in ('page', 'condition', 'topic', 'tool'));

update public.content c set slug = 'who-i-help/prediabetes-type-2', kind = 'topic'
 where c.slug = 'conditions/prediabetes' and c.published_md is null
   and not exists (select 1 from public.content t where t.slug = 'who-i-help/prediabetes-type-2');
update public.content c set slug = 'who-i-help/' || substr(c.slug, length('conditions/') + 1), kind = 'topic'
 where c.slug like 'conditions/%' and c.published_md is null
   and not exists (select 1 from public.content t where t.slug = 'who-i-help/' || substr(c.slug, length('conditions/') + 1));
update public.content c set slug = 'who-i-help/glp-1', kind = 'topic'
 where c.slug = 'glp-1' and c.published_md is null
   and not exists (select 1 from public.content t where t.slug = 'who-i-help/glp-1');

-- 3. The old offer leaves the website.
update public.content set status = 'archived' where slug = 'program' and status <> 'archived';
-- An archived page keeps no live copy, so it can only come back through the full review.
update public.content set published_title = null, published_description = null, published_md = null, published_at = null
 where status = 'archived' and published_md is not null;
-- Only on the first run (before the visitor view exists): a later run must not take down questions published since.
do $$ begin
  if not exists (select 1 from information_schema.views where table_schema = 'public' and table_name = 'content_public') then
    update public.faqs set published = false where published;
  end if;
end $$;

-- 4. What visitors may read: only live copies, never draft text.
create or replace view public.content_public as
  select slug, kind,
         published_title       as title,
         published_description as description,
         published_md          as body_md,
         reviewed_by, reviewed_at, next_review_at, published_at
    from public.content
   where published_md is not null and status <> 'archived';
-- Supabase gives anon and authenticated every right on new objects by default; a simple view is writable,
-- so take everything away and give back reading only.
revoke all on public.content_public from public, anon, authenticated;
grant select on public.content_public to anon, authenticated;

-- The table itself: visitors keep seeing only rows whose draft equals the live copy (status = published),
-- so the website that is live during this migration keeps working and no draft text is ever exposed.
drop policy if exists "public reads published content" on public.content;
create policy "public reads published content" on public.content for select to anon using (status = 'published');

-- 5. Signed-in users may change only the draft text; status and the live copy change only through the review steps.
revoke update on public.content from anon, authenticated;
grant update (title, description, body_md) on public.content to authenticated;

create or replace function public.content_guard() returns trigger
  language plpgsql set search_path = public as $$
begin
  -- Only the website's visitors and the signed-in admin are restricted; the review functions and the SQL editor are not.
  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.status := 'draft';
    new.published_title := null; new.published_description := null; new.published_md := null; new.published_at := null;
    new.reviewed_by := null; new.reviewed_at := null; new.next_review_at := null;
    return new;
  end if;
  if new.status is distinct from old.status
     or new.published_title is distinct from old.published_title
     or new.published_description is distinct from old.published_description
     or new.published_md is distinct from old.published_md
     or new.published_at is distinct from old.published_at
     or new.reviewed_by is distinct from old.reviewed_by
     or new.reviewed_at is distinct from old.reviewed_at
     or new.next_review_at is distinct from old.next_review_at
     or new.slug is distinct from old.slug
     or new.kind is distinct from old.kind then
    raise exception 'Use the review steps (submit, approve, publish) to change a page''s status.';
  end if;
  -- Changed text needs a fresh review: pending, approved and published drafts go back to draft.
  if (new.title, new.description, new.body_md) is distinct from (old.title, old.description, old.body_md)
     and old.status in ('pending', 'approved', 'published') then
    new.status := 'draft';
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists content_guard on public.content;
create trigger content_guard before insert or update on public.content
  for each row execute function public.content_guard();

-- 6. The review steps. Each checks the admin login and the current state.
create or replace function public.content_step(p_slug text, p_from text[], p_to text) returns text
  language plpgsql security definer set search_path = public as $$
declare
  cur text;
begin
  if not public.is_admin() then
    raise exception 'Only the admin can review pages.';
  end if;
  select status into cur from public.content where slug = p_slug for update;
  if cur is null then
    raise exception 'No page with the address %.', p_slug;
  end if;
  if not (cur = any (p_from)) then
    raise exception 'This page is %; it can only become % from %.', cur, p_to, array_to_string(p_from, ' or ');
  end if;
  if p_to = 'published' then
    update public.content
       set status = 'published', published_title = title, published_description = description, published_md = body_md,
           published_at = now(), reviewed_by = 'Dr. Abdur Rehman Khan', reviewed_at = current_date,
           next_review_at = (current_date + interval '1 year')::date, updated_at = now()
     where slug = p_slug;
  else
    update public.content
       set status = p_to, updated_at = now(),
           -- Archiving removes the live copy, so the page can only return through submit, approve and publish.
           published_title       = case when p_to = 'archived' then null else published_title end,
           published_description = case when p_to = 'archived' then null else published_description end,
           published_md          = case when p_to = 'archived' then null else published_md end,
           published_at          = case when p_to = 'archived' then null else published_at end
     where slug = p_slug;
  end if;
  return p_to;
end $$;
revoke all on function public.content_step(text, text[], text) from public, anon, authenticated;

create or replace function public.content_submit(p_slug text) returns text
  language sql security definer set search_path = public as $$ select public.content_step(p_slug, array['draft', 'archived'], 'pending') $$;
create or replace function public.content_approve(p_slug text) returns text
  language sql security definer set search_path = public as $$ select public.content_step(p_slug, array['pending'], 'approved') $$;
create or replace function public.content_publish(p_slug text) returns text
  language sql security definer set search_path = public as $$ select public.content_step(p_slug, array['approved'], 'published') $$;
create or replace function public.content_archive(p_slug text) returns text
  language sql security definer set search_path = public as $$ select public.content_step(p_slug, array['draft', 'pending', 'approved', 'published'], 'archived') $$;

revoke all on function public.content_submit(text), public.content_approve(text), public.content_publish(text), public.content_archive(text) from public, anon;
grant execute on function public.content_submit(text), public.content_approve(text), public.content_publish(text), public.content_archive(text) to authenticated;

-- 7. Resources: a section (your own downloads, or resources you recommend) and more kinds.
alter table public.resources add column if not exists section text not null default 'download';
alter table public.resources drop constraint if exists resources_section_check;
alter table public.resources add constraint resources_section_check check (section in ('download', 'recommended'));
alter table public.resources drop constraint if exists resources_type_check;
alter table public.resources add constraint resources_type_check
  check (type in ('pdf', 'diet_chart', 'course_link', 'video', 'checklist', 'book', 'guideline', 'website', 'other'));

-- 8. Mark the deprecated settings so nobody reuses them.
comment on table public.site_content is
  'Website settings. Deprecated since 2026-12-02 and never read by the website: price_pkr, price_usd, price_pkr_split, price_usd_split, v2_price_*, doors_open, places_left, next_start_date.';

commit;
