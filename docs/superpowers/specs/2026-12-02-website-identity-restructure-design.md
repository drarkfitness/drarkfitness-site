# Dr. ARK Website: Identity Restructure

Approved direction, 2026-12-02. Replaces the offer-led parts of `2026-12-01-website-design.md` (home page sections 6–8 and 11, the program page, pricing by region, cohorts). The Look v2 design (`2026-12-01-website-look-v2-design.md`) and the copy rules in `CLAUDE.md` still stand.

## Why

The site was built around one offer, the 16-Week Rebuild, with public prices by region. Dr. ARK's offers will change, and he wants to choose the right service for each person in a WhatsApp conversation and send the details privately as a PDF. The website should therefore be **his professional home**, stable for years while offers change underneath it.

## The model

Social media → website → a useful free resource → trust in Dr. ARK → "I want help" → **WhatsApp** → conversation → the right private offer PDF → enrollment.

The website is **professional identity + useful resources + trust + the way to make contact.**

- **Identity:** Dr. Abdur Rehman Khan (Dr. ARK), doctor-led metabolic health and fat-loss coaching for South Asians, in Pakistan and abroad. Final wording is settled in the copy pass.
- **Core problems:** excess weight and fat loss, metabolic health, insulin resistance, prediabetes and type 2 diabetes (lifestyle side), PCOS (lifestyle side), fatty liver, and people on GLP-1 medicines prescribed by their own doctor.
- **Methods, not identities:** nutrition, physical activity, resistance training, cardio fitness, sleep, behaviour change.
- **Coaching is the paid service.** Free resources are useful public material that show how he thinks. They are not a teaching business.

## Decisions (Dr. ARK)

