# Database changes

Run each file in `migrations/` once, in name order, in the Supabase dashboard:
open the website project, then **SQL Editor > New query**, paste the whole file and click **Run**.

Every file is safe to run twice. They only add columns, tables, policies and triggers.

Seed files in `seed/` add the new site's page text and questions. They are run the same way, after the migrations.
