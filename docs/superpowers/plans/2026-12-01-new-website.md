# Dr. ARK New Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the one-page HTML site with a calm, fast, AI-readable Next.js website for Dr. ARK's 16-Week Rebuild that reuses the existing Supabase data and admin page.

**Architecture:** A Next.js (App Router, TypeScript) app in this repo. Every page is server-rendered from the website's Supabase project and cached; saving in the admin calls a revalidation endpoint so changes appear straight away, with an hourly safety refresh. Middleware picks the visitor's price region from Vercel's country header and rewrites to one of two pre-rendered variants. The existing `admin.html` moves to `public/` and gains the new fields.

**Tech Stack:** Next.js (latest stable at install, App Router), TypeScript, `@supabase/supabase-js`, `react-markdown`, plain CSS (CSS variables, no UI framework, no animation library), Vitest for logic, Playwright for page tests, Vercel hosting.

**Spec:** `docs/superpowers/specs/2026-12-01-website-design.md` (design) and `docs/superpowers/specs/2026-12-01-offer-and-copy.md` (offer and all page copy). Read both before starting any task.

## Global Constraints

- Work on branch `claude/new-website`. The live site on `main` and the ARK OS repo are never touched. The ARK OS Supabase project (`zrrfgogmewqxmnnfcqgu`) is never written to.
- Website database: Supabase project `sexvpekhjeweykcibhmr`, URL `https://sexvpekhjeweykcibhmr.supabase.co`, anon key as in `admin.html` (public, read-only by RLS). No service-role key in the repo or the browser.
- Guiding rule: the site feels like a credible doctor's practice with useful information, never a landing page that pressures someone into buying.
- Copy rules from `CLAUDE.md` stay: simple English a 14-year-old understands; never invent numbers, ratings or client counts; never "cure" or "reverse" (say improve, manage, lower your risk); fat loss is energy balance; real desi words; no supplement or prescribing claims; no em dashes in copy.
- All important content (headings, body, price, FAQ answers, results) is in the server HTML and visible with JavaScript disabled.
- One visible price per visitor: PKR 80,000 for country codes `PK, IN, BD, LK, NP`; USD 499 for every other or unknown country. Prices and two-payment amounts come from the database, never hardcoded in components. Never show both prices on a page.
- Main button everywhere: "Message Dr. ARK on WhatsApp". No floating WhatsApp button. No countdowns, "only today", exclamation marks, capital-letter shouting, or "only [n] left".
- WhatsApp number from `site_content.whatsapp` (fallback `923329999875`). Message text: `Hi Dr. ARK, I saw your website and wanted to ask whether the Rebuild might be suitable for me. (ref: <source>-<page>)`.
- Colours: light `--bg #FBFAF8, --card #FFFFFF, --text #0D1B3E, --muted #4A5468, --gold-text #9A7C22, --gold-line #C9A84C, --green #2E7D5B`; dark `--bg #070B16, --card #0D1B3E, --text #F1EDE6, --muted #A9B0BF, --gold-text #DCC377, --gold-line #DCC377, --green #4FB286`. Hairline borders 1px (8% navy light, 10% warm white dark). Radius 4px. No drop shadows. WCAG AA contrast in both modes.
- Type: Outfit (headlines bold, sentence case, body 17px on phones, nothing under 12px); one word per headline may be Cormorant Garamond italic in gold; JetBrains Mono for numbers and small spaced-capital labels.
- Effects: cursor glow (gold ~4%, desktop and fine pointer only), hover lift 2px, fade-and-rise 16px once on scroll, gold scroll-progress line, header blur after first screen. All off on touch devices and under `prefers-reduced-motion`, except theme switch and FAQ open/close. Gold borders, cards and large headings only in the top three home sections; guarantee and price are plain text.
- No `localStorage` or `sessionStorage`. Theme and price-override choices live in cookies.
- Performance: home page LCP under 2.5 s on a mid-range Android over 4G (Lighthouse mobile), under 150 KB of JavaScript transferred on the home page, images in AVIF/WebP with sizes set, YouTube loads only a thumbnail until tapped (player from `youtube-nocookie.com`).
- Medical pages show "Reviewed by Dr. Abdur Rehman Khan", last reviewed date and next review date, and appear only when `status = 'published'`.
- Out of scope for this plan: Metabolic Health Check (P2, built later behind a switch), articles/blog, client logins, card payments, chatbot, Urdu version, an admin editor for long page text.

