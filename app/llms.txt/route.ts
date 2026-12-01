import { getPublishedSlugs, getSettings } from '@/lib/data';
import { buildLlmsTxt } from '@/lib/llms';

export const revalidate = 3600;

export async function GET() {
  const [settings, published] = await Promise.all([getSettings(), getPublishedSlugs()]);
  return new Response(buildLlmsTxt(settings, published), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
