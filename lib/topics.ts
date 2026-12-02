import type { ToolSlug } from './tool-pages';

/** The people Dr. ARK helps. Each topic has one authoritative page at /who-i-help/<slug>, text from the content table. */
export const TOPICS: readonly { slug: string; title: string; tool: ToolSlug }[] = [
  { slug: 'fat-loss', title: 'Fat loss', tool: 'tdee' },
  { slug: 'metabolic-health', title: 'Metabolic health', tool: 'waist-to-height' },
  { slug: 'insulin-resistance', title: 'Insulin resistance', tool: 'waist-to-height' },
  { slug: 'prediabetes-type-2', title: 'Prediabetes and type 2 diabetes', tool: 'bmi' },
  { slug: 'pcos', title: 'PCOS', tool: 'protein' },
  { slug: 'fatty-liver', title: 'Fatty liver', tool: 'waist-to-height' },
  { slug: 'glp-1', title: 'On GLP-1 medicines', tool: 'protein' },
];

export const topicBySlug = (slug: string) => TOPICS.find((t) => t.slug === slug);

/** The page each kind of educational page points to before its closing invitation. */
export const RELATED: Record<'topic' | 'method', { href: string; label: string }> = {
  topic: { href: '/method', label: 'How I work' },
  method: { href: '/work-with-dr-ark', label: 'Work with Dr. ARK' },
};
