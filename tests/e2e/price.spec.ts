import { test, expect } from '@playwright/test';

const priceOf = async (page: import('@playwright/test').Page) => (await page.locator('[data-price]').first().textContent())?.trim();

test('Pakistan sees rupees only', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-vercel-ip-country': 'PK' } });
  const page = await ctx.newPage();
  await page.goto('/');
  expect(await priceOf(page)).toBe('PKR 80,000');
  await expect(page.locator('body')).not.toContainText('USD');
  await ctx.close();
});

test('UK sees dollars only', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-vercel-ip-country': 'GB' } });
  const page = await ctx.newPage();
  await page.goto('/');
  expect(await priceOf(page)).toBe('USD 499');
  await expect(page.locator('body')).not.toContainText('PKR');
  await ctx.close();
});

test('no country header falls back to dollars', async ({ page }) => {
  await page.goto('/');
  expect(await priceOf(page)).toBe('USD 499');
});

test('?currency=pkr overrides and sticks via cookie', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-vercel-ip-country': 'GB' } });
  const page = await ctx.newPage();
  await page.goto('/?currency=pkr');
  expect(await priceOf(page)).toBe('PKR 80,000');
  await page.goto('/');
  expect(await priceOf(page)).toBe('PKR 80,000');
  await ctx.close();
});

test('region prefixes are not public URLs', async ({ page }) => {
  const res = await page.goto('/intl');
  expect(new URL(page.url()).pathname).toBe('/');
  expect(res?.status()).toBe(200);
});
