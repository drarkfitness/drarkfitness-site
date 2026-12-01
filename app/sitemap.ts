import type { MetadataRoute } from 'next';
import { getPublishedSlugs } from '@/lib/data';
import { SITE_URL } from '@/lib/seo';

const FIXED = ['', '/results', '/faq', '/tools', '/tools/tdee', '/tools/bmr', '/tools/protein', '/tools/bmi', '/tools/waist-to-height', '/resources', '/privacy', '/terms'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getPublishedSlugs().catch(() => [] as string[]);
  const paths = [...new Set([...FIXED, ...slugs.map((s) => `/${s}`)])];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 }));
}
