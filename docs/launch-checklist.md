# Release checklist: identity restructure

The site already runs on drarkfitness.com. This release turns it from a page for one program into Dr. ARK's professional home. Do these in order. Nothing here touches the ARK OS code.

## 1. Before anything changes

- [ ] All tests pass on the `claude/identity-restructure` branch (`npm test`, `npm run test:e2e`).
- [ ] Supabase (website project) → Authentication: "Allow new users to sign up" is **off**.
- [ ] Your admin email is in `public.admins`.

## 2. Database first (Supabase SQL Editor, website project)

- [ ] Run `supabase/migrations/20261202_identity.sql`. The live site keeps working. Expected side effects until step 3: the old program page and the questions disappear from the live site, and the old admin's Publish button stops working.
- [ ] Run `supabase/checks/20261202_identity_check.sql`. **Every line must say `ok`.** If not, stop and send the result to Claude.

## 3. Deploy the code

- [ ] Merge `claude/identity-restructure` into `main`. Vercel deploys it.
- [ ] Open drarkfitness.com: the home page shows "Who I help" and "How I work", and no price anywhere.
- [ ] Old links still land somewhere sensible: `/program` → Work with Dr. ARK, `/conditions/pcos` → Who I help › PCOS, `/glp-1` → Who I help › GLP-1.

## 4. Add the drafts and review them

- [ ] Run `supabase/seed/content_identity.sql`. It adds drafts only; nothing goes live.
- [ ] Admin → Pages: for each page, read it, edit if needed (**Save draft**), then **Submit for review → Approve → Publish**. Suggested order: About, How I work, Work with Dr. ARK, Contact, Who I help, then the seven topics. **GLP-1 last**, checking every line (it is marked for extra medical review).
- [ ] Points the writer flagged for your medical check:
  - GLP-1: the warning signs listed under "When to see a doctor", "Most are injections", tirzepatide also acting on GIP, and the protein wording (about 1.6 g per kg a day, from the Morton 2018 review).
  - PCOS: insulin resistance in some women who are not overweight; voice deepening as a reason to see a doctor.
  - Fatty liver: higher risk of heart disease; confusion or black stools as urgent signs.
  - Fat loss: surgery mentioned as something to discuss with your own doctor.
  - About: "I keep my client list small". Is it still true?
  - The HbA1c and fasting-sugar cut-offs were removed from the prediabetes page until a checked source is added.
- [ ] Admin → Questions: read the new questions, tick **Published** on the ones you are happy with, and **Show on home** on about eight.
- [ ] Admin → Resources: add 2 or 3 of your own PDFs (section "PDFs and checklists") and a few links you recommend (section "Recommended").

## 5. Check the live site

- [ ] `npm run check:live` reports every public address as clean.
- [ ] On a phone and a laptop, in light and dark mode: home, Who I help, one topic, Work with Dr. ARK, Contact, Resources.
- [ ] Paste the home page and one topic page into Google's Rich Results Test (Person, ProfessionalService, MedicalWebPage, BreadcrumbList).
- [ ] Lighthouse (mobile) on the home page: main content under 2.5 s, JavaScript under 150 KB.
- [ ] Google Search Console: submit the sitemap again.

## Kept from the first launch

- [ ] Vercel env vars `ADMIN_EMAILS` and `CRON_SECRET` are set for Production and Preview.
- [ ] Next day: `heartbeat.beat_at` in Supabase has today's date (the keep-alive works).
- [ ] Every profile (Instagram, TikTok, YouTube, Facebook, LinkedIn, Google) uses the same name, photo, one-line description and link.
