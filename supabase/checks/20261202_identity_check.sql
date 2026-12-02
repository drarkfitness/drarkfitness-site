-- Run after 20261202_identity.sql. Every row must say "ok" before the new website is deployed.
select 'live copy column exists' as "check",
       case when exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'content' and column_name = 'published_md') then 'ok' else 'MISSING' end as result
union all
select 'every published page has its live copy',
       case when not exists (select 1 from public.content where status = 'published' and published_md is null) then 'ok' else 'FIX: a published page has no live copy' end
union all
select 'visitor view exists',
       case when exists (select 1 from information_schema.views where table_schema = 'public' and table_name = 'content_public') then 'ok' else 'MISSING' end
union all
select 'review steps exist',
       case when (select count(*) from pg_proc where proname in ('content_submit', 'content_approve', 'content_publish', 'content_archive')) = 4 then 'ok' else 'MISSING' end
union all
select 'page guard is on',
       case when exists (select 1 from pg_trigger where tgname = 'content_guard') then 'ok' else 'MISSING' end
union all
select 'old program page is archived',
       case when not exists (select 1 from public.content where slug = 'program' and status <> 'archived') then 'ok' else 'FIX: program is still live' end
union all
select 'no old condition address is left unpublished',
       case when not exists (select 1 from public.content where (slug like 'conditions/%' or slug = 'glp-1') and published_md is null) then 'ok' else 'CHECK: an old address could not move (the new one already exists)' end
union all
select 'no question is published yet (true only before launch)',
       case when not exists (select 1 from public.faqs where published) then 'ok' else 'FIX: an old question is still published' end
union all
select 'resources have a section',
       case when exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'resources' and column_name = 'section') then 'ok' else 'MISSING' end;
