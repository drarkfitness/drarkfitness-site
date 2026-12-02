import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { beforeAll, describe, expect, it } from 'vitest';

/** The tables and roles a Supabase project already has before our migrations run, reduced to what they touch. */
const SUPABASE_BASE = `
create role anon nologin;
create role authenticated nologin;
create schema auth;
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('test.jwt', true), ''), '{}')::jsonb $$;
create function auth.uid() returns uuid language sql stable as $$ select nullif(auth.jwt()->>'sub', '')::uuid $$;
grant usage on schema auth to anon, authenticated;
grant usage on schema public to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on sequences to anon, authenticated;
create table public.site_content (key text primary key, value text, updated_at timestamptz default now());
create table public.client_results (id uuid primary key default gen_random_uuid(), name text, published boolean default false, consent_given boolean default false, sort_order int default 0);
create table public.faqs (id uuid primary key default gen_random_uuid(), question text, answer text, published boolean default true, sort_order int default 0);
create table public.page_views (id bigserial primary key, path text);
`;

const V2 = readFileSync('supabase/migrations/20261201_v2_website.sql', 'utf8');
const IDENTITY = readFileSync('supabase/migrations/20261202_identity.sql', 'utf8');
const CHECK = readFileSync('supabase/checks/20261202_identity_check.sql', 'utf8');
const ADMIN = { email: 'admin@example.com', sub: '00000000-0000-0000-0000-000000000001' };
const OTHER = { email: 'someone@example.com', sub: '00000000-0000-0000-0000-000000000002' };

let db: PGlite;

async function as(role: 'postgres' | 'anon' | 'authenticated', who?: { email: string; sub: string }) {
  await db.exec('reset role');
  await db.query(`select set_config('test.jwt', $1, false)`, [who ? JSON.stringify(who) : '']);
  if (role !== 'postgres') await db.exec(`set role ${role}`);
}
const one = async (sql: string, params: unknown[] = []) => (await db.query<Record<string, unknown>>(sql, params)).rows[0];

beforeAll(async () => {
  db = new PGlite();
  await db.exec(SUPABASE_BASE);
  await db.exec(V2);
  await db.exec(`insert into public.admins (email) values ('${ADMIN.email}')`);
  // The live database as it is today: some pages published, the medical drafts pending, the old offer's questions live.
  await db.exec(`
    insert into public.content (slug, title, body_md, status, kind) values
      ('about', 'About Dr. ARK', 'Live about text.', 'published', 'page'),
      ('program', 'The 16-Week Rebuild', 'Old offer.', 'published', 'page'),
      ('conditions/pcos', 'PCOS', 'PCOS draft.', 'pending', 'condition'),
      ('conditions/prediabetes', 'Prediabetes', 'Draft.', 'pending', 'condition'),
      ('glp-1', 'On Mounjaro or Ozempic', 'Draft.', 'pending', 'page'),
      ('method', 'The ARK Method', 'Draft.', 'draft', 'page');
    insert into public.faqs (question, answer, published, site_version) values ('What does it cost?', '{price}', true, 2), ('Old question', 'Old', true, 1);
    insert into public.resources (title, type, published) values ('Portion guide', 'pdf', true);
  `);
  await db.exec(IDENTITY);
}, 60_000);

describe('the identity migration', () => {
  it('can be run a second time without error', async () => {
    await as('postgres');
    await db.exec(IDENTITY);
  });

  it('keeps a live page live, with its text as the live copy', async () => {
    await as('postgres');
    const r = await one(`select status, published_md from public.content where slug = 'about'`);
    expect(r).toEqual({ status: 'published', published_md: 'Live about text.' });
  });

  it('moves the unpublished condition pages to who-i-help as topics, and archives the old program', async () => {
    await as('postgres');
    const slugs = (await db.query<{ slug: string; kind: string; status: string }>(`select slug, kind, status from public.content order by slug`)).rows;
    expect(slugs).toEqual(expect.arrayContaining([
      { slug: 'who-i-help/pcos', kind: 'topic', status: 'pending' },
      { slug: 'who-i-help/prediabetes-type-2', kind: 'topic', status: 'pending' },
      { slug: 'who-i-help/glp-1', kind: 'topic', status: 'pending' },
      { slug: 'program', kind: 'page', status: 'archived' },
    ]));
  });

  it('unpublishes every old question', async () => {
    await as('postgres');
    expect(await one(`select count(*)::int as n from public.faqs where published`)).toEqual({ n: 0 });
  });

  it('gives resources a section (download by default) and the new types', async () => {
    await as('postgres');
    expect(await one(`select section from public.resources limit 1`)).toEqual({ section: 'download' });
    await db.exec(`insert into public.resources (title, type, section) values ('A book', 'book', 'recommended')`);
    await expect(db.exec(`insert into public.resources (title, type, section) values ('x', 'pdf', 'elsewhere')`)).rejects.toThrow();
  });

  it('passes its own check file', async () => {
    await as('postgres');
    const rows = (await db.query<{ check: string; result: string }>(CHECK)).rows;
    expect(rows.length).toBeGreaterThan(3);
    for (const r of rows) expect(r.result, r.check).toBe('ok');
  });
});

