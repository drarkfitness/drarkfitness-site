import { test, expect } from '@playwright/test';

const PAGES = ['/', '/program', '/about', '/results', '/faq', '/privacy', '/terms'];

for (const path of PAGES) {
  test(`${path} has one h1, a canonical link and a link-preview image`, async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-fixture': 'default' } });
    const page = await ctx.newPage();
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://drarkfitness.com${path === '/' ? '' : path}`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og\.png$/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
    await ctx.close();
  });
}

test('robots.txt welcomes search and AI crawlers and blocks admin and API', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text();
  for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) expect(txt).toContain(`User-Agent: ${bot}`);
  expect(txt).toContain('Disallow: /admin.html');
  expect(txt).toContain('Disallow: /api/');
  expect(txt).toContain('Sitemap: https://drarkfitness.com/sitemap.xml');
});

test('sitemap lists published pages only, without region prefixes', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml', { headers: { 'x-fixture': 'default' } })).text();
  expect(xml).toContain('<loc>https://drarkfitness.com/program</loc>');
  expect(xml).toContain('<loc>https://drarkfitness.com/conditions/pcos</loc>');
  expect(xml).not.toContain('/method<');
  expect(xml).not.toMatch(/\/(sa|intl)(\/|<)/);
});

const ldTypes = async (page: import('@playwright/test').Page) =>
  (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t)['@type']);

test('structured data: person and business on home, service on program, FAQ page on questions, medical page on conditions', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-fixture': 'default' } });
  const page = await ctx.newPage();
  await page.goto('/');
  expect(await ldTypes(page)).toEqual(expect.arrayContaining(['Person', 'ProfessionalService']));
  await page.goto('/program');
  expect(await ldTypes(page)).toContain('Service');
  await page.goto('/faq');
  expect(await ldTypes(page)).toContain('FAQPage');
  await page.goto('/conditions/pcos');
  expect(await ldTypes(page)).toContain('MedicalWebPage');
  await ctx.close();
});

test('llms.txt and llms-full.txt are served as plain text', async ({ request }) => {
  const short = await request.get('/llms.txt', { headers: { 'x-fixture': 'default' } });
  expect(short.headers()['content-type']).toContain('text/plain');
  expect(await short.text()).toContain('USD 499 for clients everywhere else');
  const full = await (await request.get('/llms-full.txt', { headers: { 'x-fixture': 'default' } })).text();
  expect(full).toContain('# The 16-Week Rebuild');
  expect(full).toContain('Follow at least 80% of your plan for 16 weeks');
  expect(full).not.toContain('{#guarantee}');
});
