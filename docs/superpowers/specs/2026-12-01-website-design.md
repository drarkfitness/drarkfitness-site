<!-- Exported from the Claude Docs document https://claude.ai/artifact/TtD5JcJUQb66MtEwNvttjA on 2026-12-01. The online doc is the source of truth; re-export after changes. -->
# Dr. ARK Website: Design v1
 ·

## Purpose
The new site exists so that Google and AI tools can accurately understand who Dr. ARK is, his credentials, his program, who it is for and where to find him, and so that a visitor trusts him within a minute and messages him on WhatsApp. Whether an AI tool recommends him is outside anyone's control; being understood and findable is not. When two goals conflict, one rule decides: the site should feel like a credible doctor's practice with useful information, never a landing page that pressures someone into buying. Sales happen in Instagram and TikTok DMs and on WhatsApp; the site supports them and is not the main sales channel.
**Goals**
- AI assistants (ChatGPT, Gemini, Perplexity, Claude) can answer correctly who Dr. ARK is, what the Rebuild is, who it is for, and how to contact him.

- A short, calm home page that a visitor reads in about a minute, with real client results near the top.

- Depth pages behind it for the method, the program, each condition and the free tools.

- A professional look with light and dark modes, gentle hover and scroll effects, and a soft cursor light.

- Dr. ARK edits photos, results, prices, places and FAQs himself from the admin page he already has.

The website stays small: fast public pages, a content database, the simple admin, analytics and WhatsApp. It must not grow into a second ARK OS. **Not in this build:** articles and a blog, paid ads tracking, a chatbot, online card payments, logins for clients.
**It fails, even if it works, if:** it reads as pushy or salesy; it is slow on a phone in Pakistan; any page shows a made-up number, a fake result or a cure claim; the content AI tools read is different from what people see; or Dr. ARK cannot change his own price and results without a developer.

## Decisions
The first list is Dr. ARK's own decisions. The second is the builder's calls, which he can change.
**Decided by Dr. ARK**
- A new website, built fresh, in the existing website repo. The ARK OS app repo is never touched.

- Positioning: doctor-led metabolic health coaching (insulin resistance and what grows from it), using lifestyle medicine. Weight loss and physique are results, never the headline.

- Content comes from the offer doc, The 16-Week Rebuild: Offer and Copy v1.

- Short home page; depth on separate pages. Client results high on the page. More questions than five, reusing the current site's questions.

- Price shown automatically by the visitor's country, one price only: PKR 80,000 in Pakistan, India, Bangladesh, Sri Lanka and Nepal; USD 499 everywhere else.

- Guarantee: refund only, if the client follows 80% of the plan and misses the goal agreed on the call.

- No free report review. Free tools instead (TDEE, BMR, protein, BMI with South Asian limits, waist-to-height), with evidence-based settings, plus the free Metabolic Health Check as a lead tool only.

- A Free Resources section: PDFs, diet charts, links to courses and more, added over time from the admin.

- Media: one photo of Dr. ARK, one welcome video hosted on YouTube and played on the site, and 3 to 4 client results with consented pictures, all supplied by Dr. ARK.

- Calm, professional, not salesy. Light and dark mode, hover effects, a soft light that follows the cursor, and scroll effects. Asfand Khan Fitness is the reference for the feel.

- Keep and reuse the existing admin page for editing.

- A small "Ask your AI to review this program" section near the bottom, with a neutral prompt.

- The domain is linked after the site is built and approved.

**Builder's calls**
- Built with Next.js, which the repo's own notes already plan for. Taken as approved with the go-ahead to build; say so if not.

- Every page's important content is in the HTML the server sends, so it never depends on JavaScript to appear. Pages are cached, and saving in the admin refreshes the affected pages straight away.

- Long page text is kept in the database as markdown, as the repo's long-term rule says, with a medical review step for health pages.

- The admin gains the fields listed under Admin and data.

- The on-page lead form is dropped; WhatsApp clicks are counted by page and source. Lead capture can be added back later without rebuilding.

- New values go into new keys until launch, so the old site is not changed during the build.

- The Metabolic Health Check ships switched off and is turned on only after it is verified.

- Fonts and colours stay with the current design system, adapted for dark mode.

- The cursor light and heavier effects switch off on phones and for visitors who turn off motion.

## Approaches
Next.js with pages built as plain HTML from the existing database was chosen, because AI tools read plain HTML best and the existing admin keeps working unchanged.