## Review Focus

- Database unreachable during a refresh: pages keep the last good version; a first build with no data shows no empty slots and no placeholder text (tests in Task 3 and Task 6).
- Missing or unusual country header (local dev, VPN, crawler): falls back to USD; `?currency=pkr|usd` overrides and sticks via cookie (tests in Task 4).
- Empty data: zero published results, zero resources, doors closed, zero places: sections hide or show the waiting-list text, never "0 places" (tests in Task 6 and Task 9).
- Revalidation call fails after an admin save: the save still succeeds and the admin says the change will appear within an hour (test in Task 8).
- Visitor with JavaScript off or an AI crawler: price, FAQ answers and result text present in raw HTML (test in Task 6 and Task 11).

---

### Task 0: Unblock and snapshot the database

The website's Supabase host did not resolve on 2026-12-01 (`CONNECT tunnel failed, 502`); the project is probably paused. Nothing else can be verified until it answers.

**Files:**
- Create: `docs/db-schema.md`

- [ ] **Step 1: Ask Dr. ARK to restore the project** in the Supabase dashboard (project `sexvpekhjeweykcibhmr`, Restore). Stop here until he confirms.
- [ ] **Step 2: Verify it answers**

Run: `curl -s -o /dev/null -w "%{http_code}" https://sexvpekhjeweykcibhmr.supabase.co/rest/v1/ -H "apikey: <anon key>"`
Expected: `200`

- [ ] **Step 3: Write `docs/db-schema.md`** listing every table, its columns and types, and its RLS policies (from the PostgREST OpenAPI at `/rest/v1/` and the Supabase dashboard). Known from `admin.html`: `client_results` has `name, age, occupation, category, headline, before_text, changed_text, result_text, full_story, quote, duration, weight_start, weight_end, weight_unit, waist_start, waist_end, waist_unit, hba*, photo_after, video_url, consent_given, published, sort_order`; `faqs` has `question, answer, published, sort_order`; `site_content` is `key, value, updated_at`; storage bucket `images`. Note whether `content` exists.
- [ ] **Step 4: Commit**

```bash
git add docs/db-schema.md && git commit -m "docs: snapshot website database schema"
```

### Task 1: Next.js scaffold, design tokens and layout

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `app/layout.tsx`, `app/globals.css`, `components/Header.tsx`, `components/Footer.tsx`, `components/ThemeToggle.tsx`, `components/Effects.tsx`, `vitest.config.ts`, `playwright.config.ts`, `tests/e2e/layout.spec.ts`
- Move: `admin.html` to `public/admin.html`, `privacy.html` to `public/privacy-old.html` (reference only, removed in Task 10)
- Delete: `index.html`, `content.js` (the fake result cards go with it)

**Interfaces:**
- Produces: CSS variables named as in Global Constraints; `<Header>` with nav (Program, Method, Results, About, Free tools, Questions), theme toggle and WhatsApp link; `<Effects>` client component (cursor glow, reveal on `[data-reveal]`, progress line); cookie `theme=light|dark`.

- [ ] **Step 1: Scaffold** with `npx create-next-app@latest . --ts --app --no-tailwind --eslint --no-src-dir`, then add `@supabase/supabase-js react-markdown` and dev deps `vitest @playwright/test`.
- [ ] **Step 2: Write the failing e2e test** `tests/e2e/layout.spec.ts`:
  - `theme follows the device on first visit`: with `colorScheme: 'dark'`, `html[data-theme]` is `dark`; with `'light'`, `light`.
  - `toggle persists in a cookie`: click the toggle, reload, theme stays; `document.cookie` contains `theme=`; `localStorage.length === 0`.
  - `no floating WhatsApp button`: no element with `position: fixed` contains a `wa.me` link.
  - `effects are off for reduced motion`: with `reducedMotion: 'reduce'`, `[data-cursor-glow]` is absent.
