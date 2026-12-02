# CLAUDE.md — Dr. ARK Fitness website

Project notes for Claude Code. Read this before changing anything.

---

## What this is

The professional home of **Dr. Abdur Rehman Khan (Dr. ARK)**, MBBS, RMP, PMDC 829867-03-M, NASM Certified Personal Trainer, Precision Nutrition Level 1, plus the private admin page. Online coaching for South Asians in Pakistan and abroad.

**Identity:** doctor-led metabolic health and fat-loss coaching for South Asians. He helps people work on fat loss, metabolic health, insulin resistance, prediabetes and type 2 diabetes, PCOS, fatty liver, and life on GLP-1 medicines prescribed by their own doctor. Nutrition, exercise, sleep and habits are his methods, not separate identities.

**The model:** social media → the website → a useful free resource → trust in Dr. ARK → WhatsApp → a conversation → the right private offer PDF → coaching. **Coaching is the paid service.** Offers, prices and durations live in private PDFs and change without touching the website. **No public prices, no fixed program on the site.**

**Free resources** (calculators, PDFs, recommended reading) are useful public material that show how he thinks. They are **not a teaching business**: no courses, classes, academy, membership or webinars, and public copy never frames the site as education.

**The deciding rule:** the site feels like a credible doctor's practice with useful information, never a landing page that pressures someone into buying.

**The website stays small:** public pages, a content database, the simple admin, analytics and WhatsApp. It must never grow into a second ARK OS. The ARK OS app repo and its Supabase project are never touched from here.

Design and plans: `docs/superpowers/specs/2026-12-02-website-identity-restructure-design.md` (current direction, with the legacy audit), `docs/superpowers/specs/2026-12-01-website-look-v2-design.md` (look), `docs/superpowers/plans/`.

---

## Files

| Path | What it is |
|---|---|
| `app/...` | Every public page, one version each. `/who-i-help/[topic]` for the seven topics in `lib/topics.ts`. |
| `lib/data.ts`, `lib/source.ts`, `lib/mappers.ts` | All reads from Supabase, cached with tags. Pages are read **only** from the `content_public` view (live copies). Tests read `tests/fixtures/*.json` when `DATA_SOURCE=fixture`. |
| `lib/site.ts` | The menu, and `isLive()`: links to database pages appear only once published. |
| `next.config.ts` | Image settings and permanent redirects from old addresses (`/program`, `/conditions/*`, `/glp-1`, `/sa`, `/intl`). |
| `app/api/revalidate` | The admin calls this after a save so pages refresh at once. Admins are listed in `ADMIN_EMAILS`. |
| `app/api/keepalive` | Daily Vercel Cron ping (`vercel.json`) so the free Supabase project does not pause. Needs `CRON_SECRET`. |
| `public/admin.html` | The private admin at `/admin.html` (Supabase Auth). Plain HTML, edited directly. |
| `content/*.md` | Privacy and terms text. |
| `supabase/migrations`, `supabase/checks`, `supabase/seed` | SQL Dr. ARK runs in the Supabase SQL editor, in the order in `supabase/README.md`. |
| `tests/support/legacy.ts`, `scripts/check-live.mts` | The permanent guard against the old offer, in tests and against the live site (`npm run check:live`). |

Next.js 16 (App Router, TypeScript). This version has breaking changes: read `node_modules/next/dist/docs/` before using an API (see `AGENTS.md`). Cache Components is off on purpose.

Tests: `npm test` (Vitest: `tests/unit`, and `tests/db`, which runs the real migrations in an in-memory Postgres) and `npm run test:e2e` (Playwright, `tests/e2e`, builds with fixtures and tracking off).

---

## How content works

Content lives in the website's Supabase project. Short settings are in `site_content` (key/value). Long page text is markdown in `content`, with a slug.

**Every page has a draft and a live copy.** `title`, `description`, `body_md` are the draft Dr. ARK edits; `published_title`, `published_description`, `published_md` are what visitors see. `status` is the draft's review state: `draft → pending → approved → published` (or `archived`). **The database enforces it:** signed-in users can only edit the draft text; status and the live copy change only through `content_submit`, `content_approve`, `content_publish` and `content_archive`, which check the admin login and the current state. A page is published only from `approved`; editing approved or live text sends it back to draft without touching the live page. Visitors read the `content_public` view, never the table.

