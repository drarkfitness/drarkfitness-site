import { describe, it, expect } from 'vitest';
import { regionForCountry, formatPrice, pickRegion } from '@/lib/region';
import { settingsFromRows } from '@/lib/mappers';

const s = settingsFromRows([
  { key: 'v2_price_pkr', value: '80000' }, { key: 'v2_price_usd', value: '499' },
  { key: 'v2_price_pkr_split', value: '42500' }, { key: 'v2_price_usd_split', value: '265' },
]);

describe('regionForCountry', () => {
  it.each(['PK', 'IN', 'BD', 'LK', 'NP', 'pk'])('%s is South Asia', (c) => expect(regionForCountry(c)).toBe('sa'));
  it.each(['GB', 'US', 'AE', 'CA'])('%s is international', (c) => expect(regionForCountry(c)).toBe('intl'));
  it.each([null, undefined, '', 'XX'])('%s falls back to international', (c) => expect(regionForCountry(c)).toBe('intl'));
});

describe('formatPrice', () => {
  it('South Asia shows rupees', () => {
    expect(formatPrice('sa', s)).toEqual({ full: 'PKR 80,000', split: '2 payments of PKR 42,500' });
  });
  it('international shows dollars', () => {
    expect(formatPrice('intl', s)).toEqual({ full: 'USD 499', split: '2 payments of USD 265' });
  });
});

describe('pickRegion', () => {
  it('?currency wins over cookie and country', () => {
    expect(pickRegion({ currency: 'pkr', cookie: 'intl', country: 'GB' })).toBe('sa');
    expect(pickRegion({ currency: 'usd', cookie: 'sa', country: 'PK' })).toBe('intl');
  });
  it('cookie wins over country', () => {
    expect(pickRegion({ cookie: 'sa', country: 'GB' })).toBe('sa');
  });
  it('country decides when nothing else is set', () => {
    expect(pickRegion({ country: 'PK' })).toBe('sa');
    expect(pickRegion({})).toBe('intl');
  });
  it('ignores unknown values', () => {
    expect(pickRegion({ currency: 'eur', cookie: 'xx', country: 'IN' })).toBe('sa');
  });
});
