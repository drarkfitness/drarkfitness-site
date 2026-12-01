# CLAUDE.md — Dr. ARK Fitness website

Project notes for Claude Code. Read this before changing anything.

---

## What this is

The public website for Dr. ARK Fitness, plus the private admin page.
Owner: **Dr. Abdur Rehman Khan (Dr. ARK)**, MBBS, RMP, PMDC 829867-03-M. Based in Peshawar, Pakistan.

The business sells one program: **The 16-Week Rebuild with Dr. ARK**: doctor-led lifestyle coaching for insulin resistance, prediabetes, PCOS and fatty liver, 8 places per cohort.

**What the site is for:** Google and AI tools can accurately understand who Dr. ARK is and what he offers, and a visitor trusts him within a minute and messages him on WhatsApp. Sales happen in DMs and on WhatsApp; the site supports them.

**The deciding rule:** the site feels like a credible doctor's practice with useful information, never a landing page that pressures someone into buying.

**The website stays small:** public pages, a content database, the simple admin, analytics and WhatsApp. It must never grow into a second ARK OS. The ARK OS app repo and its Supabase project are never touched from here.

Design and plan: `docs/superpowers/specs/2026-12-01-website-design.md`, `docs/superpowers/specs/2026-12-01-offer-and-copy.md`, `docs/superpowers/plans/2026-12-01-new-website.md`.

---

## Files

| Path | What it is |
|---|---|
| `app/[region]/...` | Every public page. `region` is `sa` or `intl`, chosen by `proxy.ts`; it never appears in URLs. |
| `proxy.ts` | Picks the price region (`?currency=pkr|usd`, then cookie, then Vercel country) and rewrites. |
| `lib/data.ts`, `lib/source.ts`, `lib/mappers.ts` | All reads from Supabase, cached with tags. Tests read `tests/fixtures/*.json` when `DATA_SOURCE=fixture`. |
| `app/api/revalidate` | The admin calls this after a save so pages refresh at once. Admins are listed in `ADMIN_EMAILS`. |
| `app/api/keepalive` | Daily Vercel Cron ping (`vercel.json`) so the free Supabase project does not pause. Needs `CRON_SECRET`. |
| `public/admin.html` | The private admin at `/admin.html` (Supabase Auth). Plain HTML, edited directly. |
| `content/*.md` | Privacy and terms text. |
| `supabase/migrations`, `supabase/seed` | SQL Dr. ARK runs in the Supabase SQL editor. |
| `public/og.png` | Link-preview image. |

Next.js 16 (App Router, TypeScript). This version has breaking changes: read `node_modules/next/dist/docs/` before using an API (see `AGENTS.md`). Cache Components is off on purpose.

Tests: `npm test` (Vitest, `tests/unit`) and `npm run test:e2e` (Playwright, `tests/e2e`, builds with fixtures and tracking off).

---

## How content works

Content lives in the website's Supabase project. Short settings are in `site_content` (key/value); new-site values use `v2_` keys until launch. Long page text is markdown in `content` with a slug and a status (`draft / pending / approved / published / archived`); only `published` pages appear, and only Dr. ARK publishes, from the admin's Pages tab, which records the review date and the next review date.

If you add a new editable field, do all three:
1. Add the key to `site_content` or a column to a table (a migration in `supabase/migrations`)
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

---

## Things deliberately NOT built — do not add without asking

- A chatbot, client logins, online card payments
- Star ratings or review widgets
- An on-page lead form (WhatsApp clicks are counted by page and source instead)
- A floating WhatsApp button
- localStorage or sessionStorage on the public site (cookies only)
- The Metabolic Health Check is planned but ships switched off until its scoring, wording and data flow are verified and Dr. ARK approves it

---

## Conversion architecture

- The main button everywhere is **"Message Dr. ARK on WhatsApp"**. Everything else is a quieter text link. One main button per screen.
- WhatsApp messages read: `Hi Dr. ARK, I saw your website and wanted to ask whether the Rebuild might be suitable for me. (ref: <source>-<page>)`.
- Educational pages end with a related page and one soft line, never a big button.
- Each visitor sees one price: PKR for PK, IN, BD, LK, NP; USD everywhere else. Never both on a page. The country the client lives in is confirmed on WhatsApp before payment.
- Places left show only while doors are open and places are above zero. Never "only [n] left", countdowns or exclamation marks.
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
