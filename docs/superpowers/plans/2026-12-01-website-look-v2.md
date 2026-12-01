# Website Look v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the live site to the approved Look v2: a dark hero with Dr. ARK's photo blended in, a proper video section, evidence-style results, one consistent type and spacing system, and minimal progressive-enhancement motion, on phones first and then a MacBook.

**Architecture:** Styling lives in `app/globals.css` (tokens, type scale, layout, motion). The hero uses `next/image` for a responsive, prioritized photo. Motion is CSS-only (scroll-driven animations inside `@supports` and `prefers-reduced-motion: no-preference`), so content is visible by default. A new `PageHeader` component gives every inner page the same dark top band.

**Tech Stack:** Next.js 16 (App Router, TypeScript), plain CSS, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-01-website-look-v2-design.md` (its "Rules added at approval" section wins over anything above it). Still binding: `docs/superpowers/specs/2026-12-01-website-design.md` and `CLAUDE.md`.

## Global Constraints

- Copy does not change in this plan; only layout, styling and where existing words sit.
- No new runtime dependency and no animation library. JavaScript on the home page stays under 150 KB.
- Every word is in the server-rendered HTML; one `h1` per page; headings in order.
- With JavaScript off, with reduced motion on, or on a browser without scroll animations, every element is fully visible (opacity 1, no offset).
- One filled main button per screen ("Message Dr. ARK on WhatsApp"); the header WhatsApp stays the quiet variant. No floating or sticky buttons.
- The top band (home hero, inner page header) is always dark (`--band: #070b16`, text `#f1ede6`); everything below follows light or dark mode.
- Sentence-case headlines; one gold serif italic word at most; small section labels ("01 / Results").
- Body 17 px on phones, 18 px from 1024 px; text measure ≤ 65ch; tap targets ≥ 44 px; WCAG AA in both modes, including text over the hero photo.
- Fonts stay Outfit, Cormorant Garamond italic and JetBrains Mono; no new font weights.
- The cursor glow is removed.

## Review Focus

- No hero photo set (empty or missing `photo_hero`): the hero is a text-only dark band with no empty box or broken image.
- A very long or very short headline, or a narrow 360 px phone: headline wraps cleanly, the WhatsApp button stays on the first screen at 390 × 844.
- Video link that is not YouTube (Vimeo, uploaded file) or missing: the media frame falls back to a photo; with no photo either, no frame at all.
- A result with only some fields (no before photo, no markers, no quote, no limits note): the card stays tidy; no empty labels.
- Dark mode and light mode: the hero band and page header look identical; text below passes contrast; no stray dark band mid-page.

---

### Task 1: Design system, motion and header

**Files:**
- Modify: `app/globals.css` (tokens, type scale, spacing, labels, header, motion; delete `.cursor-glow` and `.js-reveal` rules)
- Modify: `components/Effects.tsx` (keep progress line and header state only)
- Modify: `components/Header.tsx` (add `data-over-band` support class only if needed)
- Test: `tests/e2e/layout.spec.ts`

**Interfaces:**
- Produces: CSS classes `.band` (dark top band), `.section`, `.section-label` (small "01 / Results"), `.wrap` (max 1200 px), `[data-reveal]` (progressive fade), `.site-header.over-band` / `.site-header.scrolled`.
- `Effects` renders only the progress line; no cursor glow element exists anywhere.

- [ ] **Step 1: Write the failing tests** in `tests/e2e/layout.spec.ts`:

```ts
test('no cursor glow anywhere', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-cursor-glow], .cursor-glow')).toHaveCount(0);
});

test('content is fully visible with JavaScript off', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const el of await page.locator('[data-reveal]').all()) {
    expect(await el.evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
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
```

- [ ] **Step 2: Run and watch them fail**

Run: `npx playwright test tests/e2e/layout.spec.ts --trace off`
Expected: "no cursor glow" FAILS (glow exists on desktop), "18px" FAILS; the visibility tests may pass already (they pin behaviour the rework must keep).

