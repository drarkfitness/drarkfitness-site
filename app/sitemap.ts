import type { MetadataRoute } from 'next';
import { getPublishedSlugs } from '@/lib/data';
import { SITE_URL } from '@/lib/seo';
import { isLive } from '@/lib/site';

const FIXED = ['', '/results', '/faq', '/tools', '/tools/tdee', '/tools/bmr', '/tools/protein', '/tools/bmi', '/tools/waist-to-height', '/resources', '/work-with-dr-ark', '/contact', '/privacy', '/terms'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getPublishedSlugs().catch(() => [] as string[]);
  // Only slugs that are real pages: the hub's own intro row and the contact text are not separate addresses.
  const pages = slugs.filter((s) => s !== 'who-i-help' && s !== 'contact').map((s) => `/${s}`);
  const hub = isLive('/who-i-help', slugs) ? ['/who-i-help'] : [];
  const paths = [...new Set([...FIXED, ...hub, ...pages])];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 }));
}
