import { test, expect } from '@playwright/test';
import { LEGACY, pathsFromSitemap } from '../support/legacy';

test('nothing public carries the old offer (every sitemap address, plus the AI files)', async ({ request }) => {
  const paths = pathsFromSitemap(await (await request.get('/sitemap.xml')).text());
  expect(paths.length).toBeGreaterThan(8);
  for (const path of paths) {
    const res = await request.get(path);
    expect(res.status(), path).toBeLessThan(400);
    const body = await res.text();
    expect(body.match(LEGACY)?.[0] ?? null, path).toBeNull();
  }
});

test('a visitor from Pakistan and one from the UK get the same home page', async ({ request }) => {
  const strip = (h: string) => h.replace(/nonce="[^"]*"/g, '');
  const pk = strip(await (await request.get('/', { headers: { 'x-vercel-ip-country': 'PK' } })).text());
  const gb = strip(await (await request.get('/', { headers: { 'x-vercel-ip-country': 'GB' } })).text());
  expect(pk).toBe(gb);
});