- [ ] **Step 3: Run it to verify it fails** (`npx playwright test tests/e2e/layout.spec.ts` FAIL).
- [ ] **Step 4: Implement** the layout, tokens, a no-flash inline script in `<head>` that reads the `theme` cookie or `prefers-color-scheme` before paint, `ThemeToggle` writing the cookie (1 year, `SameSite=Lax`), and `Effects` (IntersectionObserver reveal, `requestAnimationFrame` cursor glow following the pointer with a slight lag, gated on `(pointer: fine)` and no reduced motion).
- [ ] **Step 5: Run the tests to verify they pass**, and `npm run build` succeeds.
- [ ] **Step 6: Commit** `feat: Next.js scaffold, design tokens, layout and effects`.

### Task 2: Database migration v2

**Files:**
- Create: `supabase/migrations/20261201_v2_website.sql`, `supabase/README.md` (how to apply)

**Interfaces:**
- Produces (exact names later tasks use):
  - `site_content` keys: `v2_price_pkr`, `v2_price_usd`, `v2_price_pkr_split`, `v2_price_usd_split`, `next_start_date` (ISO date), `doors_open` (`true|false`), `places_left` (existing), `whatsapp`, `email`, `link_instagram`, `link_tiktok`, `link_youtube`, `link_facebook`, `link_linkedin`, `welcome_video_youtube` (URL), `photo_hero` (existing).
  - `faqs` new columns: `group_name text default 'The program'`, `show_on_home boolean default false`, `site_version smallint default 1`.
  - `client_results` new columns: `age_range text`, `focus text`, `limits_note text` (reuse existing `category` as the goal tag and `consent_given` as consent).
  - New table `resources(id uuid pk default gen_random_uuid(), title text not null, description text, type text check (type in ('pdf','diet_chart','course_link','video','other')), file_url text, link_url text, published boolean default false, sort_order int default 0, created_at timestamptz default now())`.
  - Table `content` (create if missing): `slug text unique not null, title text not null, body_md text not null, status text check (status in ('draft','pending','approved','published','archived')) default 'draft', kind text check (kind in ('page','condition','tool')), reviewed_by text, reviewed_at date, next_review_at date, updated_at timestamptz default now()`.
  - `page_views` new columns: `source text`, `page text` (existing `event` gets values `view|whatsapp_click|ai_review_click|tool_use`).
  - Table `change_log(id bigserial pk, table_name text, row_key text, old_value jsonb, new_value jsonb, changed_by uuid default auth.uid(), changed_at timestamptz default now())` with an AFTER UPDATE OR DELETE trigger on `site_content, client_results, faqs, resources, content`.
  - Table `heartbeat(id int primary key default 1, beat_at timestamptz)` and function `keepalive() returns timestamptz` (SECURITY DEFINER, upserts row 1 with `now()`), `grant execute on function keepalive() to anon`. Used by Task 18.
  - RLS: anon may SELECT only `published = true` rows (results also need `consent_given = true`), `content` only `status = 'published'`, `site_content` all rows; anon may INSERT into `page_views` only; authenticated may do everything; `change_log` readable by authenticated only.
- [ ] **Step 1: Write the migration** with `add column if not exists` / `create table if not exists`, so it is safe to run twice.
- [ ] **Step 2: Apply** through the Supabase SQL editor (Dr. ARK pastes it, or the builder uses the Supabase MCP if it is connected to this project). Then seed `v2_price_pkr = 80000`, `v2_price_usd = 499`, `v2_price_pkr_split = 42500`, `v2_price_usd_split = 265`, `doors_open = false`.
- [ ] **Step 3: Verify** with the anon key: `GET /rest/v1/resources?select=*` returns `[]`; `GET /rest/v1/client_results?select=id&consent_given=eq.false` returns `[]` even though such rows exist; `POST /rest/v1/faqs` returns 401/403.
- [ ] **Step 4: Commit** `feat(db): v2 website schema, RLS and change log`.

### Task 3: Data layer

**Files:**
- Create: `lib/supabase.ts`, `lib/data.ts`, `lib/types.ts`, `tests/unit/data.test.ts`

**Interfaces:**
- Produces:
  - `getSettings(): Promise<Settings>` where `Settings = { pricePkr: number; priceUsd: number; splitPkr: number; splitUsd: number; doorsOpen: boolean; placesLeft: number | null; nextStartDate: string | null; whatsapp: string; email: string | null; links: Record<'instagram'|'tiktok'|'youtube'|'facebook'|'linkedin', string | null>; photoHero: string | null; welcomeVideo: string | null }`. Each `v2_` key wins over its unprefixed key.
  - `getResults(opts?: { limit?: number; category?: string }): Promise<Result[]>`, `getFaqs(opts?: { homeOnly?: boolean }): Promise<Faq[]>` (only `site_version = 2`), `getResources(): Promise<Resource[]>`, `getPage(slug: string): Promise<Page | null>`.
  - Every getter is wrapped in `unstable_cache` with tag `settings|results|faqs|resources|content:<slug>` and `revalidate: 3600`.
