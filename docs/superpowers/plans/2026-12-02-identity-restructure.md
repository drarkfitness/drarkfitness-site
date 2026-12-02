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

- [ ] **Step 1: Write the failing guard test** `tests/e2e/legacy.spec.ts`. It reads **every address in the sitemap** (so newly published pages are covered automatically), plus a short fixed list of things not in the sitemap, and scans the full HTML of each (visible text, metadata, JSON-LD):

```ts
const EXTRA = ['/sitemap.xml', '/llms.txt', '/llms-full.txt', '/robots.txt'];
const LEGACY = /16[- ]week|sixteen weeks|rebuild|\bPKR\b|\bUSD\b|priceCurrency|"price"|"offers"|guarantee|cohort|places (left|currently)|waiting list|doors open/i;

async function publicPaths(request) {
  const xml = await (await request.get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)?<\/loc>/g)].map((m) => m[1] || '/');
  expect(paths.length).toBeGreaterThan(5);
  return [...new Set([...paths, ...EXTRA])];
}

test('nothing public carries the old offer', async ({ request }) => {
  for (const path of await publicPaths(request)) {
    const res = await request.get(path);
    expect(res.status(), path).toBeLessThan(400);
    expect(await res.text(), path).not.toMatch(LEGACY);
  }
});
```
The same paths-and-scan logic lives in `tests/support/legacy.ts` and is also run by `npm run check:live` (`scripts/check-live.mjs`) against `https://drarkfitness.com` after each release.
Also: a visitor from Pakistan and one from the UK get the same home page (compare HTML with `x-vercel-ip-country: PK` and `GB`).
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

### Task 4: Backward-compatible migration, page versions with a database review gate, and the resources page

**Files:** Create `supabase/migrations/20261202_identity.sql`, `supabase/checks/20261202_identity_check.sql`, `tests/db/identity.test.ts` (runs the migrations in an in-memory Postgres, PGlite, added as a **dev** dependency only); modify `lib/source.ts` (public reads use the live copy), `lib/types.ts` (`Resource.section: 'download' | 'recommended'`), `lib/mappers.ts`, `app/resources/page.tsx`, `components/ResourceList.tsx`, `lib/goals.ts` (FAQ groups), `supabase/README.md`, `vitest.config.ts` (include `tests/db`), fixtures, tests

**The content model after this task**
- Draft fields: `title`, `description`, `body_md` (what Dr. ARK edits) and `status`, the draft's review state: `draft → pending → approved → published` (`published` means the draft equals the live copy), or `archived`.
- Live copy: `published_title`, `published_description`, `published_md`, `published_at`. **Visitors only ever see the live copy**: a page is public when `published_md is not null and status <> 'archived'`.
- Editing the text of a live page changes only the draft (its status becomes `draft`); the live copy and the page stay online until a new version is published.
- `status` and the live copy change **only** through four `security definer` functions, each checking `public.is_admin()` and the current state: `content_submit(slug)` draft→pending; `content_approve(slug)` pending→approved; `content_publish(slug)` approved→published (copies the draft to the live copy, sets reviewed_by, reviewed_at, next_review_at); `content_archive(slug)` any→archived. A call from the wrong state raises an error.
- Signed-in users may update only `title`, `description` and `body_md` (column privileges). A trigger resets `pending` or `approved` to `draft` when the draft text changes (so the approved text is exactly what gets published) and rejects any change to `status` or the live copy that does not come from one of the functions.

**Backward compatible with the code that is live when it runs:** it only adds columns, functions, privileges and a trigger; rows already `published` get their live copy filled from their current text (the old code reads `status = 'published'` and `body_md`, unchanged for them); only unpublished slugs move; no `delete`.

- [ ] **Step 1: Failing tests**
  - `tests/db/identity.test.ts` (PGlite, with a stub `auth.jwt()` reading a test setting): applying `20261201_v2_website.sql` then `20261202_identity.sql` succeeds, and the new one applied twice succeeds; a published row keeps `status = 'published'` and gets `published_md = body_md`; as the admin, `content_publish` on a `draft`, `pending` or `published` row raises; `submit → approve → publish` works and copies the text; editing `body_md` of a published row leaves `published_md` unchanged and sets `status = 'draft'`; editing an `approved` row's text sets it back to `draft`; a direct `update content set status = 'published'` as the authenticated role is refused; the functions called by a signed-in non-admin raise; every FAQ ends unpublished; `resources.section` exists with its check; `program` is `archived`.
  - `resourcesFromRows` maps `section` (default `download`); `/resources` shows Tools, PDFs and checklists, Recommended, hiding empty sections; FAQ groups follow `About Dr. ARK, Coaching, Food, Training, Medical, Living abroad`; the public source reads `published_*` and never `body_md`.
