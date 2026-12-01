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