- [ ] **Step 1: Write failing tests** with a mocked client:
  - `v2 key wins`: rows `price_usd=300, v2_price_usd=499` give `priceUsd === 499`.
  - `falls back to base key`: only `price_usd=300` gives `300`.
  - `whatsapp default`: no `whatsapp` row gives `'923329999875'`.
  - `getter throws on network error` (so Next keeps the last cached page instead of caching empty data).
  - `placesLeft is null when doors closed`.
- [ ] **Step 2: Run, verify FAIL.** `npx vitest run tests/unit/data.test.ts`
- [ ] **Step 3: Implement** the getters with a server-only anon client.
- [ ] **Step 4: Run, verify PASS.**
- [ ] **Step 5: Commit** `feat: data layer with v2 fallback keys and cache tags`.

### Task 4: Price region

**Files:**
- Create: `lib/region.ts`, `middleware.ts`, `tests/unit/region.test.ts`, `tests/e2e/price.spec.ts`
- Routes live under `app/[region]/...` with `generateStaticParams` returning `[{ region: 'sa' }, { region: 'intl' }]`; URLs stay unprefixed.

**Interfaces:**
- Produces: `type Region = 'sa' | 'intl'`; `regionForCountry(code: string | null | undefined): Region`; `formatPrice(region: Region, s: Settings): { full: string; split: string }` giving `"PKR 80,000"` / `"2 payments of PKR 42,500"` and `"USD 499"` / `"2 payments of USD 265"`; cookie `price_region`.
- [ ] **Step 1: Failing unit tests:** `PK, IN, BD, LK, NP` give `sa`; `GB, US, AE, CA` give `intl`; `null`, `''`, `'XX'` give `intl`; lower case `'pk'` gives `sa`; `formatPrice` strings exactly as above.
- [ ] **Step 2: Failing e2e tests:** request with header `x-vercel-ip-country: PK` shows `PKR 80,000` and not `USD`; `GB` shows `USD 499` and not `PKR`; no header shows `USD 499`; `/?currency=pkr` from GB shows PKR and a later plain request keeps PKR (cookie).
- [ ] **Step 3: Run, verify FAIL.**
- [ ] **Step 4: Implement** `middleware.ts`: `?currency` sets the cookie and wins; else cookie; else header. Rewrite to `/sa/...` or `/intl/...`; set `Vary: x-vercel-ip-country, cookie`. Remove all `ipapi.co` usage.
- [ ] **Step 5: Run, verify PASS. Commit** `feat: price region by country with override cookie`.

### Task 5: WhatsApp links and source tracking

**Files:**
- Create: `lib/whatsapp.ts`, `lib/source.ts`, `components/WhatsAppLink.tsx`, `components/Analytics.tsx`, `tests/unit/whatsapp.test.ts`, `tests/unit/source.test.ts`

**Interfaces:**
- Produces: `sourceFrom(params: { utm?: string | null; referrer?: string | null }): 'ig'|'tt'|'yt'|'google'|'direct'|'other'`; `whatsappUrl(number: string, source: string, page: string): string`; `<WhatsAppLink page="program" variant="primary|text">`; `track(event: 'view'|'whatsapp_click'|'ai_review_click'|'tool_use', page: string)`; cookie `src` (session).
- [ ] **Step 1: Failing tests:** `utm=instagram` gives `ig`; referrer `https://l.instagram.com/...` gives `ig`; `https://www.tiktok.com` gives `tt`; `youtube.com` and `youtu.be` give `yt`; `google.` gives `google`; empty gives `direct`; anything else gives `other`; utm wins over referrer. `whatsappUrl('923329999875','ig','program')` equals `https://wa.me/923329999875?text=` + `encodeURIComponent` of the exact message in Global Constraints ending `(ref: ig-program)`.
- [ ] **Step 2: Run, verify FAIL.**
- [ ] **Step 3: Implement.** `Analytics` records `view` once per page load and sets `src` on first landing; `WhatsAppLink` calls `track('whatsapp_click', page)` without blocking navigation. Inserts go to `page_views` with the anon key; failures are ignored.
- [ ] **Step 4: Run, verify PASS. Commit** `feat: WhatsApp links with source reference and page tracking`.

