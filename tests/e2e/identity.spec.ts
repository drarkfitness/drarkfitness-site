import { test, expect, type Browser } from '@playwright/test';

async function open(browser: Browser, path: string, fixture = 'default') {
  const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-fixture': fixture } });
  const page = await ctx.newPage();
  const res = await page.goto(path);
  return { page, ctx, res };
}

test('old addresses forward permanently to the new pages', async ({ request }) => {
  const cases: [string, string][] = [
    ['/program', '/work-with-dr-ark'],
    ['/conditions/prediabetes', '/who-i-help/prediabetes-type-2'],
    ['/conditions/pcos', '/who-i-help/pcos'],
    ['/glp-1', '/who-i-help/glp-1'],
  ];
  for (const [from, to] of cases) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(new URL(res.headers()['location'], 'http://x').pathname, from).toBe(to);
  }
});

test('a published topic shows its review stamp, a related tool and ends with one WhatsApp invitation', async ({ browser }) => {
  const { page, ctx, res } = await open(browser, '/who-i-help/pcos');
  expect(res?.status()).toBe(200);
  await expect(page.locator('[data-review-stamp]')).toContainText('Reviewed by Dr. Abdur Rehman Khan');
  const end = page.locator('[data-page-end]');
  await expect(end).toContainText('Want help applying this to your own situation?');
  await expect(end.locator('a[href^="/tools/"]')).toHaveCount(1);
  await expect(page.locator('main a[data-variant="primary"]')).toHaveCount(1);
  await ctx.close();
});

test('an unpublished or unknown topic is not public and nothing links to it', async ({ browser }) => {
  for (const path of ['/who-i-help/fat-loss', '/who-i-help/not-a-topic']) {
    const { ctx, res } = await open(browser, path);
    expect(res?.status(), path).toBe(404);
    await ctx.close();
  }
  const { page, ctx } = await open(browser, '/who-i-help');
  await expect(page.locator('a[href="/who-i-help/fat-loss"]')).toHaveCount(0);
  await expect(page.locator('main a[href="/who-i-help/pcos"]')).toHaveCount(1);
  await ctx.close();
});

test('work with Dr. ARK explains coaching and offers WhatsApp', async ({ browser }) => {
  const { page, ctx, res } = await open(browser, '/work-with-dr-ark');
  expect(res?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveText('Work with Dr. ARK');
  await expect(page.locator('main')).toContainText('Who it is not for');
  await expect(page.locator('main a[data-variant="primary"][href*="wa.me"]')).toHaveCount(1);
  await ctx.close();
});

test('contact puts WhatsApp first, Instagram second, and no street address', async ({ browser }) => {
  for (const fixture of ['default', 'empty']) {
    const { page, ctx, res } = await open(browser, '/contact', fixture);
    expect(res?.status(), fixture).toBe(200);
    await expect(page.locator('main a[data-variant="primary"][href*="wa.me"]')).toHaveCount(1);
    await expect(page.locator('main')).toContainText('Online coaching for South Asians in Pakistan and abroad');
    await expect(page.locator('main')).not.toContainText(/Peshawar|\bstreet\b|\broad\b/i);
    await ctx.close();
  }
  const { page, ctx } = await open(browser, '/contact');
  await expect(page.locator('main a[href*="instagram.com"]')).toHaveCount(1);
  await ctx.close();
});

test('topic pages carry breadcrumbs and a reviewed medical page in their search data', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/who-i-help/pcos');
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
  const crumbs = ld.find((d) => d['@type'] === 'BreadcrumbList');
  expect(crumbs.itemListElement.map((i: { name: string }) => i.name)).toEqual(['Home', 'Who I help', 'PCOS']);
  expect(ld.find((d) => d['@type'] === 'MedicalWebPage')?.reviewedBy?.name).toBe('Dr. Abdur Rehman Khan');
  await ctx.close();
});

test('the legacy guard covers the new pages through the sitemap', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  for (const p of ['/who-i-help', '/who-i-help/pcos', '/work-with-dr-ark', '/contact', '/resources']) expect(xml).toContain(`https://drarkfitness.com${p}<`);
});

test('work with Dr. ARK always opens, even before its text is published (old /program links land there)', async ({ browser }) => {
  const { page, ctx, res } = await open(browser, '/work-with-dr-ark', 'empty');
  expect(res?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveText('Work with Dr. ARK');
  await expect(page.locator('main a[data-variant="primary"][href*="wa.me"]')).toHaveCount(1);
  await ctx.close();
});

test('the footer links to Work with Dr. ARK and Contact', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/', 'empty');
  await expect(page.locator('footer a[href="/work-with-dr-ark"]')).toHaveCount(1);
  await expect(page.locator('footer a[href="/contact"]')).toHaveCount(1);
  await ctx.close();
});
