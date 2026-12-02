# Identity Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the site from a landing page for the 16-Week Rebuild into Dr. ARK's professional home: who he is, who he helps, how he works, results, free resources and WhatsApp, with no public prices and no trace of the old offer.

**Architecture:** Remove the region and price layer so every page has one version at `app/<page>`. Topic pages reuse the existing database-backed page template under `/who-i-help/<topic>`. New pages (Work With, Contact, Who I Help hub, Resources sections) read their text from the `content` table, so Dr. ARK edits them in the admin. One guard test fails the build if any legacy offer word appears in any public page.

**Tech Stack:** Next.js 16, Supabase, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-02-website-identity-restructure-design.md` (with its legacy dependency audit). Still binding: Look v2 design and `CLAUDE.md` copy rules.

## Global Constraints

- No public price, currency, guarantee, cohort, places, "16-Week", "Rebuild" or "program" (as an offer) anywhere public: pages, metadata, structured data, sitemap, `llms*.txt`, WhatsApp messages.
- Deprecated database keys (`price_*`, `v2_price_*`, `doors_open`, `places_left`, `next_start_date`) are never read by any code.
- Main button text is exactly "Message Dr. ARK on WhatsApp" ("Message Dr. ARK" only where space is tight). WhatsApp message: `Hi Dr. ARK, I saw your website and would like to ask about coaching. (ref: <source>-<page>)`.
- Topic copy says "help … work on", never "treat" or "cure"; every topic page states when to see a doctor.
- No teaching, course, class, academy or membership wording anywhere public.
- Calculator addresses `/tools/<tool>` stay unchanged.
- New text goes in the `content` table (markdown, slug, status); nothing new is published without Dr. ARK.
- JavaScript on the home page stays under 150 KB; Look v2 rules apply to every new page.

## Review Focus

- A page that is still pending (e.g. a topic Dr. ARK has not published): no menu, home, hub, sitemap or `llms.txt` link points to it; its address returns 404.
- Old addresses (`/program`, `/conditions/prediabetes`, `/glp-1`, `/sa`, `/intl`, `?currency=pkr`) shared on Instagram or WhatsApp: each lands on the right new page, not a 404.
- A visitor from Pakistan and one from the UK: identical pages, no currency anywhere.
- The admin opened after the migration: no pricing or cohort card; saving a page draft never publishes it.
- Search data: no `Offer`, `price` or `priceCurrency` anywhere in JSON-LD.

---

### Task 1: The legacy guard and removal of the price and region layer

**Files:**
- Create: `tests/e2e/legacy.spec.ts`
- Delete: `proxy.ts`, `lib/region.ts`, `lib/aiPrompt.ts`, `components/home/AskYourAi.tsx`, `tests/unit/region.test.ts`, `tests/unit/aiPrompt.test.ts`, `tests/e2e/price.spec.ts`
- Move: `app/[region]/**` → `app/**` (delete `app/[region]/layout.tsx`)
- Modify: `lib/types.ts`, `lib/mappers.ts` (drop price, split, doors, places, start date; drop `parsePrice`), `lib/format.ts` (drop `fillPrice`), `components/FaqList.tsx`, `lib/schema.ts` (service without offers; FAQ without price), `lib/llms.ts`, `lib/whatsapp.ts`, `components/home/Sections.tsx` (remove `Includes`, `Guarantee`, `Price`), `app/page.tsx`, `app/globals.css` (delete `.price-line`, `.program-price`), `next.config.ts` (redirect `/sa`, `/intl` → `/`), tests that referenced removed code

**Interfaces:**
- Produces: `Settings` without any price or cohort field; `buildLlmsTxt(s, published)` with no price; `whatsappUrl(number, source, page)` with the new message; `serviceSchema(s)` without `offers`.

- [ ] **Step 1: Write the failing guard test** `tests/e2e/legacy.spec.ts`:

```ts
const PAGES = ['/', '/about', '/method', '/results', '/faq', '/tools', '/tools/bmi', '/resources', '/privacy', '/terms', '/llms.txt', '/llms-full.txt', '/sitemap.xml'];
const LEGACY = /16[- ]week|sixteen weeks|rebuild|\bPKR\b|\bUSD\b|priceCurrency|"price"|guarantee|cohort|places (left|currently)|waiting list|doors open/i;
for (const path of PAGES) {
  test(`${path} carries nothing from the old offer`, async ({ request }) => {
    const res = await request.get(path, { headers: { 'x-fixture': 'default' } });
    expect(res.status()).toBeLessThan(400);
    expect(await res.text()).not.toMatch(LEGACY);
  });
}
test('a visitor from Pakistan and one from the UK get the same home page', async ({ request }) => {
  const pk = await (await request.get('/', { headers: { 'x-vercel-ip-country': 'PK' } })).text();
  const gb = await (await request.get('/', { headers: { 'x-vercel-ip-country': 'GB' } })).text();
  expect(pk.replace(/nonce="[^"]*"/g, '')).toBe(gb.replace(/nonce="[^"]*"/g, ''));
});
```
Unit: `whatsappUrl('923329999875','ig','home')` decodes to `Hi Dr. ARK, I saw your website and would like to ask about coaching. (ref: ig-home)`; `settingsFromRows(rows({ v2_price_pkr: '80000' }))` has no key matching `/price|places|doors|start/i`; `JSON.stringify(serviceSchema(s))` contains no `offers`, `price`.

- [ ] **Step 2: Run and watch them fail.** `npx playwright test tests/e2e/legacy.spec.ts --trace off && npx vitest run` → FAIL on "/" (PKR, guarantee, Rebuild) and the message test.

- [ ] **Step 3: Implement** the deletions, the move and the edits listed. The FAQ fixture answers lose `{price}`.

- [ ] **Step 4: Run all tests.** `npx vitest run && npx playwright test --trace off` → all pass (tests for removed behaviour deleted with it; the ledger lists each deleted test).

- [ ] **Step 5: Commit** `refactor: remove public pricing, regions and Ask your AI; legacy guard`

---

### Task 2: New addresses, menu and redirects

**Files:**
- Create: `app/who-i-help/page.tsx` (hub), `app/who-i-help/[topic]/page.tsx` (`dynamicParams = false`, `generateStaticParams` from `TOPICS`), `app/work-with-dr-ark/page.tsx`, `app/contact/page.tsx`
- Delete: `app/program/`, `app/conditions/`, `app/glp-1/`
- Modify: `lib/medical.ts` → `lib/topics.ts` (`TOPICS`: fat-loss, metabolic-health, insulin-resistance, prediabetes-type-2, pcos, fatty-liver, glp-1, each with title and related tool), `lib/site.ts` (menu: Who I help, How I work, Results, Resources, About, Questions; `CONTENT_PAGE` pattern for `about|method|work-with-dr-ark|who-i-help(/[a-z0-9-]+)?`), `next.config.ts` (permanent redirects: `/program` → `/work-with-dr-ark`, `/conditions/prediabetes` → `/who-i-help/prediabetes-type-2`, `/conditions/:slug` → `/who-i-help/:slug`, `/glp-1` → `/who-i-help/glp-1`), `app/sitemap.ts`, `app/llms-full.txt/route.ts`, `components/EducationalPage.tsx` (closing line "Want help applying this to your own situation?" + main button; related tool link), fixtures (`content` slugs moved)
- Test: `tests/e2e/pages.spec.ts`, `tests/e2e/medical.spec.ts`, `tests/unit/site.test.ts`

**Interfaces:**
- Consumes: Task 1's `Settings`.
- Produces: `TOPICS: { slug; title; tool?: string }[]`; pages read text from content slugs `who-i-help`, `who-i-help/<topic>`, `work-with-dr-ark`, `contact`.

- [ ] **Step 1: Failing tests**
  - Each redirect returns 308 to the right address (request with `maxRedirects: 0`).
  - `/who-i-help/insulin-resistance` (published in fixture) shows the review stamp, the closing line and exactly one primary WhatsApp button; `/who-i-help/fat-loss` (pending in fixture) returns 404 and no page links to it.
  - `/contact` shows the WhatsApp button and an Instagram link, and contains no street address and no email as a primary control.
  - `liveNav([])` labels equal `['Results', 'Resources', 'Questions']`; with all published, the full six in order.
- [ ] **Step 2: Run, watch fail** (`404` for new routes; redirects missing).
- [ ] **Step 3: Implement.** Work With and Contact render their content row through the page template plus, on Contact, the WhatsApp button and Instagram link from settings; a missing or pending row → 404 (Contact falls back to the button and link with no body text, so it always works).
- [ ] **Step 4: Run all tests** → pass.
- [ ] **Step 5: Commit** `feat: who-i-help, work-with and contact pages; redirects from old addresses`

---

### Task 3: Home page in the new order

**Files:** `app/page.tsx`, `components/home/Hero.tsx`, `components/home/Sections.tsx`, `app/globals.css`, `tests/e2e/home.spec.ts`

**Interfaces:** sections `hero, who, how, why, results, resources, work, faq` (data-section values, in this order).

- [ ] **Step 1: Failing test:** `ORDER = ['hero','who','how','why','results','resources','work','faq']` matches the page; `who` lists only published topics; `how` shows exactly five steps Assess, Plan, Implement, Review, Adjust; `resources` is shorter (rendered height) than `results`; exactly one filled WhatsApp button on the first screen.
- [ ] **Step 2: Run, watch fail.**
- [ ] **Step 3: Implement.** Hero label becomes "Dr. Abdur Rehman Khan · Dr. ARK"; headline and lines stay until the copy pass (Task 6); remove "See how the Rebuild works" (link to `/method` as "How I work"). Who I help: linked lines from `TOPICS` filtered by published. How I work: five numbered lines. Work with: two sentences and the main button.
- [ ] **Step 4: Run all tests** → pass.
- [ ] **Step 5: Commit** `feat: home page around Dr. ARK: who I help, how I work, why, results, resources, work with`

---

### Task 4: Database migration and the resources page

**Files:** Create `supabase/migrations/20261202_identity.sql`, `supabase/seed/content_identity.sql`; modify `lib/types.ts` (`Resource.section: 'download' | 'recommended'`), `lib/mappers.ts`, `app/resources/page.tsx`, `components/ResourceList.tsx`, `lib/goals.ts` (FAQ groups), `supabase/README.md`, fixtures, tests

- [ ] **Step 1: Failing tests:** `resourcesFromRows` maps `section` (default `download`); `/resources` shows three headed sections Tools, PDFs and checklists, Recommended, with empty sections hidden; FAQ page groups follow `About Dr. ARK, Coaching, Food, Training, Medical, Living abroad`; `tests/unit/sql.test.ts`: the migration is idempotent (`if not exists`, `drop … if exists`), adds `resources.section` with a check, allows `content.kind` `topic`, renames `conditions/*` and `glp-1` slugs only where the target slug does not exist, sets `program` to `archived`, and contains no `delete`; every FAQ row ends unpublished.
- [ ] **Step 2: Run, watch fail.**
- [ ] **Step 3: Implement** the migration (also: add resource types `checklist`, `book`, `guideline`, `website`; unpublish **every existing FAQ**, site_version 1 and 2, because the live ones carry the price and the guarantee; comment the deprecated keys) and the page. The new FAQs arrive unpublished in Task 6's seed; until Dr. ARK publishes them, the Questions sections are hidden.
- [ ] **Step 4: Run all tests** → pass.
- [ ] **Step 5: Commit** `feat: resources sections; identity migration`

---

### Task 5: Admin

**Files:** `public/admin.html`, `tests/e2e/admin.spec.ts`

- [ ] **Step 1: Failing tests:** no element containing "Pricing" or "cohort"; `KEYS` saved by the Website tab contain no price or cohort key; Pages tab: opening a page shows a text area with its markdown; **Save draft** writes `body_md` and leaves `status` unchanged; **Submit for review** sets `pending`; **Approve** sets `approved`; **Publish** sets `published` with the review fields and calls the revalidate endpoint with `content` and `content:<slug>`; Resources form saves `section`.
- [ ] **Step 2: Run, watch fail.**
- [ ] **Step 3: Implement** with plain HTML and the existing helpers; no editor library.
- [ ] **Step 4: Run all tests** → pass.
- [ ] **Step 5: Commit** `feat(admin): page text editor with review steps; resource sections; pricing and cohort removed`

---

### Task 6: Content drafts for Dr. ARK's review

**Files:** `supabase/seed/content_identity.sql` (all rows `pending`, inserted only where the slug does not exist), `content/terms.md`, `content/privacy.md`, `tests/unit/copy.test.ts`

Drafts: Who I help hub intro; topic pages fat-loss and metabolic-health (new), and the five existing drafts restructured to the topic outline in the spec; Work With (incl. who it may suit, who it is not for, boundaries, "every offer explains its terms in writing before you pay"); Contact intro; About and Method (five steps); FAQs rewritten by the new groups; website terms (offer terms move to each PDF) and privacy (no country use for prices). The GLP-1 draft is marked in its first line `<!-- EXTRA MEDICAL REVIEW: prescription medicines -->`.

- [ ] **Step 1: Failing test** `tests/unit/copy.test.ts` over the seed file and `content/*.md`: no legacy words (Task 1 pattern); no `cure|reverse|treat(s|ing)? (your|the)|guarantee`; no `course|class|academy|membership|webinar|teach`; every topic body contains a "When to see a doctor" heading; GLP-1 body contains "your own doctor".
- [ ] **Step 2: Run, watch fail** (no seed yet).
- [ ] **Step 3: Write the drafts** in simple English (CLAUDE.md copy rules), PubMed-checked references only where a claim needs one; humanizer pass.
- [ ] **Step 4: Run all tests** → pass.
- [ ] **Step 5: Commit** `content: drafts for the identity restructure (pending Dr. ARK review)`

---

### Task 7: Search data, rules and final check

**Files:** `lib/schema.ts` (Person `knowsAbout` from `TOPICS`, `sameAs` from social links; ProfessionalService `areaServed` "Pakistan and worldwide", no offers; topic pages `MedicalWebPage` with `author`, `reviewedBy`, `lastReviewed`; `BreadcrumbList` on inner pages), `lib/llms.ts` (short summary), `CLAUDE.md` (identity, no public price, resources not teaching, boundaries, new pages and files, deprecated keys), `docs/launch-checklist.md`, tests

- [ ] **Step 1: Failing tests:** schema unit tests for the above (no `offers` anywhere; breadcrumb on `/who-i-help/insulin-resistance` lists Home › Who I help › Insulin resistance); legacy guard extended to `/who-i-help`, `/who-i-help/insulin-resistance`, `/work-with-dr-ark`, `/contact`.
- [ ] **Step 2: Run, watch fail.**
- [ ] **Step 3: Implement**; rewrite `CLAUDE.md` sections listed in the spec's audit.
- [ ] **Step 4: Verify:** full suite; production build; screenshots at 390 × 844 and 1512 × 982 in both modes of `/`, `/who-i-help`, a topic, `/work-with-dr-ark`, `/contact`, `/resources`; Lighthouse mobile on `/` (LCP ≤ 2.5 s warm, JS < 150 KB); a final `grep -riE` over `app components lib content public` for the legacy pattern returns nothing outside comments marking deprecated keys.
- [ ] **Step 5: Commit** `feat: search data and rules for the identity restructure`

**Release order:** the branch is merged to `main` only after all seven tasks pass, and Dr. ARK runs the two SQL files right after the deploy (the old code ignores the new columns and slugs, so running them a few minutes early is also safe). Until then the live site stays on Look v2 as it is.

**After the plan:** Dr. ARK runs `20261202_identity.sql` and `content_identity.sql` in Supabase, reviews and publishes the pages in the admin (GLP-1 last, with extra care), and adds 2–3 PDFs and some recommended links under Resources.