### Task 6: Home page

**Files:**
- Create: `app/[region]/page.tsx`, `components/home/*.tsx` (one file per section), `components/ResultCard.tsx`, `components/YouTubeLite.tsx`, `components/FaqList.tsx`, `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: `getSettings, getResults({limit:3}), getFaqs({homeOnly:true})`, `formatPrice`, `<WhatsAppLink>`.
- Produces: `<ResultCard result>` (structured case: who, starting point, period, marker rows `LABEL start → end unit change`, quote, limits note), `<YouTubeLite url>`, `<FaqList faqs>` (native `<details>`).
- Section order and words exactly as the design doc's Home page table, with copy from the offer doc's "Copy for the website" section and these overrides: section 4 uses the calm line on why earlier attempts may not have lasted; section 6 is titled "What the 16 weeks include" with "Practical guides are included where useful" instead of a bonus list; section 7 is "The guarantee" (two plain sentences and a link to `/program#guarantee`); section 8 shows "Next cohort", the start date and "[n] places currently available" only while doors are open.
- [ ] **Step 1: Failing e2e tests** (run with `javaScriptEnabled: false` unless noted):
  - Raw HTML contains the headline, "Doctor-led metabolic health coaching for South Asians", the visitor's price, and the text of every home FAQ answer.
  - Section order matches the table (by `data-section` attributes).
  - With zero published results the results section is absent and no `[` placeholder text appears anywhere.
  - Doors closed: "Join the waiting list" is shown and "places" is not. Doors open with `places_left = 0`: same as closed.
  - The words "only", "bonus", "Promise", "100%" and "!" do not appear in the price, guarantee or what-you-get sections.
  - Exactly one primary-styled WhatsApp button inside the first viewport (JS on).
- [ ] **Step 2: Run, verify FAIL.**
- [ ] **Step 3: Implement** the sections, `YouTubeLite` (thumbnail `img` plus a button that swaps in a `youtube-nocookie.com/embed` iframe), and visual weight falling down the page.
- [ ] **Step 4: Run, verify PASS**, plus Lighthouse mobile on the home page: LCP < 2.5 s, JS < 150 KB.
- [ ] **Step 5: Commit** `feat: home page`.

### Task 7: Program, About, Results, FAQ pages and the page template

**Files:**
- Create: `app/[region]/program/page.tsx`, `app/[region]/about/page.tsx`, `app/[region]/results/page.tsx`, `app/[region]/faq/page.tsx`, `components/MarkdownPage.tsx`, `components/ReviewStamp.tsx`, `supabase/seed/content_core.sql`, `tests/e2e/pages.spec.ts`