**Deprecated settings, never to be read again:** `price_*`, `v2_price_*`, `doors_open`, `places_left`, `next_start_date`. They stay in the database only to avoid a destructive migration.

If you add a new editable field, do all three:
1. Add the key to `site_content` or a column to a table (a migration in `supabase/migrations`, tested in `tests/db`)
2. Add an input for it in `public/admin.html`
3. Read it in `lib/mappers.ts` and use it in a page

Otherwise Dr. ARK cannot edit it himself, which defeats the point.

---

## Design system

Look v2 (`docs/superpowers/specs/2026-12-01-website-look-v2-design.md`). **Governing principle:** the visual hierarchy comes from typography, photography, spacing and alignment, not from effects. If removing an effect makes the page cleaner without reducing usability, remove it. A polished doctor's professional website that happens to sell a coaching program, never a sales page dressed up as a doctor's website.

Light and dark mode, chosen by the device and switchable (saved in a `theme` cookie). The top band (the home hero and every inner page's header, `.band`) is always dark (`--band #070B16`); everything below it follows the mode. The header sits transparently over the band until you scroll past it.

```
                light       dark
--bg            #FBFAF8     #070B16    page background
--card          #FFFFFF     #0D1B3E    cards
--text          #0D1B3E     #F1EDE6    text
--muted         #4A5468     #A9B0BF    secondary text
--gold-text     #856918     #DCC377    small gold text (AA at 12px on paper and white)
--gold-line     #C9A84C     #DCC377    thin rules and marks only
--green         #2E7D5B     #4FB286    positive change only
```

**Fonts:** Outfit for headlines (bold, sentence case) and body (17px on phones); one word per headline may be Cormorant Garamond italic in gold; JetBrains Mono for numbers and small spaced-capital labels.

**Rules**
- Corner radius 4px. 1px hairline borders, no drop shadows.
- Gold is an accent: lines, small marks, one italic word. Never large fills, never a gold box around the price or guarantee.
- Visual weight falls down the home page: hero, results and Why Dr. ARK are strongest; later sections are plainer.
- Section labels (`.section-label`, "01 / Results") stay small and quiet; the headline leads.
- Effects, kept minimal: fade-and-rise on scroll (CSS scroll-driven animation only, progressive enhancement: content is fully visible without it), the gold scroll-progress line and the header blur run on phones and desktop; the 2px hover lift is desktop only. Nothing moves under `prefers-reduced-motion`. No cursor glow, no animation library, no typing, marquee or count-up effects.
- Dr. ARK's photo is part of the hero band (a real `next/image`, eager, high priority, faded with a CSS mask), never in a box.
- Nothing below 12px. WCAG AA contrast in both modes.

**The marker row** (`.marker`) is the signature component: a compact readout of a client's change for weight, waist or HbA1c: `LABEL  start → end unit  change`. No progress bar. The numbers stand on their own.

---

## Copy rules — these matter more than the code

**Simple English.** Dr. ARK asked for this specifically. A 14-year-old should understand every sentence. No "clinically appropriate", "individualised", "adherence", "progressive overload". Short sentences.

**Never invent numbers.** No fake statistics, star ratings, client counts, or success rates. Multiple reviewers have suggested adding these. The answer is always no — he is a licensed doctor publishing health claims.

**Never claim to cure or reverse.** Not insulin resistance, not diabetes, not fatty liver. Say "improve", "manage", "lower your risk".

**Fat loss is energy balance.** Do not write copy implying broken metabolism is why someone cannot lose weight. The honest framing, already used on the page: losing fat means eating less than your body uses; the hard part is *why* that has been difficult — sleep, stress, medicines, health problems, food environment.

**Cultural specificity is the differentiator.** Roti, rice, daal, chai, dawats, shaadis, Ramadan. Use real words, not "traditional foods".

**No supplement claims, no prescribing claims.** He supports clients whose own doctor prescribes GLP-1s. He does not prescribe for coaching clients.

**Help, not treat.** Topic pages say "I help people work on…", never "I treat…". Every topic page has a "When to see a doctor" section and keeps the person's own doctor in charge. The GLP-1 page gets extra medical review.

**No public offer.** No price, currency, guarantee, cohort, places, fixed duration or program name in public copy. Coaching is paid; the options and terms come in writing after a first conversation. `tests/unit/copy.test.ts` and the legacy guard enforce this.

---

## Things deliberately NOT built — do not add without asking

- A chatbot, client logins, online card payments
- Star ratings or review widgets
- An on-page lead form (WhatsApp clicks are counted by page and source instead)
- Public prices, a pricing page, cohorts or a countdown
- Courses, classes, an academy, a membership or a newsletter
- A page builder or visual editor in the admin
- A floating WhatsApp button
- localStorage or sessionStorage on the public site (cookies only)
- The Metabolic Health Check is planned but ships switched off until its scoring, wording and data flow are verified and Dr. ARK approves it

---

## Conversion architecture

- The main button is **"Message Dr. ARK on WhatsApp"** ("Message Dr. ARK" only where space is tight). Everything else is a quieter text link. One main button per screen.
- WhatsApp messages read: `Hi Dr. ARK, I saw your website and would like to ask about coaching. (ref: <source>-<page>)`.
- Topic and educational pages end with a related tool and page, then "Want help applying this to your own situation?" and the main button.
- Contact: WhatsApp first, Instagram second. No street address or email as a main contact. Location line: "Online coaching for South Asians in Pakistan and abroad".
- WhatsApp number: from `site_content.whatsapp_number` (default `923329999875`).

---

## Rules that changed with the new site (December 2026)

| Old rule | New rule | Decided by |
|---|---|---|
| The site has one job: turn followers into WhatsApp chats | Authority and AI readability first, WhatsApp as the way to act | Dr. ARK |
| One CTA everywhere: "Get Started" | Main button "Message Dr. ARK on WhatsApp", other links quiet | Dr. ARK |
| The six-question form sits on the page | Removed; WhatsApp clicks counted by page and source | Builder, approved |
| No quiz or assessment | Metabolic Health Check allowed, behind a switch | Dr. ARK |
| No framework, build step or npm | Next.js with a build step | Builder, approved |
| Light mode only | Light and dark | Dr. ARK |
| Almost no animation | Minimal scroll and hover effects (Look v2: cursor glow removed, scroll fade on phones too) | Dr. ARK |
| Fixed section order | Home page order in the design doc | Dr. ARK |
| The site sells one program, the 16-Week Rebuild, with prices by region | The site is Dr. ARK's professional home; offers and prices are private PDFs (December 2026) | Dr. ARK |
| Educational pages end with one soft line, never a big button | They end with "Want help applying this to your own situation?" and the main button | Dr. ARK |
| Publishing sets a page's status directly | Draft and live copies, review steps enforced by the database | Dr. ARK |

---

## Mobile first, always

Most traffic is Instagram on Android over mobile data in Pakistan.

- Design and test at phone width first
- Home page budget: main content in under 2.5 s on a mid-range Android over 4G, under 150 KB of JavaScript
- Tap targets 44px minimum

---

## When in doubt

- Prefer removing something over adding something.
- Prefer plain text over a clever component.
- If a change would make the site slower, it needs a good reason.
- If a change makes a claim Dr. ARK cannot defend as a doctor, do not make it.

---

## Long-term direction — read before making structural choices

Dr. ARK is moving to a MacBook and wants automated content generation with his approval: articles, tools, lead magnets, programs.

**Architecture principle: the front end is disposable, the database is permanent.**

The rules that matter when changing anything:

1. **Never hardcode content that might be generated or edited.** It goes in Supabase.
2. **Anything publishable needs a status**, not a boolean: `draft / pending / approved / published / archived`.
3. **Store markdown, never HTML.** Stored HTML locks content to today's CSS.
4. **Every article and page needs a slug** from the moment it is created.
5. **Nothing goes live without Dr. ARK approving it.** Same rule as his client plans.

The `content`, `programs`, `subscribers` and `automation_log` tables exist. The new site uses `content` for page text; use these tables rather than inventing new ones.

**Never automate:** client results, testimonials, medical claims, or replies to leads.

The Next.js front end uses templates (one educational page template, one tool template), so new content needs no new code.
