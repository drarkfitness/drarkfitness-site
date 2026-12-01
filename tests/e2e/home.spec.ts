import { test, expect, type Browser } from '@playwright/test';

async function rawHtml(browser: Browser, fixture = 'default', country = 'GB') {
  const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-fixture': fixture, 'x-vercel-ip-country': country } });
  const page = await ctx.newPage();
  await page.goto('/');
  return { page, ctx };
}

const ORDER = ['hero', 'results', 'why', 'who', 'how', 'include', 'guarantee', 'price', 'faq', 'tools', 'ai'];

test('raw HTML holds the headline, identity line, price and every home FAQ answer', async ({ browser }) => {
  const { page, ctx } = await rawHtml(browser);
  const html = await page.content();
  expect(html).toContain('Bring your sugar down');
  expect(html).toContain('Doctor-led metabolic health coaching for South Asians');
  await expect(page.locator('[data-section="price"] [data-price]')).toHaveText('USD 499');
  for (const answer of ['Rice and roti did not make you gain weight', 'Your own doctor keeps your prescriptions', 'USD 499 for 16 weeks']) {
    expect(html).toContain(answer);
  }
  expect(html).not.toContain('{price}');
  await ctx.close();
});

test('sections appear in the agreed order', async ({ browser }) => {
  const { page, ctx } = await rawHtml(browser);
  const order = await page.locator('main [data-section]').evaluateAll((els) => els.map((e) => e.getAttribute('data-section')));
  expect(order).toEqual(ORDER);
  await ctx.close();
});

test('with no results, no FAQs and doors closed: no results section, no placeholders, waiting list', async ({ browser }) => {
  const { page, ctx } = await rawHtml(browser, 'empty');
  await expect(page.locator('[data-section="results"]')).toHaveCount(0);
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/\[[^\]]*\]/);
  expect(text).not.toContain('undefined');
  const price = page.locator('[data-section="price"]');
  await expect(price).toContainText('Join the waiting list');
  await expect(price).not.toContainText(/places/i);
  await ctx.close();
});

test('doors open with zero places behaves like closed', async ({ browser }) => {
  const { page, ctx } = await rawHtml(browser, 'open-zero');
  const price = page.locator('[data-section="price"]');
  await expect(price).toContainText('Join the waiting list');
  await expect(price).not.toContainText(/places/i);
  await ctx.close();
});

test('doors open shows the next cohort, start date and places currently available', async ({ browser }) => {
  const { page, ctx } = await rawHtml(browser);
  const price = page.locator('[data-section="price"]');
  await expect(price).toContainText('Next cohort');
  await expect(price).toContainText('11 January 2027');
  await expect(price).toContainText('3 places currently available');
  await ctx.close();
});

test('no pressure words in what-you-get, guarantee and price', async ({ browser }) => {
  const { page, ctx } = await rawHtml(browser);
  for (const s of ['include', 'guarantee', 'price']) {
    const t = await page.locator(`[data-section="${s}"]`).innerText();
    expect(t).not.toMatch(/\bonly\b|bonus|100%|!/i);
    expect(t).not.toContain('Promise');
  }
  await ctx.close();
});

test('results show only consented clients with their marker rows', async ({ browser }) => {
  const { page, ctx } = await rawHtml(browser);
  const results = page.locator('[data-section="results"]');
  await expect(results).toContainText('Client A');
  await expect(results).not.toContainText('No Consent');
  await expect(results.locator('.marker', { hasText: 'HbA1c' })).toHaveCount(1);
  await expect(results.locator('.marker', { hasText: 'HbA1c' })).toContainText('6.1% → 5.6%');
  await ctx.close();
});

test('exactly one main WhatsApp button in the first screen', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, extraHTTPHeaders: { 'x-fixture': 'default' } });
  const page = await ctx.newPage();
  await page.goto('/');
  const inView = await page.locator('a[data-variant="primary"][href*="wa.me"]').evaluateAll((els) =>
    els.filter((e) => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }).length,
  );
  expect(inView).toBe(1);
  await ctx.close();
});

test('the YouTube video loads only a thumbnail until tapped', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-fixture': 'default' } });
  const page = await ctx.newPage();
  await page.goto('/');
  const why = page.locator('[data-section="why"]');
  await expect(why.locator('iframe')).toHaveCount(0);
  await why.getByRole('button', { name: /play/i }).click();
  await expect(why.locator('iframe[src*="youtube-nocookie.com/embed/dQw4w9WgXcQ"]')).toHaveCount(1);
  await ctx.close();
});

