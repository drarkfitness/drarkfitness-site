import 'server-only';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Row } from './types';

/** Raw rows from wherever the site's data lives. Mapping happens in lib/mappers.ts. */
export interface DataSource {
  siteContent(): Promise<{ key: string; value: string | null }[]>;
  results(): Promise<Row[]>;
  faqs(): Promise<Row[]>;
  resources(): Promise<Row[]>;
  page(slug: string): Promise<Row | null>;
  publishedSlugs(): Promise<string[]>;
}

async function rowsOf<T>(q: PromiseLike<{ data: T[] | null; error: { message: string } | null }>): Promise<T[]> {
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data ?? [];
}

export function createSupabaseSource(client: SupabaseClient): DataSource {
  return {
    siteContent: () => rowsOf(client.from('site_content').select('key,value')),
    results: () =>
      rowsOf(client.from('client_results').select('*').eq('published', true).eq('consent_given', true).order('sort_order')),
    faqs: () => rowsOf(client.from('faqs').select('*').eq('published', true).eq('site_version', 2).order('sort_order')),
    resources: () => rowsOf(client.from('resources').select('*').eq('published', true)),
    page: async (slug) => (await rowsOf<Row>(client.from('content').select('*').eq('slug', slug).eq('status', 'published').limit(1)))[0] ?? null,
    publishedSlugs: async () => (await rowsOf<{ slug: string }>(client.from('content').select('slug').eq('status', 'published'))).map((r) => r.slug),
  };
}

interface Fixture { site_content: { key: string; value: string }[]; client_results: Row[]; faqs: Row[]; resources: Row[]; content: Row[] }

export function createFixtureSource(name: string): DataSource {
  const safe = /^[a-z0-9-]+$/.test(name) ? name : 'default';
  const file = path.join(process.cwd(), 'tests', 'fixtures', `${safe}.json`);
  const load = (): Fixture => JSON.parse(readFileSync(file, 'utf8'));
  return {
    siteContent: async () => load().site_content,
    results: async () => load().client_results,
    faqs: async () => load().faqs,
    resources: async () => load().resources,
    page: async (slug) => load().content.find((c) => c.slug === slug) ?? null,
    publishedSlugs: async () => load().content.filter((c) => c.status === 'published').map((c) => String(c.slug)),
  };
}