- [ ] **Step 3: Implement**
- Tokens: add `--band: #070b16; --band-text: #f1ede6; --band-muted: #a9b0bf; --band-gold: #dcc377;` (same in both themes). Spacing scale `--space-section: clamp(64px, 9vw, 128px)`.
- Type: `h1 clamp(2.25rem, 7vw, 4.25rem)`, weight 700, line-height 1.05, letter-spacing -0.02em; `h2 clamp(1.75rem, 4.5vw, 2.75rem)`, line-height 1.1; body 17 px, 18 px at ≥1024 px; `p, li { max-width: 65ch }` inside `.section` and `.prose`.
- `.section-label`: JetBrains Mono 12 px, letter-spacing .14em, uppercase, `--gold-text`, margin-bottom 16px; quieter than the headline.
- `.wrap` max-width 1200 px; side padding 16 px phones, 32 px ≥768, 48 px ≥1280.
- Header: transparent with band-coloured text while `.over-band` (on pages that start with a band, i.e. all pages); after scroll past the band (`.scrolled`) it takes `--bg`, `--text` and the blur. The header WhatsApp keeps `data-variant="quiet"` (outline only).
- Motion (CSS only):

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    [data-reveal] { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% entry 40%; }
  }
}
@keyframes rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
```
- `Effects.tsx`: remove the IntersectionObserver reveal, the `js-reveal` class and the glow; keep the progress line and toggle `.scrolled` when `scrollY` passes the first `.band`'s height (fallback `innerHeight * 0.6`).
- Delete `.cursor-glow`, `.js-reveal` and `--glow`.

- [ ] **Step 4: Run tests**

Run: `npx playwright test --trace off && npx vitest run`
Expected: all pass.

- [ ] **Step 5: Commit** `git commit -m "feat(look): type scale, dark band tokens, CSS-only progressive motion; remove cursor glow"`

---

### Task 2: Hero with the blended photo

**Files:**
- Modify: `components/home/Hero.tsx`, `app/[region]/page.tsx` (lead moves below the band), `app/globals.css` (hero rules), `next.config.ts` (images), `tests/fixtures/default.json` (`photo_hero` set to `https://sexvpekhjeweykcibhmr.supabase.co/storage/v1/object/public/images/test/hero.jpg`)
- Test: `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: `.band` tokens from Task 1.
- Produces: `Hero({ whatsapp, photo, published })` renders `<section class="hero band" data-section="hero">`; the lead paragraph renders as `<p class="hero-lead">` in a `.wrap` directly after the hero section (still before any `h2`).

- [ ] **Step 1: Write the failing tests** in `tests/e2e/home.spec.ts`:

```ts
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
  const primaries = page.locator('a[data-variant="primary"]');
  let inView = 0;
  for (const a of await primaries.all()) { const b = await a.boundingBox(); if (b && b.y < 900) inView++; }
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
```

- [ ] **Step 2: Run and watch them fail**

Run: `npx playwright test tests/e2e/home.spec.ts --trace off`
Expected: the image test FAILS (no `srcset`, no hero image in fixture yet).

- [ ] **Step 3: Implement**
- `next.config.ts`: `images: { formats: ['image/avif', 'image/webp'], remotePatterns: [{ protocol: 'https', hostname: 'sexvpekhjeweykcibhmr.supabase.co', pathname: '/storage/v1/object/public/**' }] }`.
- Hero: `next/image` with `fill`, `priority`, `sizes="(min-width: 900px) 55vw, 100vw"`, `alt="Dr. Abdur Rehman Khan (Dr. ARK)"`, `object-position: 50% 20%`, inside `.hero-media` that carries the fade mask:
  - phone: media block at top, height `min(52svh, 460px)`, `mask-image: linear-gradient(to bottom, #000 55%, transparent)`; text block follows on the band.
  - ≥900 px: hero min-height `min(88svh, 760px)`; media absolutely positioned on the right 55%; `mask-image: linear-gradient(to left, #000 50%, transparent), linear-gradient(to top, transparent, #000 25%)` (composite intersect); text in the left column, vertically centred.
- Band text: label in `--band-gold`, `h1` in `--band-text`, identity line in `--band-text`, credentials in `--band-muted`, the gold italic word in `--band-gold`. The primary button inverts on the band (light fill, dark text) and keeps `data-variant="primary"`; the "See how the Rebuild works" text link uses `--band-text`.
- Lead paragraph moves out of the band into `<div class="wrap"><p class="hero-lead">` right after the hero section.
- Remove `.hero-photo` and the 4:5 box styles.

- [ ] **Step 4: Run tests**

Run: `npx playwright test --trace off && npx vitest run`
Expected: all pass.

- [ ] **Step 5: Commit** `git commit -m "feat(look): full-bleed hero with the photo blended into a dark band"`

---

### Task 3: Why Dr. ARK media section

**Files:**
- Modify: `lib/types.ts` (`photoAbout: string | null` on `Settings`), `lib/mappers.ts` (`photoAbout: pick('photo_about')`), `components/home/Sections.tsx` (`WhyDrArk`), `components/YouTubeLite.tsx` (thumbnail `loading="lazy"` stays; add `data-video`), `app/[region]/page.tsx`, `app/globals.css`, `tests/fixtures/default.json` (`photo_about` URL like the hero), `tests/fixtures/open-zero.json` (welcome video set, `photo_about` empty)
- Test: `tests/unit/data.test.ts`, `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: `Settings.photoHero` from Task 2.
- Produces: `Settings.photoAbout`; `WhyDrArk({ video, photo, published })` where `photo = settings.photoAbout ?? settings.photoHero`.

- [ ] **Step 1: Write the failing tests**
- `tests/unit/data.test.ts`: `settingsFromRows([{ key: 'photo_about', value: 'https://x/a.jpg' }]).photoAbout` equals `'https://x/a.jpg'`; with no row it is `null`.
- `tests/e2e/home.spec.ts`:

```ts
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
```
- Add fixture `tests/fixtures/photo-no-video.json`: copy of `default.json` with `welcome_video_youtube` removed and `photo_about` set.

- [ ] **Step 2: Run and watch them fail**

Run: `npx vitest run tests/unit/data.test.ts && npx playwright test tests/e2e/home.spec.ts --trace off`
Expected: `photoAbout` undefined; `[data-media]` not found.

- [ ] **Step 3: Implement**
- `WhyDrArk`: two columns at ≥900 px (media 7/12, text 5/12), stacked on phones with media first. `data-media` wrapper holds either `YouTubeLite` (when `youtubeId(video)` is truthy) or the photo (`<img loading="lazy">`, 16:9, `object-fit: cover`, `object-position: 50% 20%`) with a bottom gradient and the four credentials over it in `--band-text`. With neither, no `data-media` wrapper renders.
- The video frame and fallback share one 16:9 frame style: no border, 4px radius, the poster darkened slightly so the play button reads.

- [ ] **Step 4: Run tests**

Run: `npx playwright test --trace off && npx vitest run`
Expected: all pass.

- [ ] **Step 5: Commit** `git commit -m "feat(look): Why Dr. ARK media frame with video, photo fallback and no empty state"`

---

### Task 4: Results as evidence

**Files:**
- Modify: `components/ResultCard.tsx`, `components/home/Sections.tsx` (`Results`), `app/globals.css`, `tests/fixtures/default.json` (Client A gets `photo_before` and `photo_after` URLs; Client B gets `photo_after` only)
- Test: `tests/e2e/home.spec.ts`, `tests/e2e/pages.spec.ts`

**Interfaces:**
- Consumes: nothing new.
- Produces: `ResultCard({ result, full })` renders `[data-photos]` with one or two images; the home `Results` renders `.results-row` (swipe on phones, grid ≥900 px); `/results` keeps `.results-grid`.

- [ ] **Step 1: Write the failing tests**

```ts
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
```
- `tests/e2e/pages.spec.ts`: on `/results` at 390 px, `.results-grid` exists and `.results-row` does not.

- [ ] **Step 2: Run and watch them fail**

Run: `npx playwright test tests/e2e/home.spec.ts tests/e2e/pages.spec.ts --trace off`
Expected: FAIL on `[data-photos]`, "What we worked on" and `.results-row`.

- [ ] **Step 3: Implement**
- `ResultCard`: `[data-photos]` grid of two (labels "Before" / "After" as small mono tags) or one; 4:5 photos, `loading="lazy"`, `alt` "<name>, before" / "<name>, after".
- Show on every card: label line (name, age range, occupation, duration), `What we worked on.` line when `focus` exists, the marker rows (numbers larger: 15 px mono, change in green), the quote, and the limits note in `<p class="muted small" data-limits>`. `full` still adds starting point and what changed.
- Home `.results-row`: phones `display: grid; grid-auto-flow: column; grid-auto-columns: 84%; overflow-x: auto; scroll-snap-type: x mandatory; gap: 16px; scrollbar-width: none` with each card `scroll-snap-align: start`; ≥900 px `grid-auto-flow: row; grid-template-columns: repeat(3, 1fr); overflow: visible`.
- Cards: no heavy box; 1px hairline, 4px radius, `--card` background, lift 2px on hover only for `(hover: hover)`.

- [ ] **Step 4: Run tests**

Run: `npx playwright test --trace off && npx vitest run`
Expected: all pass.

- [ ] **Step 5: Commit** `git commit -m "feat(look): evidence-style result cards, before and after, swipe row on phones"`

---

### Task 5: Inner pages share the dark page header

**Files:**
- Create: `components/PageHeader.tsx`
- Modify: `components/MarkdownPage.tsx`, `components/LegalPage.tsx`, `app/[region]/results/page.tsx`, `app/[region]/faq/page.tsx`, `app/[region]/tools/page.tsx`, `app/[region]/tools/[tool]/page.tsx`, `app/[region]/resources/page.tsx`, `app/globals.css`
- Test: `tests/e2e/pages.spec.ts`

**Interfaces:**
- Produces: `PageHeader({ label, title, lead }: { label: string; title: React.ReactNode; lead?: React.ReactNode })` renders `<header class="band page-header" data-page-header>` with `.section-label`, the page's only `h1`, and the lead.
- Labels: Program "The program", About "About", Method "The method", conditions "Conditions", GLP-1 "Medicines", Results "Results", Questions "Questions", Tools "Free tools", one tool "Free tool", Resources "Free resources", Privacy and Terms "Legal".

- [ ] **Step 1: Write the failing test**

```ts
for (const path of ['/results', '/faq', '/tools', '/tools/bmi', '/resources', '/privacy', '/terms', '/program', '/about', '/conditions/pcos']) {
  test(`${path} opens with the dark page header holding its only h1`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('[data-page-header] h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
  });
}
```

- [ ] **Step 2: Run and watch it fail**

Run: `npx playwright test tests/e2e/pages.spec.ts --trace off`
Expected: FAIL, `[data-page-header]` not found.

- [ ] **Step 3: Implement** `PageHeader` and use it on each page in place of its current `h1` (+ lead); the review stamp stays below the band on markdown pages. Band padding `clamp(96px, 14vw, 160px)` top (room for the transparent header), `clamp(40px, 6vw, 72px)` bottom.

- [ ] **Step 4: Run tests**

Run: `npx playwright test --trace off && npx vitest run`
Expected: all pass.

- [ ] **Step 5: Commit** `git commit -m "feat(look): shared dark page header on every inner page"`

---

### Task 6: Home rhythm, rules update and screen check

**Files:**
- Modify: `components/home/Sections.tsx` (labels use `.section-label`; consistent `.section`), `app/globals.css`, `CLAUDE.md` (design system section and the effects rule), `docs/superpowers/specs/2026-12-01-website-look-v2-design.md` (crop note, see Ruling below)
- Test: `tests/e2e/home.spec.ts` (existing section order test stays green)

- [ ] **Step 1: Write the failing test**

```ts
test('every home section after the hero starts with a small numbered label', async ({ page }) => {
  await page.goto('/');
  for (const s of ['results', 'why', 'who', 'how', 'include']) {
    await expect(page.locator(`[data-section="${s}"] .section-label`)).toHaveText(/^\d{2} \/ /);
  }
});
```

- [ ] **Step 2: Run and watch it fail**

Run: `npx playwright test tests/e2e/home.spec.ts --trace off`
Expected: FAIL (labels use `.label`).

- [ ] **Step 3: Implement** the label class change and spacing; remove the "strong/quiet" section weights that no longer fit (keep guarantee and price plain). Update `CLAUDE.md`: design system effects line becomes "Fade-and-rise on scroll (CSS only, progressive), gold progress line and header blur run on phones and desktop; hover lift is desktop only; nothing moves under reduce-motion; no cursor glow"; add the governing principle sentence; add "Top band (hero, page header) always dark".

- [ ] **Step 4: Verify on real screen sizes**

Run the production build and capture screenshots at 390 × 844, 430 × 932, 1440 × 900 and 1512 × 982, in light and dark mode, of `/`, `/results`, `/tools/bmi` and `/faq`; check by eye that the hero blends, the band text is readable, nothing overlaps and no section is blank. Run Lighthouse mobile on `/`: LCP under 2.5 s, total JS under 150 KB.
Expected: all checks pass; then `npx playwright test --trace off && npx vitest run` green.

- [ ] **Step 5: Commit** `git commit -m "feat(look): consistent home rhythm; rules updated for Look v2"`

**Ruling carried into this plan:** the admin's hero crop (x/y/zoom) is a pixel transform for a fixed 4:5 frame and does not translate to the new hero shapes, so the hero uses a fixed focus of `50% 20%` (face near the top) and ignores the stored crop. The design doc's "Settled" line is updated to say so.
