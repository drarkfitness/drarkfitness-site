import { test, expect, type Browser } from '@playwright/test';

async function open(browser: Browser, path: string, fixture: string) {
  const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-fixture': fixture } });
  const page = await ctx.newPage();
  await page.goto(path);
  return { page, ctx };
}

test('with no published resources the page says guides are coming, and home still links the resources page (it always has the tools)', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/resources', 'empty');
  await expect(page.locator('main')).toContainText('New guides are being prepared.');
  await page.goto('/');
  await expect(page.locator('[data-section="resources"] a[href="/resources"]')).toHaveCount(1);
  await ctx.close();
});

test('published resources show title, description and a download button; drafts stay hidden', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/resources', 'default');
  const item = page.locator('[data-resource]').first();
  await expect(item).toContainText('Desi portion guide');
  await expect(item).toContainText('How much roti, rice and salan fits your plan.');
  await expect(item.getByRole('link', { name: /Download/ })).toHaveAttribute('href', 'https://example.com/portion.pdf');
  await expect(page.locator('main')).not.toContainText('Draft resource');
  await page.goto('/');
  await expect(page.locator('[data-section="resources"] a[href="/resources"]')).toHaveCount(1);
  await ctx.close();
});

test('resources come in three sections: tools, PDFs and checklists, and recommended', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/resources', 'default');
  expect(await page.locator('main h2').allTextContents()).toEqual(['Tools', 'PDFs and checklists', 'Recommended']);
  await expect(page.locator('[data-section="recommended"]')).toContainText('Physical activity guidelines');
  await expect(page.locator('[data-section="tools"] a[href="/tools/bmi"]')).toHaveCount(1);
  await ctx.close();
});

test('empty sections are hidden, but the tools always show', async ({ browser }) => {
  const { page, ctx } = await open(browser, '/resources', 'empty');
  expect(await page.locator('main h2').allTextContents()).toEqual(['Tools']);
  await ctx.close();
});