**Interfaces:**
- Consumes: `getPage(slug)`, `getResults`, `getFaqs`, `getSettings`, `formatPrice`, `<ResultCard>`, `<YouTubeLite>`, `<FaqList>`.
- Produces: `<MarkdownPage page>` (title, body via `react-markdown`, `<ReviewStamp>` when `kind` is `condition|page` with `reviewed_at`), used by Task 12.
- Program page body comes from `content` slug `program` (the full offer: who it is for and not, what is included, guides, guarantee rules from the offer doc with anchor `#guarantee`, payment options, after week 16) plus the live price block. About uses slug `about` plus photo and `<YouTubeLite>`. Seed both as `status = 'pending'`; Dr. ARK publishes them (Task 8).
- [ ] **Step 1: Failing e2e tests:** `/program` raw HTML contains the guarantee rules and one price; `/results` lists only consented, published results and filters by `?goal=` against `category`; `/faq` groups by `group_name` in this order: The program, Food, Training, Medical, Price and payment, Living abroad; a page whose `content.status` is not `published` returns 404; educational pages end with the soft WhatsApp line from the design doc, commercial pages with `<WhatsAppLink variant="primary">`.
- [ ] **Step 2: Run, verify FAIL.**
- [ ] **Step 3: Implement**, and write the seed SQL with the 14 current FAQs rewritten for v2 (`site_version = 2`; Trainerize becomes ARK OS; "founding group" removed; the cost answer uses the visitor's price; blood tests paid by the client at any lab) plus questions on the guarantee, medicines, living abroad and time needed from the offer doc, grouped, with `show_on_home` true on 8 to 10 of them.
- [ ] **Step 4: Run, verify PASS. Commit** `feat: program, about, results and FAQ pages`.

### Task 8: Admin additions

**Files:**
- Modify: `public/admin.html`
- Create: `tests/e2e/admin.spec.ts` (runs against a test Supabase user; skipped when `ADMIN_TEST_EMAIL` is unset)

**Interfaces:**
- Consumes: the Task 2 schema; `POST /api/revalidate` from Task 9.
- [ ] **Step 1: Failing e2e tests:** saving pricing writes `v2_price_*` keys and never `price_usd`; the "show both prices" option and the "Visitors in Pakistan" wording are gone ("Visitors in South Asia (PK, IN, BD, LK, NP)" instead); a result cannot be published while `consent_given` is false (the toggle is disabled with a note); when `/api/revalidate` returns 500 the save still succeeds and shows "Saved. It will appear on the site within an hour."
- [ ] **Step 2: Run, verify FAIL.**
- [ ] **Step 3: Implement**, following the repo rule (key, input, read): Cohort panel (next start date, doors open, places left); FAQ group and "show on home"; result fields `age_range`, `focus`, `limits_note`; Resources manager (title, description, type, upload to bucket `images` under `resources/` or paste a link, published, order); YouTube link field replacing the uploaded-video field; profile links; a Pages list (slug, title, status, reviewed and next-review dates, Preview link, buttons Approve and Publish that set status, `reviewed_by = 'Dr. Abdur Rehman Khan'`, `reviewed_at = today`, `next_review_at = today + 12 months`); a read-only change log view. After every save, call `/api/revalidate` with the session's access token and the affected tags.
- [ ] **Step 4: Run, verify PASS. Commit** `feat(admin): cohort, FAQ groups, results fields, resources, pages, change log`.

### Task 9: Revalidation endpoint

**Files:**
- Create: `app/api/revalidate/route.ts`, `tests/unit/revalidate.test.ts`

**Interfaces:**
- Produces: `POST /api/revalidate` with body `{ tags: string[] }` and header `Authorization: Bearer <supabase access token>`. Returns 200 `{ revalidated: tags }`, 401 for a missing or invalid token, 403 when the user's email is not in `ADMIN_EMAILS` (comma-separated env var), 400 for a tag outside `settings|results|faqs|resources|content:<slug>`.
- [ ] **Step 1: Failing tests** for each status above, with `supabase.auth.getUser` mocked.
- [ ] **Step 2: Run, verify FAIL.**
- [ ] **Step 3: Implement** with `revalidateTag`.
- [ ] **Step 4: Run, verify PASS. Commit** `feat: secure on-save revalidation`.

### Task 10: Privacy and terms

**Files:**
- Create: `app/[region]/privacy/page.tsx`, `app/[region]/terms/page.tsx`
- Delete: `public/privacy-old.html`

- [ ] **Step 1: Failing test** in `tests/e2e/pages.spec.ts`: `/terms` contains the guarantee rules exactly as the offer doc's "The Dr. ARK Promise" rules (renamed "The guarantee"; refund only, claims within 7 days after week 16, no refund for any other reason) and no "7 days, PKR 10,000"; `/privacy` lists `page_views` tracking and Vercel country detection and does not mention ipapi.
- [ ] **Step 2: Run, verify FAIL. Step 3: Write the pages** from the old privacy page, updated. **Step 4: PASS. Commit** `feat: privacy and terms`.

### Task 11: Search basics

**Files:**
- Create: `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` (or a static `public/og.jpg` from `photo_hero`), `lib/seo.ts`, `tests/e2e/seo.spec.ts`

**Interfaces:**
- Produces: `pageMetadata(path: string, title: string, description: string): Metadata` with canonical `https://drarkfitness.com<path>` and Open Graph image.
- [ ] **Step 1: Failing tests:** every public page has one `<h1>`, a canonical link, `og:image`; `robots.txt` allows `GPTBot, ClaudeBot, PerplexityBot, Google-Extended` and disallows `/admin.html` and `/api/`; `sitemap.xml` lists every published page and no `/sa/` or `/intl/` paths.
- [ ] **Step 2: FAIL. Step 3: Implement. Step 4: PASS. Commit** `feat: canonical, Open Graph, sitemap and robots`.

**P0 checkpoint:** deploy the branch preview on Vercel, set env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `ADMIN_EMAILS`), send Dr. ARK the preview link. Tasks 12 to 17 continue while he reviews.

