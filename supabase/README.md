# Database changes

**First, once:** in the website project, open **Authentication > Sign In / Providers** and turn off **Allow new users to sign up**. Your own login keeps working. While sign-ups are on, anyone can make an account.

Run each file in `migrations/` once, in name order, in the Supabase dashboard:
open the website project, then **SQL Editor > New query**, paste the whole file and click **Run**.

Every file is safe to run twice. They only add columns, tables, policies and triggers.

**Then add your admin login email** (the one you use for `/admin.html`), in a new query:

```sql
insert into public.admins (email) values ('your-login-email') on conflict do nothing;
```

Without this, the Resources and Pages tabs cannot save.

Seed files in `seed/` add the new site's page text and questions. They are run the same way, after the migrations. The new questions are added **unpublished**, so the old live site does not show them. They are published at switch-over (see `docs/launch-checklist.md`).

If a file stops with an error, nothing from that file is saved. Copy the error message to Claude.

## December 2026: identity restructure (run in this order)

1. **Before the new website is deployed,** run `migrations/20261202_identity.sql`. The live website keeps working while it runs. Afterwards:
   - every page has a draft (what you edit) and a live copy (what visitors see);
   - pages move draft → pending → approved → published only through the review steps in the admin;
   - the old program page is archived and every old question is unpublished, so the Questions sections stay hidden until you publish the new ones.
2. Run `checks/20261202_identity_check.sql`. Every line must say `ok`. If one does not, copy the result to Claude.
3. The new website is deployed.
4. Run `seed/content_identity.sql` to add the new page drafts.
5. Review and publish them in the admin's Pages tab.

The old admin page's Publish button stops working between steps 1 and 3; that is expected.

**Two notes for the December 2026 files:**
- Supabase's **Security Advisor** will list `content_public` as a "security definer view". That is intended: it is how visitors see only the live copy of each page and never the draft text. Visitors can only read it, never change it.
- `seed/content_core.sql` and `seed/content_medical.sql` are **obsolete**. Do not run them again; they would bring back old pages and questions as drafts. `seed/content_identity.sql` replaces them.
