import { test, expect, type Page, type Route } from '@playwright/test';

const REF = 'sexvpekhjeweykcibhmr';
const API = `https://${REF}.supabase.co`;

type Captured = { method: string; path: string; body: unknown };

/** Signs in with a fake session and answers every database call from memory, so tests never touch real data. */
async function openAdmin(page: Page, opts: { revalidateStatus?: number; rpcError?: string } = {}) {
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
    content: [
      { id: 'c1', slug: 'about', title: 'About Dr. ARK', description: null, status: 'published', kind: 'page', body_md: 'Live about.', published_md: 'Live about.' },
      { id: 'c2', slug: 'method', title: 'How I work', description: null, status: 'draft', kind: 'page', body_md: 'Edited method.', published_md: 'Old method.' },
      { id: 'c3', slug: 'who-i-help/pcos', title: 'PCOS', description: null, status: 'pending', kind: 'topic', body_md: 'PCOS draft.', published_md: null },
      { id: 'c4', slug: 'work-with-dr-ark', title: 'Work with Dr. ARK', description: null, status: 'approved', kind: 'page', body_md: 'Approved text.', published_md: null },
    ],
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
    if (url.pathname.includes('/rpc/')) {
      return opts.rpcError
        ? route.fulfill({ status: 400, json: { code: 'P0001', message: opts.rpcError } })
        : route.fulfill({ status: 200, json: 'ok' });
    }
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
  await page.selectOption('#r-section', 'download');
  await page.fill('#r-link', 'https://example.com/guide.pdf');
  await page.click('#r-add');
  await expect.poll(() => writes.some((w) => w.method === 'POST' && w.path.startsWith('resources'))).toBe(true);
  const insert = writes.find((w) => w.method === 'POST' && w.path.startsWith('resources'));
  expect(insert?.body).toMatchObject({ title: 'Desi portion guide', type: 'pdf', section: 'download', link_url: 'https://example.com/guide.pdf', published: false });
  await expect.poll(() => revalidations).toContainEqual({ tags: ['resources'] });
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

test('the admin has no pricing or cohort settings, and saving the website settings writes no price key', async ({ page }) => {
  const { writes } = await openAdmin(page);
  await expect(page.locator('body')).not.toContainText(/pricing|cohort|places currently/i);
  await page.getByRole('button', { name: 'Website' }).click();
  await page.click('#saveSet');
  await expect.poll(() => writes.some((w) => w.path.startsWith('site_content'))).toBe(true);
  const keys = writes.filter((w) => w.path.startsWith('site_content')).flatMap((w) => (Array.isArray(w.body) ? w.body : [w.body]).map((r: { key: string }) => r.key));
  expect(keys.filter((k) => /price|doors|places|start_date/.test(k))).toEqual([]);
});

test('a page opens with its draft text, and a live page with changes says the live version is unchanged', async ({ page }) => {
  await openAdmin(page);
  await page.getByRole('button', { name: 'Pages' }).click();
  await expect(page.locator('[data-page="method"] textarea')).toHaveValue('Edited method.');
  await expect(page.locator('[data-page="method"]')).toContainText('The live version stays unchanged until you publish');
});

test('save draft sends only the title, description and text', async ({ page }) => {
  const { writes } = await openAdmin(page);
  await page.getByRole('button', { name: 'Pages' }).click();
  await page.locator('[data-page="method"] textarea').fill('Better method.');
  await page.locator('[data-page="method"] button', { hasText: 'Save draft' }).click();
  await expect.poll(() => writes.some((w) => w.method === 'PATCH' && w.path.startsWith('content'))).toBe(true);
  const body = writes.find((w) => w.method === 'PATCH' && w.path.startsWith('content'))?.body as Record<string, unknown>;
  expect(Object.keys(body).sort()).toEqual(['body_md', 'description', 'title']);
  expect(body.body_md).toBe('Better method.');
});

test('only the next allowed review step is offered', async ({ page }) => {
  await openAdmin(page);
  await page.getByRole('button', { name: 'Pages' }).click();
  const buttons = async (slug: string) => (await page.locator(`[data-page="${slug}"] [data-step]`).allTextContents()).map((t) => t.trim());
  expect(await buttons('method')).toEqual(['Submit for review']);
  expect(await buttons('who-i-help/pcos')).toEqual(['Approve']);
  expect(await buttons('work-with-dr-ark')).toEqual(['Publish']);
  expect(await buttons('about')).toEqual([]);
});

test('publish calls the database review step (never a direct status change) and refreshes that page', async ({ page }) => {
  const { writes, revalidations } = await openAdmin(page);
  await page.getByRole('button', { name: 'Pages' }).click();
  await page.locator('[data-page="work-with-dr-ark"] [data-step]').click();
  await expect.poll(() => writes.some((w) => w.path.startsWith('content_publish'))).toBe(true);
  expect(writes.find((w) => w.path.startsWith('content_publish'))?.body).toEqual({ p_slug: 'work-with-dr-ark' });
  expect(writes.some((w) => w.method === 'PATCH' && (w.body as Record<string, unknown>)?.status !== undefined)).toBe(false);
  await expect.poll(() => revalidations).toContainEqual({ tags: ['content', 'content:work-with-dr-ark'] });
});

test('a step the database refuses shows its reason', async ({ page }) => {
  await openAdmin(page, { rpcError: 'This page is pending; it can only become published from approved.' });
  await page.getByRole('button', { name: 'Pages' }).click();
  await page.locator('[data-page="who-i-help/pcos"] [data-step]').click();
  await expect(page.locator('#pageMsg')).toContainText('it can only become published from approved');
});