### Task 12: Method, condition and GLP-1 pages (P1)

**Files:**
- Create: `app/[region]/method/page.tsx`, `app/[region]/conditions/[slug]/page.tsx`, `app/[region]/glp-1/page.tsx`, `supabase/seed/content_medical.sql`

**Interfaces:**
- Consumes: `<MarkdownPage>`, `getPage`.
- Slugs: `method`, `conditions/insulin-resistance`, `conditions/prediabetes`, `conditions/pcos`, `conditions/fatty-liver`, `glp-1`. Condition pages follow one template: what it is, signs, which tests, what improves it, how the Rebuild helps, sources, when to see your doctor.
- [ ] **Step 1: Failing tests:** an unpublished slug returns 404; a published condition page shows the review stamp with both dates; every page ends with a related page link and the soft WhatsApp line.
- [ ] **Step 2: FAIL. Step 3: Implement**, and write seed drafts with `status = 'pending'`, citing only checked sources (Diabetes Prevention Program, DOI 10.1056/NEJMoa012512; WHO 2004 BMI, DOI 10.1016/S0140-6736(03)15268-3; Morton 2018, DOI 10.1136/bjsports-2017-097608; the 2023 international PCOS guideline). The IDF "1 in 4" figure is left out unless checked. **Step 4: PASS. Commit** `feat: method, condition and GLP-1 pages`.

### Task 13: Free tools (P1)

**Files:**
- Create: `lib/tools.ts`, `tests/unit/tools.test.ts`, `app/[region]/tools/page.tsx`, `app/[region]/tools/[tool]/page.tsx`, `components/ToolForm.tsx`

**Interfaces:**
- Produces: `bmrMifflin(p: { sex: 'male'|'female'; age: number; heightCm: number; weightKg: number }): number`; `tdee(bmr: number, activity: 1.2|1.375|1.55|1.725|1.9): number`; `proteinRange(p: { weightKg: number; heightCm: number; trains: boolean }): { target: number; min: number; max: number }`; `bmiSouthAsian(weightKg: number, heightCm: number): { bmi: number; band: 'underweight'|'healthy'|'increased'|'high' }`; `waistToHeight(waistCm: number, heightCm: number): { ratio: number; band: 'healthy'|'raised'|'high' }`. Tool slugs `tdee, bmr, protein, bmi, waist-to-height`.
- [ ] **Step 1: Failing tests:**
  - `bmrMifflin({sex:'male',age:30,heightCm:180,weightKg:80}) === 1780`; female `age 30, 165 cm, 60 kg` gives `1320.25`.
  - `tdee(1780, 1.55)` is `2759`.
  - `bmiSouthAsian(70,175)` gives bmi `22.86` (2 dp) and `healthy`; `23.0` gives `increased`; `27.5` gives `high`; under `18.5` gives `underweight`.
  - `waistToHeight(85,170)` gives `0.5` and `raised`; `0.49` gives `healthy`; `0.6` gives `high`.
  - `proteinRange({weightKg:80,heightCm:180,trains:true})` gives target `128`, max `176`; `trains:false` gives min `64`. When BMI ≥ 27.5 the reference weight is the weight at BMI 24.9 for that height.
  - Invalid inputs (0, negative, height under 100 cm or over 250 cm) throw a `RangeError`.
- [ ] **Step 2: FAIL. Step 3: Implement**; each tool page explains the result in two plain sentences, says it is an estimate, cites its source, shows a kidney-disease note on the protein tool, records `track('tool_use', slug)`, and ends with "Want help with this? Message Dr. ARK." The waist-to-height source is confirmed before this ships. **Step 4: PASS. Commit** `feat: five free calculators`.

### Task 14: Free Resources page (P1)

**Files:**
- Create: `app/[region]/resources/page.tsx`, `components/ResourceList.tsx`