1. No public prices, no "starts from" line. The site says coaching is paid and that options are discussed after a first conversation.
2. No teaching product of any kind: no courses, classes, academy, membership, webinars or cohorts. Public copy simply never frames the site as education; it does not mention teaching even to deny it.
3. The 16-Week Rebuild is no longer the website's identity. It may remain one private offer.
4. Cohorts, doors, places-left and region pricing are removed from the site.
5. "Ask your AI" is removed, with no replacement.
6. The main button stays **"Message Dr. ARK on WhatsApp"**; a shorter "Message Dr. ARK" is allowed where space is tight. No other call-to-action wording.
7. The method is **Assess → Plan → Implement → Review → Adjust**, explained as a sensible, personal coaching process (built around goals, health, lifestyle, preferences, constraints and response over time), never as a proprietary system.
8. Clear boundaries: coaching supports lifestyle, food, activity, weight and habits alongside the person's own medical care. It does not diagnose, prescribe, replace a doctor or give emergency care.
9. Topic pages say "I help people work on …", never "I treat …".
10. GLP-1 stays as a topic because it is genuinely in scope (lifestyle support alongside a prescription from the person's own doctor). It gets extra medical review and must never suggest that Dr. ARK provides GLP-1 treatment.
11. Contact is WhatsApp first; Instagram second. Email and city are not prominent. The location line is "Online coaching for South Asians in Pakistan and abroad".
12. Free resources start as **one page** with three sections. The data underneath is structured so each resource can get its own page later.
13. Old price and cohort fields stay in the database but are **deprecated**: no page, metadata, structured data, `llms.txt` or admin screen may read them.
14. The admin gets a **simple** page text editor. Each page has a **draft** (what Dr. ARK edits) and a separate **live copy** (what visitors see), so editing a live page never changes or hides it. The steps are draft → pending → approved → published, enforced **by the database**, not just the buttons: a page can only be published from `approved`, only by Dr. ARK's admin login, and editing approved text sends it back to draft. No page builder, blocks or visual editor.
15. `llms.txt` is kept only as a short, accurate summary; effort goes into the visible pages and structured data.

## Site map

```
/                         Home
/about                    About Dr. ARK
/method                   How I work
/who-i-help               Who I help (hub)
  /who-i-help/fat-loss
  /who-i-help/metabolic-health
  /who-i-help/insulin-resistance
  /who-i-help/prediabetes-type-2
  /who-i-help/pcos
  /who-i-help/fatty-liver
  /who-i-help/glp-1
/resources                Free resources: Tools · PDFs and checklists · Recommended
/tools/<tool>             The 5 calculators (addresses unchanged; they are live)
/results
/work-with-dr-ark
/faq
/contact
/privacy   /terms
```

Redirects (permanent): `/program` → `/work-with-dr-ark`; `/conditions/<x>` → `/who-i-help/<x>` (`prediabetes` → `prediabetes-type-2`); `/glp-1` → `/who-i-help/glp-1`.

**Menu:** Who I help · How I work · Results · Resources · About · Questions. The header keeps the quiet WhatsApp button. Work With and Contact are reached from buttons, the home page and the footer.

## Home page, in order

1. **Hero:** who Dr. ARK is and what he does, one line on who for, the WhatsApp button, credentials.
2. **Who I help:** the seven topics as short linked lines.
3. **How I work:** the five steps, one line each.
4. **Why Dr. ARK:** credentials, short philosophy, the video frame.
5. **Results:** the evidence cards.
6. **Free resources:** a quiet row (tools, downloads, recommended). Never the largest section.
7. **Work with Dr. ARK:** the invitation and the WhatsApp button.
8. **Questions:** the ones ticked "show on home".

## Topic pages

One authoritative page per topic (no separate "condition" and "guide" versions), in plain words:

- what it is and why it matters
- what lifestyle factors affect it
- what lifestyle change can and cannot do
- when to see a doctor
- how Dr. ARK works on it, within coaching boundaries
- related tools and resources
- references, author, reviewer and review dates
- the closing line "Want help applying this to your own situation?" with the WhatsApp button

## Work with Dr. ARK

What coaching generally involves (the five steps, regular review, WhatsApp support), who it may suit, who it is not for, the boundaries, that it is paid and options are discussed after a first conversation, that every offer explains its terms in writing before payment, and the WhatsApp button.

## Free resources

Three sections on one page:

- **Tools:** the five calculators.
- **PDFs and checklists:** Dr. ARK's own downloads.
- **Recommended:** external books, courses, guidelines, videos and websites he genuinely recommends.

Each resource can be linked from a topic page.

## Legacy dependency audit (2026-12-02)

Everything that carries the old offer, and what happens to it.

| Where | What | Action |
|---|---|---|
| `proxy.ts`, `app/[region]/*`, `lib/region.ts` | Country detection, price cookie, two versions of every page | Remove; pages move to `app/` |
| `lib/types.ts`, `lib/mappers.ts` | `pricePkr/Usd`, splits, `doorsOpen`, `placesLeft`, `nextStartDate`, `parsePrice` | Remove from `Settings`; keys deprecated in the database |
| `lib/format.ts` `fillPrice`, `components/FaqList.tsx` | `{price}` placeholder in questions | Remove |
| `components/home/Hero.tsx`, `Sections.tsx` | "16-Week Rebuild" label, What the 16 weeks include, Guarantee, Price and cohort, link to /program | Rewrite the home page |
| `components/home/AskYourAi.tsx`, `lib/aiPrompt.ts` | "Ask your AI" | Delete |
| `app/[region]/program/page.tsx` | The program page | Delete; redirect to `/work-with-dr-ark`; archive the `program` content row |
| `app/[region]/results/page.tsx` | "results from the 16-Week Rebuild", "finish the program" | Reword |
| `app/[region]/terms`, `content/terms.md` | Program terms, regional price, guarantee, refunds | Rewrite as website terms; offer terms live in each PDF |
| `content/privacy.md` | Country used for prices, "your program" | Reword (country no longer used) |
| `lib/schema.ts` | `serviceSchema` with prices, offers; FAQ answers with prices | Professional service without offers; topic pages as medical web pages with author and reviewer |
| `lib/llms.ts`, `app/llms*.txt` | Program, prices, guarantee, old page list | Short accurate summary; new page list |
| `lib/whatsapp.ts` | "…whether the Rebuild might be suitable for me" | "…would like to ask about coaching" (ref kept) |
| `lib/site.ts` | Menu "Program", `/program`, `/conditions/*`, `/glp-1` patterns | New menu and live-link patterns |
| `lib/medical.ts` | Related link to "The 16-Week Rebuild" | Related links between topics and resources |
| `lib/goals.ts` | FAQ groups "The program", "Price and payment" | New groups: About Dr. ARK, Coaching, Food, Training, Medical, Living abroad |
| `app/sitemap.ts`, `app/llms-full.txt/route.ts` | Old slugs | New slugs |
| `app/globals.css` | `.price-line`, `.program-price` | Delete |
| `public/admin.html` | Pricing (new website) card, Next cohort card, keys in `KEYS`, FAQ groups | Remove the cards and keys; new FAQ groups; add the page text editor and resource section |
| `supabase/seed/*.sql` | Program text, price and guarantee questions, condition slugs | New seed: archive program, move slugs, new questions |
| `CLAUDE.md` | One program, prices per region, places left, Rebuild WhatsApp message | Rewrite those sections |
| `tests/*` | Price, region, cohort and program tests | Remove or rewrite to the new rules |

## Release order

Database first: the migration is backward compatible and runs before the new code deploys; Dr. ARK runs a short check file that must say `ok` on every line; then the code deploys; then the new drafts are added; then he reviews and publishes; then a scan of every public address on the live site confirms nothing from the old offer remains.

## The permanent guard

A test reads every address in the sitemap (plus `llms.txt`, `llms-full.txt`, `robots.txt` and the sitemap itself) and fails if any page, metadata or structured data carries the old offer: prices or currencies, 16-week, Rebuild, guarantee, cohort, places left, waiting list. The same scan can be run against the live site. A separate check on Dr. ARK's own copy rejects wording that presents him as offering teaching; recommended external resources may still name courses.

## Out of scope

Courses or teaching of any kind, cohorts, memberships, newsletter or WhatsApp Channel, chatbot, logins, payments, a blog system, a video library, separate resource pages, the Metabolic Health Check, a page builder, any public price.

## Left to the builder

Exact component structure, how redirects are configured, the migration's details, and test layout, within the rules above.
