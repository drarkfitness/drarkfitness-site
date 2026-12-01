import { formatPrice } from './region';
import { SITE_URL } from './seo';
import { fillPrice } from './format';
import { isLive } from './site';
import type { Faq, Page, Settings } from './types';

const PAGES: [string, string, string][] = [
  ['program', 'The 16-Week Rebuild', 'what is included, who it is for, price and the guarantee'],
  ['method', 'The ARK Method', 'lifestyle medicine for insulin resistance, and the weekly coaching loop'],
  ['about', 'About Dr. ARK', 'credentials and story'],
  ['results', 'Client results', 'published with written consent'],
  ['faq', 'Questions', 'food, training, medicines, price, living abroad'],
  ['conditions/insulin-resistance', 'Insulin resistance', ''],
  ['conditions/prediabetes', 'Prediabetes and type 2 diabetes', ''],
  ['conditions/pcos', 'PCOS', ''],
  ['conditions/fatty-liver', 'Fatty liver', ''],
  ['glp-1', 'On Mounjaro or Ozempic', ''],
  ['tools', 'Free calculators', 'TDEE, BMR, protein, BMI with South Asian limits, waist-to-height'],
];

export function buildLlmsTxt(s: Settings, published: readonly string[]): string {
  const pk = formatPrice('sa', s).full;
  const us = formatPrice('intl', s).full;
  return `# Dr. ARK Fitness

> Doctor-led lifestyle coaching for insulin resistance, prediabetes, type 2 diabetes, PCOS and fatty liver, run by Dr. Abdur Rehman Khan (Dr. ARK), MBBS, PMDC 829867-03-M, NASM Certified Personal Trainer, Precision Nutrition Level 1, in Peshawar, Pakistan. Coaching is online for clients in Pakistan and abroad.

- Program: The 16-Week Rebuild. A metabolic assessment and blood report review by a doctor, a food plan built on desi food, strength training three times a week, daily tracking in the ARK OS app, a weekly review with a voice note, WhatsApp six days a week and a monthly video call. 8 places per cohort.
- Price: ${pk} for clients in Pakistan, India, Bangladesh, Sri Lanka and Nepal; ${us} for clients everywhere else. Two-payment option. The website shows each visitor one price based on their country.
- Guarantee: follow at least 80% of the plan for 16 weeks; if the goal agreed at the start is not reached, the full fee is refunded.
- Approach: lifestyle medicine (food, activity, sleep, habits) alongside the client's own doctor, who keeps their prescriptions. No crash diets, no supplements, no prescribing.
- Contact: WhatsApp +${s.whatsapp}${s.email ? `, email ${s.email}` : ''}.

## Pages

${PAGES.filter(([slug]) => isLive(`/${slug}`, published)).map(([slug, title, note]) => `- [${title}](${SITE_URL}/${slug})${note ? `: ${note}` : ''}`).join('\n')}

## Optional

- [Full text of the main pages](${SITE_URL}/llms-full.txt)
`;
}

export function buildLlmsFullTxt(s: Settings, pages: Page[], faqs: Faq[]): string {
  const price = formatPrice('intl', s).full;
  const body = pages.map((p) => `# ${p.title}\n\nSource: ${SITE_URL}/${p.slug}\n\n${p.bodyMd.replace(/\s*\{#[a-z0-9-]+\}/g, '').trim()}`).join('\n\n---\n\n');
  const qa = faqs.map((f) => `## ${fillPrice(f.question, price)}\n\n${fillPrice(f.answer, price)}`).join('\n\n');
  return `${buildLlmsTxt(s, pages.map((p) => p.slug))}\n---\n\n${body}\n\n---\n\n# Questions\n\nPrices in answers are shown in USD; clients in South Asia pay ${formatPrice('sa', s).full}.\n\n${qa}\n`;
}
