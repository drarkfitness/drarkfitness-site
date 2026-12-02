import { test, expect, type Browser } from '@playwright/test';

async function open(browser: Browser, path: string, fixture = 'default', js = false) {
  const ctx = await browser.newContext({ javaScriptEnabled: js, extraHTTPHeaders: { 'x-fixture': fixture, 'x-vercel-ip-country': 'GB' } });
  const page = await ctx.newPage();
  const res = await page.goto(path);
  return { page, ctx, res };
}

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
  expect(groups).toEqual(['Coaching', 'Food', 'Training', 'Medical', 'Living abroad']);
  await expect(page.locator('main')).not.toContainText('Trainerize');
  await expect(page.locator('main')).not.toContainText(/PKR|USD|\{price\}/);
  await ctx.close();
});

test('a page that is not published returns 404', async ({ browser }) => {
  const { ctx, res } = await open(browser, '/about', 'empty');
  expect(res?.status()).toBe(404);
  await ctx.close();
});

test('terms say each coaching option is set out in writing before payment, with no public price or guarantee', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/terms');
  const main = page.locator('main');
  await expect(main).toContainText('Before you pay, you receive the details of your coaching option in writing');
  await expect(main).not.toContainText(/PKR|USD|guarantee|16 weeks/);
  await ctx.close();
});

test('privacy explains page tracking, with no country use for prices and no old tools', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/privacy');
  const main = page.locator('main');
  await expect(main).toContainText('which page you came from');
  await expect(main).toContainText('Vercel');
  await expect(main).toContainText('ARK OS');
  await expect(main).not.toContainText('ipapi');
  await expect(main).not.toContainText(/price for your region|currency/i);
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

for (const path of ['/results', '/faq', '/tools', '/tools/bmi', '/resources', '/privacy', '/terms', '/about', '/who-i-help/pcos']) {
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
