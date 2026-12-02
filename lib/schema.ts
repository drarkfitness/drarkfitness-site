import { SITE_NAME, SITE_URL } from './seo';
import type { Faq, Page, Settings } from './types';

const PERSON_ID = `${SITE_URL}/#dr-ark`;
const ORG_ID = `${SITE_URL}/#business`;
const ctx = { '@context': 'https://schema.org' };

const links = (s: Settings) => Object.values(s.links).filter((l): l is string => Boolean(l));

const credential = (name: string, category: string) => ({ '@type': 'EducationalOccupationalCredential', name, credentialCategory: category });

export function personSchema(s: Settings) {
  return {
    ...ctx,
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Dr. Abdur Rehman Khan',
    alternateName: 'Dr. ARK',
    jobTitle: 'Doctor and metabolic health coach',
    url: `${SITE_URL}/about`,
    image: s.photoHero ?? undefined,
    identifier: { '@type': 'PropertyValue', propertyID: 'PMDC', value: '829867-03-M' },
    hasCredential: [
      credential('MBBS', 'degree'),
      credential('NASM Certified Personal Trainer', 'certification'),
      credential('Precision Nutrition Level 1', 'certification'),
    ],
    knowsAbout: ['Insulin resistance', 'Prediabetes', 'Type 2 diabetes', 'PCOS', 'Fatty liver', 'Fat loss', 'Strength training', 'Nutrition'],
    address: { '@type': 'PostalAddress', addressLocality: 'Peshawar', addressCountry: 'PK' },
    worksFor: { '@id': ORG_ID },
    sameAs: links(s),
  };
}

export function businessSchema(s: Settings) {
  return {
    ...ctx,
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: SITE_NAME,
    description: 'Doctor-led lifestyle coaching for insulin resistance, prediabetes, PCOS and fatty liver, online for clients in Pakistan and abroad.',
    url: SITE_URL,
    founder: { '@id': PERSON_ID },
    address: { '@type': 'PostalAddress', addressLocality: 'Peshawar', addressCountry: 'PK' },
    areaServed: 'Worldwide',
    email: s.email ?? undefined,
    sameAs: links(s),
  };
}

export function serviceSchema() {
  return {
    ...ctx,
    '@type': 'Service',
    name: 'Doctor-led metabolic health and fat-loss coaching',
    serviceType: 'Lifestyle coaching',
    description: 'One-to-one coaching on food, activity, sleep and habits, built around each person\'s health, reports and daily life, alongside their own doctor. Online for South Asians in Pakistan and abroad.',
    provider: { '@id': ORG_ID },
    url: `${SITE_URL}/work-with-dr-ark`,
    areaServed: 'Worldwide',
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    ...ctx,
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function medicalPageSchema(p: Page) {
  return {
    ...ctx,
    '@type': 'MedicalWebPage',
    name: p.title,
    description: p.description ?? undefined,
    url: `${SITE_URL}/${p.slug}`,
    lastReviewed: p.reviewedAt ?? undefined,
    reviewedBy: { '@type': 'Person', '@id': PERSON_ID, name: p.reviewedBy ?? 'Dr. Abdur Rehman Khan' },
    author: { '@id': PERSON_ID },
    ...(p.kind === 'condition' ? { about: { '@type': 'MedicalCondition', name: p.title } } : {}),
  };
}
