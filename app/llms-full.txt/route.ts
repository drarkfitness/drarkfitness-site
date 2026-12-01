import { getFaqs, getPage, getSettings } from '@/lib/data';
import { buildLlmsFullTxt } from '@/lib/llms';
import type { Page } from '@/lib/types';

export const revalidate = 3600;

const SLUGS = ['program', 'method', 'about', 'conditions/insulin-resistance', 'conditions/prediabetes', 'conditions/pcos', 'conditions/fatty-liver', 'glp-1'];

export async function GET() {
  const [settings, faqs, ...pages] = await Promise.all([getSettings(), getFaqs(), ...SLUGS.map((s) => getPage(s))]);
  const text = buildLlmsFullTxt(settings, pages.filter((p): p is Page => p !== null), faqs);
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