describe('the review gate', () => {
  it('publishes only from approved, step by step, and copies the draft to the live copy', async () => {
    await as('authenticated', ADMIN);
    await expect(db.query(`select public.content_publish('who-i-help/pcos')`)).rejects.toThrow(/approved/);
    await expect(db.query(`select public.content_submit('who-i-help/pcos')`)).rejects.toThrow(/draft/);
    await db.query(`select public.content_approve('who-i-help/pcos')`);
    await db.query(`select public.content_publish('who-i-help/pcos')`);
    await as('postgres');
    const r = await one(`select status, published_md, reviewed_by, next_review_at - reviewed_at as days from public.content where slug = 'who-i-help/pcos'`);
    expect(r).toMatchObject({ status: 'published', published_md: 'PCOS draft.', reviewed_by: 'Dr. Abdur Rehman Khan' });
    expect(Number(r.days)).toBeGreaterThanOrEqual(365);
  });

  it('a draft goes draft → pending → approved → published, and publishing twice is refused', async () => {
    await as('authenticated', ADMIN);
    await db.query(`select public.content_submit('method')`);
    await expect(db.query(`select public.content_publish('method')`)).rejects.toThrow();
    await db.query(`select public.content_approve('method')`);
    await db.query(`select public.content_publish('method')`);
    await expect(db.query(`select public.content_publish('method')`)).rejects.toThrow();
  });

  it('editing a live page changes only its draft; the live copy and the page stay online', async () => {
    await as('authenticated', ADMIN);
    await db.query(`update public.content set body_md = 'New draft about.' where slug = 'about'`);
    await as('postgres');
    expect(await one(`select status, body_md, published_md from public.content where slug = 'about'`)).toEqual({
      status: 'draft', body_md: 'New draft about.', published_md: 'Live about text.',
    });
    await as('anon');
    expect(await one(`select body_md from public.content_public where slug = 'about'`)).toEqual({ body_md: 'Live about text.' });
  });

  it('editing approved text sends it back to draft, so the approved text is exactly what is published', async () => {
    await as('authenticated', ADMIN);
    await db.query(`select public.content_approve('who-i-help/glp-1')`);
    await db.query(`update public.content set body_md = 'Changed after approval.' where slug = 'who-i-help/glp-1'`);
    await as('postgres');
    expect(await one(`select status from public.content where slug = 'who-i-help/glp-1'`)).toEqual({ status: 'draft' });
  });

  it('refuses a direct change of status or of the live copy, even for the admin', async () => {
    await as('authenticated', ADMIN);
    await expect(db.query(`update public.content set status = 'published' where slug = 'who-i-help/glp-1'`)).rejects.toThrow();
    await expect(db.query(`update public.content set published_md = 'sneaky' where slug = 'about'`)).rejects.toThrow();
  });

  it('an archived page can come back only through review', async () => {
    await as('authenticated', ADMIN);
    await db.query(`select public.content_archive('who-i-help/pcos')`);
    await expect(db.query(`select public.content_publish('who-i-help/pcos')`)).rejects.toThrow();
    await db.query(`select public.content_submit('who-i-help/pcos')`);
    await as('postgres');
    expect(await one(`select status from public.content where slug = 'who-i-help/pcos'`)).toEqual({ status: 'pending' });
  });

  it('a signed-in user who is not the admin can neither move a page nor edit it', async () => {
    await as('authenticated', OTHER);
    await expect(db.query(`select public.content_submit('about')`)).rejects.toThrow();
    const res = await db.query(`update public.content set body_md = 'x' where slug = 'about'`);
    expect(res.affectedRows ?? 0).toBe(0);
  });

  it('visitors cannot run the review steps and never see draft text', async () => {
    await as('anon');
    await expect(db.query(`select public.content_publish('about')`)).rejects.toThrow();
    expect((await db.query(`select body_md from public.content where slug = 'about'`)).rows).toEqual([]);
    const cols = (await db.query<{ column_name: string }>(`select column_name from information_schema.columns where table_name = 'content_public'`)).rows.map((r) => r.column_name);
    expect(cols).not.toContain('published_md');
    expect((await db.query(`select slug from public.content_public where slug in ('program', 'who-i-help/glp-1')`)).rows).toEqual([]);
  });
});

