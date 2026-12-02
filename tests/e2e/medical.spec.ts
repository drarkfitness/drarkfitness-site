import { test, expect, type Browser } from '@playwright/test';

async function open(browser: Browser, path: string, fixture = 'default') {
  const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-fixture': fixture } });
  const page = await ctx.newPage();
  const res = await page.goto(path);
  return { page, ctx, res };
}

test('a topic page that is published shows the review stamp with both dates', async ({ browser }) => {
  const { page, ctx, res } = await open(browser, '/who-i-help/pcos');
  expect(res?.status()).toBe(200);
  const stamp = page.locator('[data-review-stamp]');
  await expect(stamp).toContainText('Reviewed by Dr. Abdur Rehman Khan');
  await expect(stamp).toContainText('Last reviewed 1 December 2026');
  await expect(stamp).toContainText('Next review 1 December 2027');
  await ctx.close();
});

test('a page waiting for review is not public', async ({ browser }) => {
  const { ctx, res } = await open(browser, '/method');
  expect(res?.status()).toBe(404);
  await ctx.close();
});

test('unknown and unpublished topic pages return 404', async ({ browser }) => {
  for (const path of ['/who-i-help/not-a-topic', '/who-i-help/fatty-liver', '/who-i-help/glp-1']) {
    const { ctx, res } = await open(browser, path);
    expect(res?.status(), path).toBe(404);
    await ctx.close();
  }
});