|Approach
|
 |What it is
 |Trade-off
 |Verdict
 |
|**Next.js, static pages refreshed from Supabase**
|
 |The server sends each page as complete HTML built from the database and caches it; saving in the admin refreshes the affected pages. The existing admin page writes to the same database
 |Every word is readable by AI crawlers; fast on phones; admin edits appear within minutes. Needs a build step, which the current site avoids
 |**Chosen**
 |
|Hand-written HTML, like today
|
 |One HTML file per page, content loaded by JavaScript
 |No build step, but AI crawlers miss content loaded by JavaScript (the audit's main finding), and 20+ pages become hard to keep consistent
 |Rejected
 |
|Website builder (Framer, Webflow, Wix)
|
 |Drag-and-drop pages
 |Easy visual editing, but a monthly fee, less control over AI files and structured data, and the existing admin and database would be left behind
 |Rejected
 |

## Site map
About 20 public pages in three groups sit under a short home page, and every one of them ends in the same WhatsApp button.

_[Diagram in the online doc: Site map · home, 3 page groups, behind the scenes]_
The menu shows Program, Method, Results, About, Free tools and Questions; condition pages are reached from the home page, the method page and search. The admin page and the AI files are not in the menu.

## Home page
Eleven short sections with results second and Dr. ARK's credibility third. Words come from the copy section of the offer doc, shortened; anything marked "admin" is edited from the admin page.

|#
|
 |Section
 |What it holds
 |Source
 |
|1
|
 |Hero
 |Small label "Dr. ARK's 16-Week Rebuild"; headline "Bring your sugar down. Lose the belly. Keep eating roti."; identity line "Doctor-led metabolic health coaching for South Asians"; one line on lifestyle-based coaching for metabolic health, body composition and fitness; main button "Message Dr. ARK on WhatsApp", text link "See how the Rebuild works"; credentials line; Dr. ARK's photo
 |Offer doc; photo from admin
 |
|2
|
 |Client results
 |Up to 3 result cards (starting point, time period, measured changes, the client's words), link to all results. Hidden until at least one published, consented result exists
 |Admin (client results)
 |
|3
|
 |Why Dr. ARK
 |The welcome video (YouTube, plays on the page when tapped), two sentences of his story, MBBS, PMDC number, NASM, Precision Nutrition, link to About
 |Offer doc; photo from admin
 |
|4
|
 |Who it is for
 |Six short lines (sugar or HbA1c creeping up, insulin resistance or prediabetes, PCOS, fatty liver, belly fat, family history), then one calm line on why earlier attempts may not have lasted: food, exercise, sleep, stress and medical factors usually need to be handled together, and a plan that leaves one out is hard to keep
 |Offer doc
 |
|5
|
 |How it works
 |Three steps: we talk, your plan, I check every week. Link to the method page
 |Offer doc
 |
|6
|
 |What you get
 |Titled "What the 16 weeks include": eight one-line items, then "Practical guides are included where useful" in place of a bonus list. Link to the program page
 |Offer doc
 |
|7
|
 |The guarantee
 |Two plain sentences and a link to the full terms on the program page. No badge, box or "100%"
 |Offer doc
 |
|8
|
 |Price and places
 |"Next cohort": the start date and "[n] places currently available" while doors are open, then one price for the visitor's country and the two-payment option. "Join the waiting list" when closed. Never "only [n] left"
 |Admin (pricing, cohort)
 |
|9
|
 |Questions
 |The questions Dr. ARK ticks "show on home" in the admin (about 8 to 10), then "See all questions" to /faq
 |Admin (FAQs)
 |
|10
|
 |Free tools and resources
 |A quiet row: the five calculators and a link to Free Resources
 |Fixed; resources from admin
 |
|11
|
 |Ask your AI
 |"Want a second opinion?" with Copy review prompt as the main control, plus ChatGPT, Claude and Perplexity buttons
 |Fixed
 |

Always visible: a top bar (logo, menu, light and dark switch, WhatsApp button) and a thin gold line at the top that fills as you scroll. WhatsApp appears in the top bar, the hero and the end of the page; there is no floating button.
**Buttons:** the main button is always "Message Dr. ARK on WhatsApp". Everything else (see how it works, the tools, the health check when switched on) is a secondary text link. One main button per screen.
**Tone rules for the page:** explain and invite; no countdown timers, no "only today", no capital-letter shouting, no exclamation marks. Places left is shown only when it is true, and the admin hides it automatically when doors close or places reach zero. Visual weight falls down the page: the hero, results and Why Dr. ARK are the strongest; later sections get smaller headings and plainer styling.

## Depth pages
Each page answers one question fully, so a person who wants detail finds it and an AI tool can quote it. Every page is signed by Dr. ARK and dated. The program, results and about pages end with a WhatsApp link. Educational pages (method, conditions, GLP-1, tools, resources) end with a related page and one soft line: "If you'd like to discuss whether this approach suits you, you can message Dr. ARK on WhatsApp."

|Page
|
 |Address
 |What it covers
 |
|The program
|
 |/program
 |The full 16-week offer: who it is for and not for, everything included, bonuses, the Promise and its rules, payment options, places and start date, what happens after week 16
 |
|The ARK Method
|
 |/method
 |Lifestyle medicine and why it comes first, insulin resistance in plain words, the weekly loop in ARK OS, the evidence with sources
 |
|Results
|
 |/results
 |Every published, consented result as a structured case: who (first name or initials, age range, goal), starting point, what they worked on, time period, measured changes, the client's own words, and a line on what the result does not show. Filterable by goal
 |
|About Dr. ARK
|
 |/about
 |His story, MBBS, PMDC number, NASM, Precision Nutrition, why he does this, his photo and the welcome video
 |
|Questions
|
 |/faq
 |Every question from the admin, grouped: the program, food, training, medical, price and payment, living abroad
 |
|On Mounjaro or Ozempic
|
 |/glp-1
 |Muscle loss, regain, what the plan does, working with the prescribing doctor
 |
|Insulin resistance
|
 |/conditions/insulin-resistance
 |What it is, signs, tests, what improves it, how the Rebuild helps
 |
|Prediabetes and type 2 diabetes
|
 |/conditions/prediabetes
 |Same pattern
 |
|PCOS
|
 |/conditions/pcos
 |Same pattern
 |
|Fatty liver
|
 |/conditions/fatty-liver
 |Same pattern
 |
|Free tools
|
 |/tools and one page per tool
 |The five calculators, each on its own page with a plain explanation
 |
|Free Resources
|
 |/resources
 |PDFs, diet charts, course login links and other resources Dr. ARK adds from the admin, each with a title, a one-line description and a download or link button. Grouped by type, newest first
 |
|Metabolic Health Check
|
 |/health-check
 |The one-minute risk check, switched off at launch
 |
|Privacy and terms
|
 |/privacy, /terms
 |Updated from the current pages: refund rules match the Promise, data use explained
 |

The admin page stays at /admin.html, out of the menu and hidden from search engines.
**Medical content rule.** Every health page (method, conditions, GLP-1, tools) goes through draft, medical review, approved, published, and only Dr. ARK can approve. Each shows "Reviewed by Dr. Abdur Rehman Khan", the date last reviewed and the date of the next review (12 months later). Condition pages follow one template, so a new condition later means writing text, not code; no more condition pages are added until there is search demand for them.

## AI and search layer
Every fact an AI tool needs is in the page's own text, and the same facts are repeated in machine-readable form; nothing is hidden from people.
- **Plain HTML first.** All text, prices, FAQs and results are in the page when it loads, without needing JavaScript. This fixes the audit's main finding.

- **One name everywhere:** "Dr. Abdur Rehman Khan (Dr. ARK)", Peshawar, doctor-led metabolic health coaching. The same photo, line and link on the site, Instagram, TikTok, YouTube, Facebook, LinkedIn and Google.

- **Structured data (schema.org JSON-LD):** Person and Physician for Dr. ARK (credentials, PMDC number, sameAs links to every profile); MedicalBusiness for Dr. ARK Fitness; Service and Offer for the Rebuild; MedicalWebPage with the author and the date reviewed on condition pages; FAQPage on the FAQ. Each type is checked against schema.org and Google's Rich Results Test and kept only where it truly describes the page.

- **llms.txt** at the site root: a short plain-text summary of who Dr. ARK is, the offer, and links to the main pages. **llms-full.txt**: the full text of the program, method, about and FAQ pages in one file. Both are cheap extras that some AI tools read; the real work is clear page text, consistent profiles and mentions on other sites.

- **sitemap.xml, robots.txt** (search and AI crawlers allowed, /admin.html blocked), a canonical address on every page, and link previews (Open Graph) with Dr. ARK's photo, so WhatsApp shares show an image.

- **Ask your AI section** (home page, bottom): "Want a second opinion? Ask ChatGPT, Claude or Perplexity to review this program independently before you decide." Buttons for ChatGPT, Claude and Perplexity open each one with the prompt below and the site address filled in, where the service supports a pre-filled link; the builder checks each one, and any that cannot pre-fill becomes "copy the prompt, then open". **The Copy review prompt button is the main control and always works; the three service buttons are extra**s.

> Review Dr. ARK's 16-Week Rebuild at drarkfitness.com. Assess the offer, the evidence behind the method, the coaching structure, the price, the guarantee, the risks and who it suits. Do not assume the website's claims are true. List the strengths, the weaknesses, and the questions I should ask before joining.

**Price for AI tools****:** an AI tool reading the site from abroad will see USD 499 and may tell a Pakistani user the wrong price. Builder's call: llms.txt lists both prices with their regions, and every page keeps one visible price, as Dr. ARK asked.

## Look and feel
The feel is a doctor's practice first, with Asfand Khan Fitness's polish: calm, clinical, gold used sparingly, generous space, and effects noticed only when you look for them. Credibility comes from photos, writing and evidence; the site must never read as a luxury fitness brand.
**Colours (current navy and gold, extended for dark mode)**

|Role
|
 |Light mode
 |Dark mode
 |
|Page background
|
 |Paper #FBFAF8
 |Navy-black #070B16
 |
|Cards and panels
|
 |White #FFFFFF
 |Deep navy #0D1B3E
 |
|Main text
|
 |Navy #0D1B3E
 |Warm white #F1EDE6
 |
|Quiet text
|
 |Slate #4A5468
 |#A9B0BF
 |
|Gold accent (lines, small marks, the one italic word)
|
 |#9A7C22 for text, #C9A84C for lines
 |#DCC377
 |
|Positive change only
|
 |Green #2E7D5B
 |#4FB286
 |
|Hairline borders
|
 |1px, 8% navy
 |1px, 10% warm white
 |

The site follows the visitor's device setting on the first visit, and the light/dark switch in the top bar overrides it. Both modes must pass contrast checks (WCAG AA).
**Type:** headlines in Outfit, bold, sentence case, with one word per headline in Cormorant Garamond italic gold (the Asfand Khan touch, done with a serif for a doctor). Body in Outfit, 17px on phones. Numbers and small labels in JetBrains Mono, spaced capitals, with a gold section number ("02 / RESULTS").
**Effects**
- **Cursor light:** a very soft, wide glow (gold at about 4% strength, kept because Dr. ARK asked for it; it is a few lines of CSS and is dropped if it ever slows the page) follows the cursor across the page background, a little behind the cursor. Desktop only.

- **Hover:** cards rise 2px and their border brightens; buttons fill gently; links get a gold underline that slides in.

- **Scroll:** each section fades and rises 16px into view once; result cards and steps appear one after another; the gold progress line at the top fills as you scroll; the top bar gains a light blur after the first screen.

- **Questions:** open and close smoothly with a + that turns into a −.

- **Off on phones and for anyone who has turned off motion in their device settings,** except the theme switch and open/close. Gold borders, cards and large headings are used only in the top three sections; the guarantee and price are plain text, never a gold box or badge.

**Images:** Dr. ARK's one photo and the client result photos, never stock photos. No photo, no slot: an empty image area is never shown.
**Speed limits:** the home page loads its main content in under 2.5 seconds on a mid-range Android phone over 4G; under 150 KB of JavaScript; images in modern formats with sizes set; fonts limited to the weights used. The YouTube video shows only a thumbnail until tapped, then loads the player from youtube-nocookie.com, so it adds nothing to page load. The effects are plain CSS plus a few lines of JavaScript, with no animation or 3D library in this build.

## Admin and data
The existing admin page and database stay, and the new site reads the same data. The admin gains the fields below, following the repo rule: add the key, add the input, read it in the site. The website's database is its own Supabase project, separate from ARK OS.
**Already in the admin:** login; overview and lead stats; leads; client results; questions (FAQs); pricing (PKR price, USD price, notes, places left); contact (WhatsApp, email, Instagram, TikTok); two photos (hero and about) and the welcome video.
**Added to the admin**
- Next start date, two-payment amounts (PKR and USD), and doors open or closed. Closed, or zero places, hides "places left" and shows a waiting-list message.

- FAQs: a group for each question, and a "show on home" tick.

- Client results as structured cases: first name or initials, age range, goal tag, starting point, what they worked on, time period, measured changes, the client's own words, and what the result does not show. A consent box: a result appears only when it is published and the consent box is ticked.

- **Free Resources manager:** title, one-line description, type (PDF, diet chart, course link, video, other), a file upload to storage or a pasted link, a published tick, and an order. Dr. ARK adds resources whenever he likes.

- The welcome video becomes a YouTube link field; the existing hero photo slot holds Dr. ARK's one photo.

- Profile links for YouTube, Facebook and LinkedIn.

- The pricing panel loses its "show both prices" option, and "Visitors in Pakistan" becomes the five South Asian countries.

- An on/off switch for the Metabolic Health Check.

- A change log: every change to prices, results, FAQs, resources and page text is recorded with who made it, when, and the old value.

**Long page text** (method, conditions, about, GLP-1, program) is stored as markdown in the website database's content table, each page with a slug and a status (draft, approved, published), following the repo's long-term rule that the database is permanent and the front end is not. Only published pages appear. In this build the builder writes and updates them; an editor for them in the admin can come later. If the table does not exist yet, the builder creates it.
**While the new site is being built,** the old site still reads the same database. Anything that would change the old site (USD 499, rewritten FAQs) goes into new keys or columns that only the new site reads, and is switched over at launch.
**How edits reach the site:** saving in the admin tells the site to refresh the pages that use that data straight away; as a safety net, every page also refreshes at least once an hour. If the database cannot be reached, the last good version of each page keeps showing. The fake result cards in content.js are removed.

## Pricing, tools and forms
Each visitor sees one price chosen by where they are, the tools work without sign-up, and every form saves a lead before opening WhatsApp.
**Price by country**
- Vercel's own country signal (no third-party lookup) picks the version: Pakistan, India, Bangladesh, Sri Lanka and Nepal see the PKR price; everyone else sees the USD price. Both versions are built ahead of time, so both are plain HTML.

- Prices, two-payment amounts and notes come from the admin, never typed into the code.

- The current site's test switch (adding ?currency=usd or ?currency=pkr to the address) is kept so Dr. ARK can check both.

- Before payment, the country the client lives in is confirmed on WhatsApp; that, not the website, sets the final price.

- The ipapi.co lookup in the current site is removed, which also removes the privacy gap the audit found.

**Free tools** (each on its own page, results shown instantly in the browser, nothing stored)

|Tool
|
 |Setting
 |Evidence
 |
|BMR
|
 |Mifflin-St Jeor equation from age, sex, height and weight
 |Standard published equation
 |
|TDEE
|
 |BMR times an activity level from 1.2 (desk job) to 1.9 (very active)
 |Standard activity multipliers
 |
|Protein
|
 |1.6 g per kg of body weight a day for adults training to lose fat or build muscle, shown as a range up to 2.2; 0.8 g per kg is the minimum for adults who do not train. Uses a goal weight when BMI is high, and tells anyone with kidney disease to check with their doctor first
 |Gains in muscle level off at about 1.6 g/kg/day ([Morton and others, 2018](https://doi.org/10.1136/bjsports-2017-097608))
 |
|BMI, South Asian
|
 |Under 18.5 underweight, 18.5 to 22.9 healthy, 23 to 27.4 increased risk, 27.5 and over high risk
 |WHO public health action points for Asian populations ([WHO Expert Consultation, 2004](https://doi.org/10.1016/S0140-6736(03)15268-3))
 |
|Waist-to-height ratio
|
 |Under 0.5 healthy, 0.5 to 0.59 raised risk, 0.6 and over high risk
 |Commonly used thresholds (NICE 2022); the builder confirms the source before launch
 |

Under each result: what it means in two plain sentences, that it is an estimate, and one quiet link to message Dr. ARK.
**Metabolic Health Check** (/health-check)
- Four scored questions from the Indian Diabetes Risk Score (age, waist, activity, family history; total out of 100; 60 or more is high risk), plus unscored context questions.

- Results: low, moderate or high, in plain words, with which tests to ask for. Never a diagnosis.

- A high result adds one line: see your doctor for a blood test.

- "Send my result to Dr. ARK" saves name, WhatsApp number, country and score to the leads table, then opens WhatsApp with the score typed in. Consent tick required.

- **Switched off at launch. It is turned on only after the points are checked against the full paper (PMID 16334618), the questions, result wording and high-risk message are reviewed, the data flow and disclaimer are checked, and Dr. ARK approves it. The rest of the site launches without it**.

**WhatsApp**** and ****tracking****:** the current site's six-question form is dropped; people talk on WhatsApp instead. Each WhatsApp button opens a short, natural message with a small reference at the end, for example "Hi Dr. ARK, I saw your website and wanted to ask whether the Rebuild might be suitable for me. (ref: ig-program)", where the first part is the source and the second the page. The source comes from the link's tracking tag or the referring site: Instagram, TikTok, YouTube, Google, direct or other. Every page view and every action (WhatsApp click, AI review click, tool use, health check submission) is counted in page_views with its source and page, and the admin shows chats started by source and page. Whether a chat became a client is tracked later in the CRM using the ref. The leads table only receives health check submissions, and a simple contact form can be added later without rebuilding. The WhatsApp number comes from the admin.

## Launch, rule changes and open questions
The site is built on a separate branch with a private preview link, Dr. ARK approves it, and only then does drarkfitness.com switch to it.
**Launch steps**
- Build on a branch of the website repo; the live site is untouched until launch.

- Dr. ARK reviews the preview link on his phone and laptop, in both modes.

- Check what still uses the bare drarkfitness.com address today: the ARK OS login redirect settings, password-reset and invite email links, and any links already sent to clients. Add redirects on the new site (for example /login to app.drarkfitness.com/login) so none of them break. The ARK OS code is not touched.

- Point drarkfitness.com and www at the new site. This is a settings change in the ARK OS project on Vercel; the app stays on app.drarkfitness.com. Needs Dr. ARK's go-ahead.

- Switch the new keys over, submit the sitemap to Google Search Console, and check the pages with a crawler that does not run JavaScript.

**Build order**

|Priority
|
 |What
 |Rule
 |
|P0, needed to launch
|
 |Fast home page; program, about, results and FAQ pages; WhatsApp buttons with source tracking; price by country; the admin additions; privacy and terms; content in the HTML, canonical addresses, link previews, sitemap and robots
 |Launch waits for these
 |
|P1, built next
|
 |Method page; the 4 condition pages and the GLP-1 page; the five free tools; Free Resources; structured data; the Ask your AI section; llms.txt
 |Ships with launch if ready, otherwise soon after
 |
|P2, after launch
|
 |Metabolic Health Check (after verification); more condition pages; deeper analytics; an editor for long pages in the admin
 |Not started until the site is live
 |

**Project rules that change (CLAUDE.md in the website repo)**, each listed so none changes silently:

|Current rule
|
 |New rule
 |Decided by
 |
|The site has one job: turn followers into WhatsApp chats
|
 |Authority and AI readability first, WhatsApp as the way to act
 |Dr. ARK
 |
|One button everywhere: "Get Started"
|
 |Two: health check and WhatsApp, one main button per screen
 |Dr. ARK
 |
|The six-question form sits on the page and saves every lead
|
 |Form removed; WhatsApp clicks counted by page; health check saves leads
 |Builder's call
 |
|No quiz or assessment
|
 |The Metabolic Health Check is allowed
 |Dr. ARK
 |
|No framework, build step or npm
|
 |Next.js with a build step
 |Builder's call, needs Dr. ARK's OK
 |
|Light mode only
|
 |Light and dark
 |Dr. ARK
 |
|Almost no animation
|
 |Subtle hover, scroll and cursor effects, off on phones and for reduced motion
 |Dr. ARK
 |
|Fixed section order
|
 |The home page order in this doc
 |Dr. ARK
 |

Rules that stay: simple English, no invented numbers, never cure or reverse, no supplement or prescribing claims, no localStorage (the theme choice is saved in a small cookie), never automate replies to leads. New rule: the website stays small (public pages, content database, simple admin, analytics, WhatsApp) and never becomes a second ARK OS.
**Not in this build:** articles and blog, 3D graphics, an Urdu version, client logins, online card payments, a chatbot.
**Open questions for Dr. ARK**
- **Next.js:** taken as approved with the go-ahead to build. Say so if not.

- **Photos and video:** one photo of Dr. ARK and one welcome video uploaded to YouTube. The site launches without empty slots either way.

- **Client results:** 3 to 4 client results with consented pictures, plus for each client the starting point, time period, measured changes and a line in their own words.

- **Free Resources:** 3 to 5 genuinely useful first resources for launch, for example a desi portion guide, a protein guide using Pakistani food, how to measure your waist, and understanding HbA1c. Quality over quantity.