test('ask-your-AI section: copy prompt comes first, then the three services', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-fixture': 'default' }, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  await page.goto('/');
  const ai = page.locator('[data-section="ai"]');
  await expect(ai).toContainText('Want a second opinion?');
  const controls = ai.locator('button, a');
  await expect(controls.first()).toHaveText('Copy review prompt');
  await expect(ai.locator('a[href^="https://chatgpt.com/?q="]')).toHaveCount(1);
  await expect(ai.locator('a[href^="https://claude.ai/new?q="]')).toHaveCount(1);
  await expect(ai.locator('a[href^="https://www.perplexity.ai/search?q="]')).toHaveCount(1);
  await controls.first().click();
  await expect(ai).toContainText('Copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Do not assume the website');
  await ctx.close();
});

test('hero photo is a real, prioritized, responsive image', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('[data-section="hero"] img');
  await expect(img).toHaveCount(1);
  await expect(img).toHaveAttribute('fetchpriority', 'high');
  await expect(img).not.toHaveAttribute('loading', 'lazy');
  expect(await img.getAttribute('srcset')).toContain('w=');
  expect(await img.getAttribute('sizes')).toBeTruthy();
});

test('on a 390x844 phone the headline and the WhatsApp button are on the first screen', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const sel of ['[data-section="hero"] h1', '[data-section="hero"] a[data-variant="primary"]']) {
    const box = await page.locator(sel).boundingBox();
    expect(box && box.y + box.height).toBeLessThanOrEqual(844);
  }
  await ctx.close();
});

test('only one filled WhatsApp button on the first screen', async ({ page }) => {
  await page.goto('/');
  const height = page.viewportSize()!.height;
  let inView = 0;
  for (const a of await page.locator('a[data-variant="primary"]').all()) {
    const b = await a.boundingBox();
    if (b && b.y < height) inView++;
  }
  expect(inView).toBe(1);
});

test('no hero photo means a clean text-only band', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-fixture': 'empty' } });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('[data-section="hero"] img')).toHaveCount(0);
  await expect(page.locator('[data-section="hero"] h1')).toBeVisible();
  await ctx.close();
});

test('the video frame shows only a thumbnail until tapped', async ({ page }) => {
  await page.goto('/');
  const why = page.locator('[data-section="why"]');
  await expect(why.locator('iframe')).toHaveCount(0);
  await why.getByRole('button', { name: /Play video/ }).click();
  await expect(why.locator('iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\//);
});

test('without a YouTube link the frame shows the photo with credentials', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-fixture': 'photo-no-video' } });
  const page = await ctx.newPage();
  await page.goto('/');
  const media = page.locator('[data-section="why"] [data-media]');
  await expect(media.locator('img')).toHaveCount(1);
  await expect(media).toContainText('PMDC 829867-03-M');
  await ctx.close();
});

test('with no video and no photo there is no empty frame', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'x-fixture': 'empty' } });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('[data-section="why"] [data-media]')).toHaveCount(0);
  await ctx.close();
});

test('before and after sit side by side when both exist', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('[data-section="results"] .result-card');
  await expect(cards.nth(0).locator('[data-photos] img')).toHaveCount(2);
  await expect(cards.nth(1).locator('[data-photos] img')).toHaveCount(1);
});

test('home result cards show the starting point and the limits of the result', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('[data-section="results"] .result-card').first();
  await expect(card).toContainText('What we worked on');
  await expect(card.locator('[data-limits]')).toHaveCount(1);
});

test('on phones the next result card peeks in, with no arrows or swipe text', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('/');
  const row = page.locator('[data-section="results"] .results-row');
  expect(await row.evaluate((e) => getComputedStyle(e).overflowX)).toBe('auto');
  const second = await row.locator('.result-card').nth(1).boundingBox();
  expect(second && second.x).toBeLessThan(390);
  await expect(page.locator('[data-section="results"]')).not.toContainText(/swipe/i);
  await ctx.close();
});

test('every home section after the hero starts with a small numbered label', async ({ page }) => {
  await page.goto('/');
  for (const s of ['results', 'why', 'who', 'how', 'include']) {
    await expect(page.locator(`[data-section="${s}"] .section-label`)).toHaveText(/^\d{2} \/ /);
  }
});

test('every photo on the home page is served resized, never as the original upload', async ({ page }) => {
  await page.goto('/');
  const imgs = page.locator('main img:not([src*="ytimg.com"])');
  expect(await imgs.count()).toBeGreaterThan(0);
  for (const img of await imgs.all()) expect(await img.getAttribute('srcset')).toContain('/_next/image');
});
