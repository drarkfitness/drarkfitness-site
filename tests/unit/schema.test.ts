import { describe, it, expect } from 'vitest';
import { personSchema, businessSchema, serviceSchema, faqSchema, medicalPageSchema } from '@/lib/schema';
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
  it('offers the price of the region the page shows', () => {
    expect((serviceSchema(s, 'sa') as any).offers).toMatchObject({ price: 80000, priceCurrency: 'PKR' });
    expect((serviceSchema(s, 'intl') as any).offers).toMatchObject({ price: 499, priceCurrency: 'USD' });
  });
});

describe('faqSchema', () => {
  it('contains exactly the visible questions, with the price filled in', () => {
    const f = faqSchema([{ id: '1', question: 'What does it cost?', answer: '{price} for 16 weeks.', group: 'x', showOnHome: true }], 'USD 499') as any;
    expect(f['@type']).toBe('FAQPage');
    expect(f.mainEntity).toHaveLength(1);
    expect(f.mainEntity[0].acceptedAnswer.text).toBe('USD 499 for 16 weeks.');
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
  it('lists both prices with their regions and links the main pages', () => {
    const txt = buildLlmsTxt(s, ['program', 'method', 'about']);
    expect(txt.startsWith('# Dr. ARK Fitness')).toBe(true);
    expect(txt).toContain('PKR 80,000 for clients in Pakistan, India, Bangladesh, Sri Lanka and Nepal');
    expect(txt).toContain('USD 499 for clients everywhere else');
    for (const p of ['program', 'method', 'about', 'results', 'faq']) expect(txt).toContain(`https://drarkfitness.com/${p}`);
  });

  it('links only the pages that are published', () => {
    const txt = buildLlmsTxt(s, ['program']);
    expect(txt).toContain('https://drarkfitness.com/program)');
    expect(txt).not.toContain('https://drarkfitness.com/method');
    expect(txt).not.toContain('https://drarkfitness.com/conditions/pcos');
    expect(txt).toContain('https://drarkfitness.com/results');
  });
});