- [ ] **Step 2: Run and watch them fail.**
- [ ] **Step 3: Implement** the migration (also: resource types `checklist`, `book`, `guideline`, `website`; `content.kind` may be `topic`; rename `conditions/*` and `glp-1` slugs to `who-i-help/*` only where unpublished and the target does not exist; archive `program`; unpublish **every existing FAQ**, since the live ones carry the price and the guarantee; comment the deprecated keys), the check file (a few `select` queries that each return `ok` when the migration is in place), the source change and the resources page.
- [ ] **Step 4: Run all tests** → pass.
- [ ] **Step 5: Commit** `feat: page versions with a database-enforced review gate; resources sections; identity migration`

---

### Task 5: Admin

**Files:** `public/admin.html`, `tests/e2e/admin.spec.ts`

- [ ] **Step 1: Failing tests:** no element containing "Pricing" or "cohort"; `KEYS` saved by the Website tab contain no price or cohort key; Pages tab: opening a page shows its **draft** text and, if live, the note "The live version stays unchanged until you publish"; **Save draft** sends only `title`, `description`, `body_md`; **Submit for review**, **Approve** and **Publish** call `content_submit`, `content_approve`, `content_publish` (never a direct status update); only the button for the next allowed step is shown; after Publish the revalidate endpoint is called with `content` and `content:<slug>`; a refused step shows the database's error; Resources form saves `section`.
- [ ] **Step 2: Run, watch fail.**
- [ ] **Step 3: Implement** with plain HTML and the existing helpers; no editor library.
- [ ] **Step 4: Run all tests** → pass.
- [ ] **Step 5: Commit** `feat(admin): page text editor with review steps; resource sections; pricing and cohort removed`

---

### Task 6: Content drafts for Dr. ARK's review

**Files:** `supabase/seed/content_identity.sql` (all rows `pending`, inserted only where the slug does not exist), `content/terms.md`, `content/privacy.md`, `tests/unit/copy.test.ts`

Drafts are inserted as draft text with status `pending` and no live copy, so nothing appears until Dr. ARK publishes it. Drafts: Who I help hub intro; topic pages fat-loss and metabolic-health (new), and the five existing drafts restructured to the topic outline in the spec; Work With (incl. who it may suit, who it is not for, boundaries, "every offer explains its terms in writing before you pay"); Contact intro; About and Method (five steps); FAQs rewritten by the new groups; website terms (offer terms move to each PDF) and privacy (no country use for prices). The GLP-1 draft is marked in its first line `<!-- EXTRA MEDICAL REVIEW: prescription medicines -->`.

- [ ] **Step 1: Failing test** `tests/unit/copy.test.ts` over the seed file and `content/*.md`: no legacy words (Task 1 pattern); no `cure|reverse|treat(s|ing)? (your|the)|guarantee`; no wording that presents Dr. ARK as offering teaching (`my course`, `our course`, `join the course`, `enrol`, `classes`, `academy`, `membership`, `webinar`, `I teach`) in his own copy (seed text, `content/*.md`, component text); recommended external resources may name courses; every topic body contains a "When to see a doctor" heading; GLP-1 body contains "your own doctor".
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

**Release order (database first):**
1. All seven tasks pass on the branch; nothing is merged yet.
2. Dr. ARK runs `20261202_identity.sql` in Supabase. It is backward compatible, so the live site keeps working (only the old admin's Publish button stops working until step 4).
3. Dr. ARK runs `supabase/checks/20261202_identity_check.sql`; every line must say `ok`.
4. The branch is merged to `main` and Vercel deploys it.
5. Dr. ARK runs `content_identity.sql` (the new drafts).
6. Dr. ARK reviews and publishes pages and questions in the admin (GLP-1 last, with extra care).
7. `npm run check:live` scans every public address on drarkfitness.com for anything from the old offer.

**After the plan:** Dr. ARK adds 2–3 PDFs and some recommended links under Resources.
