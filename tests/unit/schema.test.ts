import { describe, it, expect } from 'vitest';
import { personSchema, businessSchema, serviceSchema, faqSchema, medicalPageSchema, breadcrumbSchema } from '@/lib/schema';
import { buildLlmsTxt } from '@/lib/llms';
import { settingsFromRows } from '@/lib/mappers';

const s = settingsFromRows([
  { key: 'v2_price_pkr', value: '80000' }, { key: 'v2_price_usd', value: '499' },
  { key: 'instagram', value: 'dr.arkfitness' }, { key: 'tiktok', value: 'drarkfitness' }, { key: 'youtube', value: '' },
]);

describe('personSchema', () => {
  const p = personSchema(s) as Record<string, any>;
  it('names Dr. ARK and his PMDC number', () => {
    expect(p['@type']).toBe('Person');
    expect(p.name).toBe('Dr. Abdur Rehman Khan');
    expect(p.alternateName).toBe('Dr. ARK');
    expect(p.identifier).toMatchObject({ propertyID: 'PMDC', value: '829867-03-M' });
  });
  it('lists only profile links that exist', () => {
    expect(p.sameAs).toEqual(['https://www.instagram.com/dr.arkfitness', 'https://www.tiktok.com/@drarkfitness']);
  });
  it('lists the three credentials', () => {
    expect(p.hasCredential.map((c: { name: string }) => c.name)).toEqual(['MBBS', 'NASM Certified Personal Trainer', 'Precision Nutrition Level 1']);
  });
});

describe('serviceSchema', () => {
  it('describes coaching with no offer, price or currency', () => {
    const json = JSON.stringify(serviceSchema());
    expect(json).not.toMatch(/offers|price|currency/i);
    expect((serviceSchema() as any)['@type']).toBe('Service');
  });
});

describe('settings', () => {
  it('carry nothing from the old pricing or cohorts, even when the database still has those keys', () => {
    const keys = Object.keys(settingsFromRows([{ key: 'v2_price_pkr', value: '80000' }, { key: 'doors_open', value: 'true' }, { key: 'places_left', value: '3' }]));
    expect(keys.filter((k) => /price|places|doors|start|split/i.test(k))).toEqual([]);
  });
});

describe('faqSchema', () => {
  it('contains exactly the visible questions and answers', () => {
    const f = faqSchema([{ id: '1', question: 'Do I need a gym?', answer: 'No.', group: 'x', showOnHome: true }]) as any;
    expect(f['@type']).toBe('FAQPage');
    expect(f.mainEntity).toHaveLength(1);
    expect(f.mainEntity[0].acceptedAnswer.text).toBe('No.');
  });
});

describe('businessSchema and medicalPageSchema', () => {
  it('describe the coaching business and a reviewed medical page', () => {
    expect((businessSchema(s) as any)['@type']).toBe('ProfessionalService');
    const m = medicalPageSchema({ slug: 'conditions/pcos', title: 'PCOS', description: 'd', bodyMd: '', kind: 'condition', reviewedBy: 'Dr. Abdur Rehman Khan', reviewedAt: '2026-12-01', nextReviewAt: '2027-12-01' }) as any;
    expect(m['@type']).toBe('MedicalWebPage');
    expect(m.lastReviewed).toBe('2026-12-01');
    expect(m.reviewedBy.name).toBe('Dr. Abdur Rehman Khan');
  });
});

describe('llms.txt', () => {
  it('describes Dr. ARK and links the main published pages, with nothing from the old offer', () => {
    const txt = buildLlmsTxt(s, ['method', 'about']);
    expect(txt.startsWith('# Dr. ARK')).toBe(true);
    expect(txt).toContain('Dr. Abdur Rehman Khan');
    expect(txt).toMatch(/metabolic health/i);
    expect(txt).not.toMatch(/PKR|USD|16-week|rebuild|guarantee|price/i);
    for (const p of ['method', 'about', 'results', 'faq']) expect(txt).toContain(`https://drarkfitness.com/${p}`);
  });

  it('links only the pages that are published', () => {
    const txt = buildLlmsTxt(s, ['about']);
    expect(txt).toContain('https://drarkfitness.com/about)');
    expect(txt).not.toContain('https://drarkfitness.com/method');
    expect(txt).toContain('https://drarkfitness.com/results');
  });
});

describe('search data for the identity site', () => {
  it('describes Dr. ARK by what he helps with, with no street address', () => {
    const p = personSchema(s) as Record<string, any>;
    expect(p.knowsAbout).toEqual(expect.arrayContaining(['Fat loss', 'Metabolic health', 'Insulin resistance', 'PCOS', 'Fatty liver']));
    expect(JSON.stringify(p)).not.toMatch(/Peshawar|addressLocality/);
    expect(JSON.stringify(businessSchema(s))).not.toMatch(/Peshawar|addressLocality|offers|price/i);
  });

  it('marks condition topics as a medical condition, but not GLP-1 or fat loss', () => {
    const page = (slug: string, title: string) => ({ slug, title, description: null, bodyMd: '', kind: 'topic' as const, reviewedBy: 'Dr. Abdur Rehman Khan', reviewedAt: '2026-12-02', nextReviewAt: '2027-12-02' });
    expect((medicalPageSchema(page('who-i-help/pcos', 'PCOS')) as any).about).toMatchObject({ '@type': 'MedicalCondition', name: 'PCOS' });
    expect((medicalPageSchema(page('who-i-help/glp-1', 'On GLP-1 medicines')) as any).about).toBeUndefined();
    expect((medicalPageSchema(page('who-i-help/fat-loss', 'Fat loss')) as any).about).toBeUndefined();
  });

  it('builds breadcrumbs from home to the page', () => {
    const b = breadcrumbSchema([['Who I help', '/who-i-help'], ['PCOS', '/who-i-help/pcos']]) as any;
    expect(b['@type']).toBe('BreadcrumbList');
    expect(b.itemListElement.map((i: { name: string; item: string; position: number }) => [i.position, i.name, i.item])).toEqual([
      [1, 'Home', 'https://drarkfitness.com'],
      [2, 'Who I help', 'https://drarkfitness.com/who-i-help'],
      [3, 'PCOS', 'https://drarkfitness.com/who-i-help/pcos'],
    ]);
  });
});
