import 'server-only';
import { unstable_cache } from 'next/cache';
import { headers } from 'next/headers';
import { connection } from 'next/server';
import { createFixtureSource, createSupabaseSource, type DataSource } from './source';
import { anonClient } from './supabase';
import { faqsFromRows, pageFromRow, resourcesFromRows, resultsFromRows, settingsFromRows } from './mappers';
import type { Faq, Page, Resource, Result, Settings } from './types';

/** Tests run with DATA_SOURCE=fixture and pick a fixture with the x-fixture header. */
const FIXTURE = process.env.DATA_SOURCE === 'fixture';
const HOUR = 3600;

let supa: DataSource | undefined;
const live = () => (supa ??= createSupabaseSource(anonClient()));

async function fixture(): Promise<DataSource> {
  await connection();
  const h = await headers();
  return createFixtureSource(h.get('x-fixture') ?? 'default');
}

const cachedSettings = unstable_cache(async () => settingsFromRows(await live().siteContent()), ['settings'], { tags: ['settings'], revalidate: HOUR });
const cachedResults = unstable_cache(async () => resultsFromRows(await live().results()), ['results'], { tags: ['results'], revalidate: HOUR });
const cachedFaqs = unstable_cache(async () => faqsFromRows(await live().faqs()), ['faqs'], { tags: ['faqs'], revalidate: HOUR });
const cachedResources = unstable_cache(async () => resourcesFromRows(await live().resources()), ['resources'], { tags: ['resources'], revalidate: HOUR });

export async function getSettings(): Promise<Settings> {
  if (FIXTURE) return settingsFromRows(await (await fixture()).siteContent());
  return cachedSettings();
}

export async function getResults(opts: { limit?: number; category?: string } = {}): Promise<Result[]> {
  let all = FIXTURE ? resultsFromRows(await (await fixture()).results()) : await cachedResults();
  if (opts.category) all = all.filter((r) => r.category === opts.category);
  return opts.limit ? all.slice(0, opts.limit) : all;
}

export async function getFaqs(opts: { homeOnly?: boolean } = {}): Promise<Faq[]> {
  const all = FIXTURE ? faqsFromRows(await (await fixture()).faqs()) : await cachedFaqs();
  return opts.homeOnly ? all.filter((f) => f.showOnHome) : all;
}

export async function getResources(): Promise<Resource[]> {
  return FIXTURE ? resourcesFromRows(await (await fixture()).resources()) : cachedResources();
}

export async function getPage(slug: string): Promise<Page | null> {
  if (FIXTURE) return pageFromRow(await (await fixture()).page(slug));
  return unstable_cache(async () => pageFromRow(await live().page(slug)), ['page', slug], {
    tags: ['content', `content:${slug}`],
    revalidate: HOUR,
  })();
}

const cachedSlugs = unstable_cache(async () => live().publishedSlugs(), ['slugs'], { tags: ['content'], revalidate: HOUR });

export async function getPublishedSlugs(): Promise<string[]> {
  return FIXTURE ? (await fixture()).publishedSlugs() : cachedSlugs();
}
