import { test, expect, type Page, type Route } from '@playwright/test';

const REF = 'sexvpekhjeweykcibhmr';
const API = `https://${REF}.supabase.co`;

type Captured = { method: string; path: string; body: unknown };

/** Signs in with a fake session and answers every database call from memory, so tests never touch real data. */
async function openAdmin(page: Page, opts: { revalidateStatus?: number } = {}) {
  const writes: Captured[] = [];
  const revalidations: unknown[] = [];
  await page.addInitScript(([ref]) => {
    const exp = Math.floor(Date.now() / 1000) + 3600;
    localStorage.setItem(`sb-${ref}-auth-token`, JSON.stringify({
      access_token: 'test-token', refresh_token: 'r', token_type: 'bearer', expires_in: 3600, expires_at: exp,
      user: { id: 'u1', email: 'drarkfitness@gmail.com', aud: 'authenticated', role: 'authenticated' },
    }));
  }, [REF]);
  const tables: Record<string, unknown[]> = {
    site_content: [{ key: 'v2_price_pkr', value: '80000' }, { key: 'v2_price_usd', value: '499' }, { key: 'doors_open', value: 'false' }],
    client_results: [{ id: 'r1', name: 'Client A', published: false, consent_given: false, sort_order: 0, category: 'blood_sugar' }],
    faqs: [{ id: 'f1', question: 'Q', answer: 'A', published: true, sort_order: 1, site_version: 2, group_name: 'Food', show_on_home: true }],
    leads: [], page_views: [], resources: [],
    content: [{ id: 'c1', slug: 'program', title: 'The 16-Week Rebuild', status: 'pending', kind: 'page', body_md: 'Text' }],
    change_log: [{ id: 1, table_name: 'site_content', row_key: 'v2_price_usd', old_value: { value: '450' }, new_value: { value: '499' }, changed_at: '2026-12-01T10:00:00Z' }],
  };
  await page.route(`${API}/**`, async (route: Route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.pathname.startsWith('/auth/')) return route.fulfill({ json: { id: 'u1', email: 'drarkfitness@gmail.com' } });
    const table = url.pathname.split('/').pop() ?? '';
    if (req.method() === 'GET' || req.method() === 'HEAD') {
      return route.fulfill({ json: tables[table] ?? [], headers: { 'content-range': `0-0/${(tables[table] ?? []).length}` } });
    }
    writes.push({ method: req.method(), path: `${table}${url.search}`, body: req.postDataJSON?.() ?? null });
    return route.fulfill({ status: 201, json: Array.isArray(req.postDataJSON?.()) ? req.postDataJSON() : [req.postDataJSON?.() ?? {}] });
  });
  await page.route('**/api/revalidate', async (route) => {
    revalidations.push(route.request().postDataJSON());
    return route.fulfill({ status: opts.revalidateStatus ?? 200, json: {} });
  });
  await page.goto('/admin.html');
  await expect(page.locator('#app')).toBeVisible();
  return { writes, revalidations };
}

test('pricing saves the new-site keys and never the old ones', async ({ page }) => {
  const { writes, revalidations } = await openAdmin(page);
  await page.getByRole('button', { name: 'Website' }).click();
  await page.fill('#s-v2_price_usd', '549');
  await page.click('#saveSet');
  await expect(page.locator('#setMsg')).toContainText('Saved');
  const upsert = writes.find((w) => w.path.startsWith('site_content'));
  const keys = (upsert?.body as { key: string }[]).map((r) => r.key);
  expect(keys).toContain('v2_price_usd');
  expect(keys).not.toContain('price_usd');
  expect(keys).not.toContain('price_pkr');
  await expect.poll(() => revalidations).toContainEqual({ tags: ['settings'] });
});

test('the old "both prices" option is gone and the South Asia rule is stated', async ({ page }) => {
  await openAdmin(page);
  await page.getByRole('button', { name: 'Website' }).click();
  await expect(page.locator('option[value="both"]')).toHaveCount(0);
  await expect(page.locator('#p-settings')).toContainText('Visitors in South Asia (PK, IN, BD, LK, NP)');
  await expect(page.locator('#p-settings')).not.toContainText('Visitors in Pakistan always');
});

test('a result cannot be published without consent', async ({ page }) => {
  const { writes } = await openAdmin(page);
  await page.getByRole('button', { name: 'Client Results' }).click();
  await page.locator('.rcard-head').first().click();
  await page.locator('[data-f="published"][data-id="r1"]').check();
  await page.locator('.rcard-save button', { hasText: 'Save' }).click();
  await expect(page.locator('#resMsg')).toContainText('written permission');
  expect(writes.filter((w) => w.path.startsWith('client_results'))).toHaveLength(0);
});

