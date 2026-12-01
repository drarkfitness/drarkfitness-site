import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const migration = readFileSync('supabase/migrations/20261201_v2_website.sql', 'utf8');
const seed = readFileSync('supabase/seed/content_core.sql', 'utf8');

describe('database rules the owner runs by hand', () => {
  it('only listed admins can change resources and pages or read the change log', () => {
    const policies = migration.match(/create policy[^;]+;/gi) ?? [];
    const forAuthenticated = policies.filter((p) => /to authenticated/i.test(p) && !/for select to anon/i.test(p));
    expect(forAuthenticated.length).toBeGreaterThanOrEqual(3);
    for (const p of forAuthenticated) {
      expect(p).not.toMatch(/using \(true\)/i);
      expect(p).toMatch(/public\.is_admin\(\)/);
    }
    expect(migration).toMatch(/create table if not exists public\.admins/i);
    expect(migration).toMatch(/function public\.is_admin\(\)[\s\S]+security definer[\s\S]+set search_path/i);
  });

  it('new-site questions are seeded unpublished, so the old live site does not show them', () => {
    const rows = seed.match(/2::smallint, (true|false)/g) ?? [];
    expect(rows).toHaveLength(19);
    for (const r of rows) expect(r).toBe('2::smallint, false');
  });
});
