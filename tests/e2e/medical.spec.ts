import { test, expect, type Browser } from '@playwright/test';

async function open(browser: Browser, path: string, fixture = 'default') {
  const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-fixture': fixture } });
  const page = await ctx.newPage();
  const res = await page.goto(path);
  return { page, ctx, res };
}

test('a condition page that is published shows the review stamp with both dates', async ({ browser }) => {
  const { page, ctx, res } = await open(browser, '/conditions/pcos');
  expect(res?.status()).toBe(200);
  const stamp = page.locator('[data-review-stamp]');
  await expect(stamp).toContainText('Reviewed by Dr. Abdur Rehman Khan');
  await expect(stamp).toContainText('Last reviewed 1 December 2026');
  await expect(stamp).toContainText('Next review 1 December 2027');
  await ctx.close();
});

test('educational pages end with the soft WhatsApp line, not a big button, and never link an unpublished page', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/conditions/pcos');
  const end = page.locator('[data-page-end]');
  await expect(end.locator('a[href="/method"]')).toHaveCount(0);
  await expect(end).toContainText("If you'd like to discuss whether this approach suits you, you can message Dr. ARK on WhatsApp.");
  await expect(page.locator('main a[data-variant="primary"]')).toHaveCount(0);
  await ctx.close();
});

test('a page waiting for review is not public', async ({ browser }) => {
  const { ctx, res } = await open(browser, '/method');
  expect(res?.status()).toBe(404);
  await ctx.close();
});

test('unknown and unpublished condition pages return 404', async ({ browser }) => {
  for (const path of ['/conditions/not-a-condition', '/conditions/fatty-liver', '/glp-1']) {
    const { ctx, res } = await open(browser, path);
    expect(res?.status(), path).toBe(404);
    await ctx.close();
  }
});
