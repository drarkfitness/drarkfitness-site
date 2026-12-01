import { test, expect } from '@playwright/test';

test('theme follows the device on first visit (dark)', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'dark' });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await ctx.close();
});

test('theme follows the device on first visit (light)', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'light' });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await ctx.close();
});

test('toggle persists in a cookie, not localStorage', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'light' });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.getByRole('button', { name: /dark mode|light mode/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const cookies = await ctx.cookies();
  expect(cookies.some((c) => c.name === 'theme' && c.value === 'dark')).toBe(true);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  await ctx.close();
});

test('no floating WhatsApp button', async ({ page }) => {
  await page.goto('/');
  const floating = await page.evaluate(() =>
    [...document.querySelectorAll('a[href*="wa.me"]')].filter((a) => {
      let el: Element | null = a;
      while (el) {
        if (getComputedStyle(el).position === 'fixed') return true;
        el = el.parentElement;
      }
      return false;
    }).length,
  );
  expect(floating).toBe(0);
});

test('header has the WhatsApp link and the main nav', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('header');
  await expect(header.locator('a[href*="wa.me"]')).toHaveCount(1);
  for (const name of ['Program', 'Results', 'About', 'Free tools', 'Questions']) {
    await expect(header.getByRole('link', { name, exact: true }).first()).toBeAttached();
  }
});

test('cursor glow is off for reduced motion', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.mouse.move(200, 200);
  await expect(page.locator('[data-cursor-glow]')).toHaveCount(0);
  await ctx.close();
});

test('cursor glow is on for a desktop mouse', async ({ page }) => {
  await page.goto('/');
  await page.mouse.move(200, 200);
  await expect(page.locator('[data-cursor-glow]')).toHaveCount(1);
});

test('the menu and home page link only to published pages', async ({ page }) => {
  await page.goto('/');
  const nav = page.locator('nav.nav');
  await expect(nav.getByRole('link', { name: 'Program' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Method' })).toHaveCount(0);
  await expect(page.locator('a[href="/method"]')).toHaveCount(0);
});

test('with nothing published, no link leads to a missing page', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-fixture': 'empty' } });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const href of ['/program', '/program#guarantee', '/about', '/method']) await expect(page.locator(`a[href="${href}"]`)).toHaveCount(0);
  await expect(page.locator('nav.nav').getByRole('link', { name: 'Results' })).toBeVisible();
  await ctx.close();
});
