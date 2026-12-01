# Launch checklist: new website

Do these in order. Nothing here touches the ARK OS code.

## Before launch (on the preview)

- [ ] **Do this today:** Supabase (website project) → Authentication → turn off "Allow new users to sign up". It is on now, so anyone can make an account.
- [ ] Supabase (website project): run `supabase/migrations/20261201_v2_website.sql`, add your admin email to `public.admins` (see `supabase/README.md`), then run `supabase/seed/content_core.sql`, then `supabase/seed/content_medical.sql`.
- [ ] Consent check: save one result in the admin as an unpublished draft, then open `<supabase url>/rest/v1/client_results?consent_given=eq.false&select=id&apikey=<public key>` in a private window. It must show `[]`. If it shows ids, ask Claude for the policy that hides them.
- [ ] Questions: the new questions are unpublished until switch-over. Do not tick Published on a new question before then, or it also shows on the old live site.
- [ ] Admin → Pages: read and publish every page before switch-over: Program, About, Method, the four condition pages and GLP-1. The menu, home page and `llms.txt` link to all of them, so an unpublished one is a broken link. To correct the text, edit the `body_md` field in Supabase → Table Editor → `content`.
- [ ] Admin → Website: one photo, the YouTube link for the welcome video, prices, next cohort.
- [ ] Admin → Client Results: 3 to 4 results with consent ticked, age range, what they worked on, and what the result does not show.
- [ ] Admin → Resources: 3 to 5 first resources.
- [ ] Vercel env vars (Production and Preview): `ADMIN_EMAILS` (the admin login email), `CRON_SECRET` (a long random string). Optional: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- [ ] Check the preview on a phone and a laptop, in light and dark mode, from Pakistan and with `?currency=usd`.
- [ ] Check by hand that the ChatGPT, Claude and Perplexity buttons open with the review prompt filled in.
- [ ] Paste the home, program, FAQ and one condition page into Google's Rich Results Test and fix any errors.
- [ ] Cache check on the preview: open it with no VPN (PKR price), then add `?currency=usd` (USD price), then open it again without the parameter (still USD). Change the price in the admin and reload: the new price shows. Publish a page that was a 404 and check it now opens.
- [ ] Lighthouse (mobile) on the home page: main content under 2.5 s, JavaScript under 150 KB; axe accessibility check in both modes.

## Switch over

- [ ] In Supabase, publish the new questions: `update public.faqs set published = true where site_version = 2;`
- [ ] In Supabase, move the new-site values to the base keys: copy `v2_price_pkr`, `v2_price_usd`, `v2_price_pkr_split`, `v2_price_usd_split` to `price_pkr`, `price_usd`, `price_pkr_split`, `price_usd_split` (the site reads `v2_` first, so this can also wait).
- [ ] Merge `claude/new-website` into `main` (Dr. ARK's go-ahead).
- [ ] Check what still uses the bare `drarkfitness.com`: ARK OS login redirect URLs, password-reset and invite emails, links already sent to clients. Add redirects in `next.config.ts` for any of them, for example `/login` to `https://app.drarkfitness.com/login`.
- [ ] Vercel: point `drarkfitness.com` and `www.drarkfitness.com` at this project (it is a settings change in the ARK OS project today). The app stays on `app.drarkfitness.com`.

## After launch

- [ ] `curl -s https://drarkfitness.com/ | grep "Doctor-led metabolic health coaching"` shows the text without JavaScript.
- [ ] `https://drarkfitness.com/robots.txt`, `/sitemap.xml`, `/llms.txt` load.
- [ ] Google Search Console: add the domain and submit the sitemap.
- [ ] Next day: `heartbeat.beat_at` in Supabase has today's date (the keep-alive works).
- [ ] Update every profile (Instagram, TikTok, YouTube, Facebook, LinkedIn, Google) to the same name, photo, one-line bio and link.