- [ ] **Step 1: Failing test:** with zero published resources the page says "New guides are being prepared." and the home page's resources link is hidden; published resources are grouped by type, newest first, each with a title, description and a Download or Open button.
- [ ] **Step 2: FAIL. Step 3: Implement. Step 4: PASS. Commit** `feat: free resources page`.

### Task 15: Structured data and AI files (P1)

**Files:**
- Create: `components/JsonLd.tsx`, `lib/schema.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`, `tests/unit/schema.test.ts`

**Interfaces:**
- Produces: `personSchema(s: Settings)`, `businessSchema(s)`, `serviceSchema(s, region)`, `faqSchema(faqs)`, `medicalPageSchema(page)`.
- [ ] **Step 1: Failing tests:** Person/Physician includes name "Dr. Abdur Rehman Khan", PMDC 829867-03-M as an identifier, and `sameAs` with only non-empty profile links; FAQPage contains exactly the visible FAQs of that page; `llms.txt` lists both prices with their regions and links to program, method, about, results, faq; `llms-full.txt` contains the published text of program, method, about and faq.
- [ ] **Step 2: FAIL. Step 3: Implement**, then validate the home, program, faq and one condition page in Google's Rich Results Test and the schema.org validator; drop any type that does not truly describe the page. **Step 4: PASS. Commit** `feat: structured data and llms files`.

### Task 16: Ask your AI section (P1)

**Files:**
- Create: `components/home/AskYourAi.tsx`, `lib/aiPrompt.ts`, `tests/unit/aiPrompt.test.ts`

**Interfaces:**
- Produces: `REVIEW_PROMPT` (the exact prompt in the design doc, with `drarkfitness.com`) and `aiLinks(prompt: string): { chatgpt: string; claude: string; perplexity: string }`.
- [ ] **Step 1: Failing tests:** the prompt text matches the design doc exactly; the Copy review prompt button is the first control; each service link URL-encodes the prompt.
- [ ] **Step 2: FAIL. Step 3: Implement**: small text section, no logos; check by hand that each service pre-fills; any that does not becomes "copies the prompt, then opens the service"; record `track('ai_review_click','home')`. **Step 4: PASS. Commit** `feat: ask your AI review section`.

### Task 17: Project rules and launch checklist

**Files:**
- Modify: `CLAUDE.md`
- Create: `docs/launch-checklist.md`

- [ ] **Step 1: Update `CLAUDE.md`** with each rule change in the design doc's rule-changes table, the new file layout, the new design tokens, and the rule "the website stays small and never becomes a second ARK OS". Keep the copy rules and "never automate" list unchanged.
- [ ] **Step 2: Write `docs/launch-checklist.md`:** copy `v2_` values to base keys and set FAQs to `site_version = 2` only at launch; check what in ARK OS uses the bare `drarkfitness.com` (login redirect URLs, password-reset and invite links) and add redirects such as `/login` to `https://app.drarkfitness.com/login`; point the domain in Vercel (Dr. ARK's go-ahead); submit the sitemap in Search Console; check the pages with a non-JavaScript crawler (`curl`); run Lighthouse and axe in both modes.
- [ ] **Step 3: Commit** `docs: project rules and launch checklist`.

### Task 18: Daily database keep-alive

The website's Supabase project is on the free plan, which pauses after 7 days without database activity (it was paused on 2026-12-01). Dr. ARK chose the free keep-alive over the Pro plan for now.

**Files:**
- Create: `app/api/keepalive/route.ts`, `vercel.json`, `tests/unit/keepalive.test.ts`

**Interfaces:**
- Consumes: `keepalive()` database function from Task 2.
- Produces: `GET /api/keepalive`, run by Vercel Cron daily at `17 3 * * *` (UTC). Returns 200 `{ beatAt }`; 401 unless the request carries `Authorization: Bearer <CRON_SECRET>`; 502 when the database call fails.
- [ ] **Step 1: Failing tests** for the three statuses, with the Supabase RPC mocked.
- [ ] **Step 2: Run, verify FAIL.**
- [ ] **Step 3: Implement** the route (calls `rpc('keepalive')` with the anon key) and `vercel.json` with the cron entry; set `CRON_SECRET` in Vercel.
- [ ] **Step 4: Run, verify PASS.** After deploy, check `heartbeat.beat_at` updates the next day.
- [ ] **Step 5: Commit** `feat: daily database keep-alive`.
