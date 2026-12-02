import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LEGACY } from '../support/legacy';
import { TOPICS } from '@/lib/topics';

/** Dr. ARK's own copy: the identity seed, the legal pages and the text in the site's components. */
const SEED = 'supabase/seed/content_identity.sql';
const seed = existsSync(SEED) ? readFileSync(SEED, 'utf8') : '';
const legal = ['content/terms.md', 'content/privacy.md'].map((f) => readFileSync(f, 'utf8')).join('\n');
const componentText = ['components', 'components/home', 'app']
  .flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.tsx')).map((f) => readFileSync(path.join(d, f), 'utf8')))
  .join('\n');
const own = [seed, legal, componentText].join('\n');

/** The sources already checked on PubMed for the medical drafts. A new source needs checking before it is added here. */
const CHECKED_DOIS = [
  '10.1016/S0140-6736(03)15268-3',
  '10.1056/NEJMoa012512',
  '10.1097/HEP.0000000000000323',
  '10.1136/bjsports-2017-097608',
  '10.1210/clinem/dgad463',
];

/** The markdown body of one seeded page, by slug. */
function body(slug: string): string {
  const m = seed.match(new RegExp(`\\('${slug.replace('/', '\\/')}',[\\s\\S]*?\\$md\\$([\\s\\S]*?)\\$md\\$`));
  return m ? m[1] : '';
}

describe("Dr. ARK's own copy", () => {
  it('exists for every new page', () => {
    for (const slug of ['who-i-help', 'work-with-dr-ark', 'contact', 'about', 'method', ...TOPICS.map((t) => `who-i-help/${t.slug}`)]) {
      expect(body(slug).length, slug).toBeGreaterThan(200);
    }
  });

  it('carries nothing from the old offer', () => {
    expect(own.match(LEGACY)?.[0] ?? null).toBeNull();
  });

  it('never claims to cure, reverse or treat, and never promises a result', () => {
    expect(own.match(/\bcur(e|es|ed|ing)\b|\brevers(e|es|ed|al|ing)\b|\b(I|we) treat (you|your|people|patients|insulin|diabetes|pcos|fatty)\b|\btreats? (your|insulin|diabetes|pcos|fatty)|\bguarantee/i)?.[0] ?? null).toBeNull();
  });

  it('never presents Dr. ARK as offering teaching (recommending someone else\'s course is fine)', () => {
    expect(own.match(/\b(my|our) (course|class|classes)\b|join (the|my|our) (course|class)|\benrol(l|ment|ling)?\b|\bclasses\b|\bacademy\b|\bmembership\b|\bwebinar|\bI teach\b|\bwe teach\b/i)?.[0] ?? null).toBeNull();
  });

  it('every topic page says when to see a doctor and keeps the person\'s own doctor in charge', () => {
    for (const t of TOPICS) {
      const b = body(`who-i-help/${t.slug}`);
      expect(b, t.slug).toMatch(/^## When to see a doctor/m);
      expect(b, t.slug).toMatch(/your own doctor/i);
    }
  });

  it('marks the GLP-1 page for extra medical review and never suggests Dr. ARK prescribes it', () => {
    expect(seed).toMatch(/-- EXTRA MEDICAL REVIEW[^\n]*\n[^\n]*\('who-i-help\/glp-1'/);
    expect(body('who-i-help/glp-1')).not.toMatch(/\bI (can )?(prescribe|start|give you|adjust) (your )?(the )?(medicine|dose|injection)/i);
  });

  it('cites only sources already checked on PubMed', () => {
    // A DOI may contain brackets, e.g. 10.1016/S0140-6736(03)15268-3: read up to the ) that closes the markdown link.
    const dois = [...seed.matchAll(/doi\.org\/(\S+?)\)(?=\s|$)/gm)].map((m) => m[1]);
    expect(dois.length).toBeGreaterThan(3);
    for (const d of dois) expect(CHECKED_DOIS, d).toContain(d);
  });

  it('adds drafts for review only: nothing published, every new question unpublished', () => {
    expect(seed).not.toMatch(/published_(md|title|description|at)/);
    expect(seed).not.toMatch(/'published'/);
    const faqInsert = seed.slice(seed.indexOf('insert into public.faqs'));
    expect(faqInsert.length).toBeGreaterThan(100);
    expect(faqInsert).not.toMatch(/,\s*true\s*,\s*\d+\)/);
  });
});
