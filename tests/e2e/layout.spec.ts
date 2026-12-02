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
  for (const name of ['Who I help', 'Results', 'Resources', 'About', 'Questions']) {
    await expect(header.getByRole('link', { name, exact: true }).first()).toBeAttached();
  }
});

test('no cursor glow anywhere', async ({ page }) => {
  await page.goto('/');
  await page.mouse.move(200, 200);
  await expect(page.locator('[data-cursor-glow], .cursor-glow')).toHaveCount(0);
});

test('with JavaScript off every section shows fully once scrolled to', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const el of await page.locator('[data-reveal]').all()) {
    await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await expect.poll(() => el.evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
  }
  await ctx.close();
});

test('content is fully visible under reduced motion', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  for (const el of await page.locator('[data-reveal]').all()) {
    expect(await el.evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
    expect(await el.evaluate((e) => getComputedStyle(e).transform)).toBe('none');
  }
  await ctx.close();
});

test('body text is 17px on phones and 18px on a MacBook', async ({ browser }) => {
  for (const [w, px] of [[390, '17px'], [1440, '18px']] as const) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    expect(await page.evaluate(() => getComputedStyle(document.body).fontSize)).toBe(px);
    await ctx.close();
  }
});

test('the menu and home page link only to published pages', async ({ page }) => {
  await page.goto('/');
  const nav = page.locator('nav.nav');
  await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Program' })).toHaveCount(0);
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

const BAND_TEXT = 'rgb(241, 237, 230)';

test('the header is light over the dark band from the very first paint (light mode)', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'light', viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('/', { waitUntil: 'commit' });
  await page.waitForSelector('.site-header .logo');
  expect(await page.locator('.site-header .logo').evaluate((e) => getComputedStyle(e).color)).toBe(BAND_TEXT);
  expect(await page.locator('.site-header .mobile-nav a').first().evaluate((e) => getComputedStyle(e).color)).toBe(BAND_TEXT);
  await ctx.close();
});

test('after moving to another page the header stays light while over that page\'s band', async ({ page }) => {
  await page.goto('/');
  await page.locator('nav.nav').getByRole('link', { name: 'Results' }).click();
  await page.waitForURL('**/results');
  await page.evaluate(() => window.scrollTo(0, 40));
  await page.waitForTimeout(100);
  await expect(page.locator('.site-header')).not.toHaveClass(/scrolled/);
  expect(await page.locator('.site-header .logo').evaluate((e) => getComputedStyle(e).color)).toBe(BAND_TEXT);
});

test('with JavaScript off the header sits above the band, never on top of it', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'light' });
  const page = await ctx.newPage();
  await page.goto('/');
  const header = await page.locator('.site-header').boundingBox();
  const band = await page.locator('main > .band').first().boundingBox();
  expect(band!.y).toBeGreaterThanOrEqual(header!.y + header!.height - 1);
  await ctx.close();
});
