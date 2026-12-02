import { getFaqs, getPage, getSettings } from '@/lib/data';
import { buildLlmsFullTxt } from '@/lib/llms';
import type { Page } from '@/lib/types';
import { TOPICS } from '@/lib/topics';

export const revalidate = 3600;

const SLUGS = ['about', 'method', 'work-with-dr-ark', ...TOPICS.map((t) => `who-i-help/${t.slug}`)];

export async function GET() {
  const [settings, faqs, ...pages] = await Promise.all([getSettings(), getFaqs(), ...SLUGS.map((s) => getPage(s))]);
  const text = buildLlmsFullTxt(settings, pages.filter((p): p is Page => p !== null), faqs);
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
