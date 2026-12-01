import { test, expect, type Browser } from '@playwright/test';

async function open(browser: Browser, path: string, fixture = 'default', js = false) {
  const ctx = await browser.newContext({ javaScriptEnabled: js, extraHTTPHeaders: { 'x-fixture': fixture, 'x-vercel-ip-country': 'GB' } });
  const page = await ctx.newPage();
  const res = await page.goto(path);
  return { page, ctx, res };
}

test('program page has the guarantee rules, an anchor for them, and one price', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/program');
  await expect(page.locator('#guarantee')).toHaveCount(1);
  await expect(page.locator('main')).toContainText('Follow at least 80% of your plan for 16 weeks');
  await expect(page.locator('main [data-price]')).toHaveText('USD 499');
  await expect(page.locator('main')).not.toContainText('PKR');
  await expect(page.locator('main')).not.toContainText('{#guarantee}');
  await expect(page.locator('main a[data-variant="primary"][href*="wa.me"]').last()).toBeAttached();
  await ctx.close();
});

test('about page shows the story and credentials', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/about');
  await expect(page.locator('h1')).toHaveText('About Dr. ARK');
  await expect(page.locator('main')).toContainText('PMDC 829867-03-M');
  await ctx.close();
});

test('results lists only consented results and filters by goal', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/results');
  await expect(page.locator('main')).toContainText('Client A');
  await expect(page.locator('main')).toContainText('Client B');
  await expect(page.locator('main')).not.toContainText('No Consent');
  await page.goto('/results?goal=blood_sugar');
  await expect(page.locator('main .result-card')).toHaveCount(1);
  await expect(page.locator('main')).toContainText('Client A');
  await ctx.close();
});

test('results page with no results says so calmly', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/results', 'empty');
  await expect(page.locator('main')).toContainText('Client results will appear here');
  await ctx.close();
});

test('FAQ page groups questions in the agreed order and hides old questions', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/faq');
  const groups = await page.locator('main h2').allTextContents();
  expect(groups).toEqual(['The program', 'Food', 'Training', 'Medical', 'Price and payment', 'Living abroad']);
  await expect(page.locator('main')).not.toContainText('Trainerize');
  await expect(page.locator('main')).toContainText('USD 499 for 16 weeks');
  await ctx.close();
});

test('a page that is not published returns 404', async ({ browser }) => {
  const { ctx, res } = await open(browser, '/about', 'empty');
  expect(res?.status()).toBe(404);
  await ctx.close();
});

test('terms match the guarantee and drop the old 7-day refund', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/terms');
  const main = page.locator('main');
  await expect(main).toContainText('Follow at least 80% of your plan for 16 weeks');
  await expect(main).toContainText('Claims are made in the 7 days after week 16');
  await expect(main).toContainText('There is no refund for any other reason');
  await expect(main).not.toContainText('PKR 10,000');
  await expect(main).not.toContainText('PKR 70,000');
  await ctx.close();
});

test('privacy explains page tracking and country detection, with no old tools', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/privacy');
  const main = page.locator('main');
  await expect(main).toContainText('which page you came from');
  await expect(main).toContainText('Vercel');
  await expect(main).toContainText('ARK OS');
  await expect(main).not.toContainText('ipapi');
  await expect(main).not.toContainText('Trainerize');
  await ctx.close();
});

test('the results page keeps a simple grid on phones, not a swipe row', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('/results');
  await expect(page.locator('.results-grid')).toHaveCount(1);
  await expect(page.locator('.results-row')).toHaveCount(0);
  await ctx.close();
});

for (const path of ['/results', '/faq', '/tools', '/tools/bmi', '/resources', '/privacy', '/terms', '/program', '/about', '/conditions/pcos']) {
  test(`${path} opens with the dark page header holding its only h1`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('[data-page-header] h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
  });
}

test('the about and results pages serve photos resized', async ({ page }) => {
  for (const path of ['/about', '/results']) {
    await page.goto(path);
    for (const img of await page.locator('main img:not([src*="ytimg.com"])').all()) expect(await img.getAttribute('srcset')).toContain('/_next/image');
  }
});