describe('review fixes', () => {
  it('nobody can write through the visitor view, and the admin cannot change a page kind directly', async () => {
    for (const who of [['anon', undefined], ['authenticated', OTHER], ['authenticated', ADMIN]] as const) {
      await as(who[0], who[1]);
      await expect(db.query(`delete from public.content_public where slug = 'about'`)).rejects.toThrow();
      await expect(db.query(`update public.content_public set kind = 'tool' where slug = 'about'`)).rejects.toThrow();
      await expect(db.query(`insert into public.content_public (slug, title) values ('junk', 'Junk')`)).rejects.toThrow();
    }
    await as('authenticated', ADMIN);
    await expect(db.query(`update public.content set kind = 'tool' where slug = 'about'`)).rejects.toThrow();
    await as('postgres');
    expect(await one(`select count(*)::int as n from public.content where slug = 'about'`)).toEqual({ n: 1 });
  });

  it('archiving removes the live copy, so a resubmitted page cannot appear without approval', async () => {
    await as('postgres');
    expect(await one(`select published_md from public.content where slug = 'program'`)).toEqual({ published_md: null });
    await as('authenticated', ADMIN);
    await db.query(`select public.content_submit('program')`);
    await as('anon');
    expect((await db.query(`select slug from public.content_public where slug = 'program'`)).rows).toEqual([]);
  });

  it('running the migration again after launch leaves published questions published', async () => {
    await as('postgres');
    await db.exec(`insert into public.faqs (question, answer, published, site_version) values ('Published after launch?', 'Yes.', true, 2)`);
    await db.exec(IDENTITY);
    expect(await one(`select published from public.faqs where question = 'Published after launch?'`)).toEqual({ published: true });
    await db.exec(`delete from public.faqs where question = 'Published after launch?'`);
  });
});

describe('the identity drafts (seed)', () => {
  it('runs after the migration, twice, adding drafts for review without touching any live copy', async () => {
    const SEED = readFileSync('supabase/seed/content_identity.sql', 'utf8');
    await as('postgres');
    const liveBefore = await one(`select published_md from public.content where slug = 'about'`);
    await db.exec(SEED);
    await db.exec(SEED);
    expect(await one(`select published_md from public.content where slug = 'about'`)).toEqual(liveBefore);
    const rows = (await db.query<{ slug: string; status: string }>(`select slug, status from public.content where slug in ('who-i-help', 'who-i-help/fat-loss', 'who-i-help/metabolic-health', 'who-i-help/glp-1', 'work-with-dr-ark', 'contact', 'method') order by slug`)).rows;
    expect(rows).toHaveLength(7);
    for (const r of rows) expect(r.status, r.slug).toBe('pending');
    const faqs = await one(`select count(*)::int as n, count(*) filter (where published)::int as live, count(distinct question)::int as distinct_q from public.faqs where site_version = 2`);
    expect(Number(faqs.n)).toBeGreaterThanOrEqual(15);
    expect(faqs.live).toBe(0);
    expect(faqs.distinct_q).toBe(faqs.n);
    const groups = (await db.query<{ g: string }>(`select distinct group_name as g from public.faqs where site_version = 2 and question <> 'What does it cost?'`)).rows.map((r) => r.g);
    for (const g of groups) expect(['About Dr. ARK', 'Coaching', 'Food', 'Training', 'Medical', 'Living abroad']).toContain(g);
    expect(await one(`select site_version from public.faqs where question = 'What does it cost?'`)).toEqual({ site_version: 1 });
  });
});
