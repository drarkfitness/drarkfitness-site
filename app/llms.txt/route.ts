import { getSettings } from '@/lib/data';
import { buildLlmsTxt } from '@/lib/llms';

export const revalidate = 3600;

export async function GET() {
  return new Response(buildLlmsTxt(await getSettings()), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