test('when the site refresh fails, the save still succeeds and says when it will appear', async ({ page }) => {
  await openAdmin(page, { revalidateStatus: 500 });
  await page.getByRole('button', { name: 'Questions' }).click();
  await page.locator('#faqList button', { hasText: 'Save' }).first().click();
  await expect(page.locator('#faqMsg')).toContainText('Saved. It will appear on the site within an hour.');
});

test('questions show group and show-on-home, and new ones belong to the new site', async ({ page }) => {
  const { writes } = await openAdmin(page);
  await page.getByRole('button', { name: 'Questions' }).click();
  await expect(page.locator('[data-q="f1"][data-f="group_name"]')).toHaveValue('Food');
  await expect(page.locator('[data-q="f1"][data-f="show_on_home"]')).toBeChecked();
  await page.click('#addFaq');
  await expect.poll(() => writes.some((w) => w.method === 'POST' && w.path.startsWith('faqs'))).toBe(true);
  const insert = writes.find((w) => w.method === 'POST' && w.path.startsWith('faqs'));
  expect(insert?.body).toMatchObject({ site_version: 2 });
});

test('resources can be added from a link', async ({ page }) => {
  const { writes, revalidations } = await openAdmin(page);
  await page.getByRole('button', { name: 'Resources' }).click();
  await page.fill('#r-title', 'Desi portion guide');
  await page.fill('#r-description', 'How much roti fits your plan.');
  await page.selectOption('#r-type', 'pdf');
  await page.fill('#r-link', 'https://example.com/guide.pdf');
  await page.click('#r-add');
  await expect.poll(() => writes.some((w) => w.method === 'POST' && w.path.startsWith('resources'))).toBe(true);
  const insert = writes.find((w) => w.method === 'POST' && w.path.startsWith('resources'));
  expect(insert?.body).toMatchObject({ title: 'Desi portion guide', type: 'pdf', link_url: 'https://example.com/guide.pdf', published: false });
  await expect.poll(() => revalidations).toContainEqual({ tags: ['resources'] });
});

test('publishing a page records the review and refreshes that page', async ({ page }) => {
  const { writes, revalidations } = await openAdmin(page);
  await page.getByRole('button', { name: 'Pages' }).click();
  await expect(page.locator('#pageList')).toContainText('The 16-Week Rebuild');
  await page.locator('#pageList button', { hasText: 'Publish' }).first().click();
  await expect.poll(() => writes.some((w) => w.method === 'PATCH' && w.path.startsWith('content'))).toBe(true);
  const patch = writes.find((w) => w.method === 'PATCH' && w.path.startsWith('content'))?.body as Record<string, string>;
  expect(patch.status).toBe('published');
  expect(patch.reviewed_by).toBe('Dr. Abdur Rehman Khan');
  expect(patch.reviewed_at).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(patch.next_review_at).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(Number(patch.next_review_at.slice(0, 4))).toBe(Number(patch.reviewed_at.slice(0, 4)) + 1);
  await expect.poll(() => revalidations).toContainEqual({ tags: ['content', 'content:program'] });
});

test('the change log lists recent changes', async ({ page }) => {
  await openAdmin(page);
  await page.getByRole('button', { name: 'Change log' }).click();
  await expect(page.locator('#logList')).toContainText('v2_price_usd');
  await expect(page.locator('#logList')).toContainText('450');
  await expect(page.locator('#logList')).toContainText('499');
});

test('deleting a client result refreshes the results pages at once', async ({ page }) => {
  const { revalidations } = await openAdmin(page);
  page.on('dialog', (d) => d.accept());
  await page.getByRole('button', { name: 'Client Results' }).click();
  await page.locator('.rcard-head').first().click();
  await page.locator('#resList button', { hasText: 'Delete' }).first().click();
  await expect.poll(() => revalidations).toContainEqual({ tags: ['results'] });
  await expect(page.locator('#resMsg')).toContainText('Saved.');
});

test('deleting a question refreshes the FAQ pages at once', async ({ page }) => {
  const { revalidations } = await openAdmin(page);
  page.on('dialog', (d) => d.accept());
  await page.getByRole('button', { name: 'Questions' }).click();
  await page.locator('#faqList button', { hasText: 'Delete' }).first().click();
  await expect.poll(() => revalidations).toContainEqual({ tags: ['faqs'] });
});
