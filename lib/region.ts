import type { Settings } from './types';

export type Region = 'sa' | 'intl';
export const REGIONS: Region[] = ['sa', 'intl'];
export const REGION_COOKIE = 'price_region';

const SOUTH_ASIA = new Set(['PK', 'IN', 'BD', 'LK', 'NP']);

export function regionForCountry(code: string | null | undefined): Region {
  return code && SOUTH_ASIA.has(code.toUpperCase()) ? 'sa' : 'intl';
}

const asRegion = (v: string | null | undefined): Region | null => (v === 'sa' || v === 'intl' ? v : null);
const fromCurrency = (v: string | null | undefined): Region | null => (v === 'pkr' ? 'sa' : v === 'usd' ? 'intl' : null);

/** ?currency=pkr|usd wins, then the cookie, then the visitor's country. Unknown values are ignored. */
export function pickRegion(p: { currency?: string | null; cookie?: string | null; country?: string | null }): Region {
  return fromCurrency(p.currency?.toLowerCase()) ?? asRegion(p.cookie) ?? regionForCountry(p.country);
}

const fmt = (n: number) => n.toLocaleString('en-US');

export function formatPrice(region: Region, s: Settings): { full: string; split: string } {
  const [cur, full, split] = region === 'sa' ? ['PKR', s.pricePkr, s.splitPkr] : ['USD', s.priceUsd, s.splitUsd];
  return { full: `${cur} ${fmt(full)}`, split: `2 payments of ${cur} ${fmt(split)}` };
}
