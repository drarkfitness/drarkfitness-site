import { SITE_URL } from './seo';
import { isLive } from './site';
import type { Faq, Page, Settings } from './types';

const PAGES: [string, string, string][] = [
  ['method', 'How I work', 'assess, plan, implement, review, adjust'],
  ['about', 'About Dr. ARK', 'credentials and story'],
  ['results', 'Client results', 'published with written consent'],
  ['faq', 'Questions', 'coaching, food, training, medicines, living abroad'],
  ['conditions/insulin-resistance', 'Insulin resistance', ''],
  ['conditions/prediabetes', 'Prediabetes and type 2 diabetes', ''],
  ['conditions/pcos', 'PCOS', ''],
  ['conditions/fatty-liver', 'Fatty liver', ''],
  ['glp-1', 'On Mounjaro or Ozempic', ''],
  ['tools', 'Free calculators', 'TDEE, BMR, protein, BMI with South Asian limits, waist-to-height'],
];

export function buildLlmsTxt(s: Settings, published: readonly string[]): string {
  return `# Dr. ARK

> Dr. Abdur Rehman Khan (Dr. ARK): MBBS, PMDC 829867-03-M, NASM Certified Personal Trainer, Precision Nutrition Level 1. Doctor-led metabolic health and fat-loss coaching for South Asians, online in Pakistan and abroad.

- Who he helps: adults working on fat loss, metabolic health, insulin resistance, prediabetes and type 2 diabetes, PCOS, fatty liver, and people taking GLP-1 medicines prescribed by their own doctor.
- How he works: assess, plan, implement, review, adjust. Food, activity, strength training, sleep and habits, built around each person's health, reports and daily life.
- Boundaries: lifestyle coaching alongside the client's own doctor. No diagnosis, no prescribing, no emergency care.
- Coaching is paid. The right option is discussed after a first conversation on WhatsApp.
- Contact: WhatsApp +${s.whatsapp}.

## Pages

${PAGES.filter(([slug]) => isLive(`/${slug}`, published)).map(([slug, title, note]) => `- [${title}](${SITE_URL}/${slug})${note ? `: ${note}` : ''}`).join('\n')}

## Optional

- [Full text of the main pages](${SITE_URL}/llms-full.txt)
`;
}

export function buildLlmsFullTxt(s: Settings, pages: Page[], faqs: Faq[]): string {
  const body = pages.map((p) => `# ${p.title}\n\nSource: ${SITE_URL}/${p.slug}\n\n${p.bodyMd.replace(/\s*\{#[a-z0-9-]+\}/g, '').trim()}`).join('\n\n---\n\n');
  const qa = faqs.map((f) => `## ${f.question}\n\n${f.answer}`).join('\n\n');
  return `${buildLlmsTxt(s, pages.map((p) => p.slug))}\n---\n\n${body}\n\n---\n\n# Questions\n\n${qa}\n`;
}
