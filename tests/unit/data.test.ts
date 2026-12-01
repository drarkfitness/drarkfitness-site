import { describe, it, expect } from 'vitest';
import { settingsFromRows, resultFromRow, faqsFromRows, parsePrice } from '@/lib/mappers';
import { createSupabaseSource } from '@/lib/source';

const rows = (o: Record<string, string>) => Object.entries(o).map(([key, value]) => ({ key, value }));

describe('settingsFromRows', () => {
  it('v2 key wins over the base key', () => {
    const s = settingsFromRows(rows({ price_usd: 'USD 300', v2_price_usd: '499' }));
    expect(s.priceUsd).toBe(499);
  });

  it('falls back to the base key when no v2 key exists', () => {
    expect(settingsFromRows(rows({ price_usd: 'USD 300' })).priceUsd).toBe(300);
  });

  it('reads the About photo, or null when none is saved', () => {
    expect(settingsFromRows(rows({ photo_about: 'https://x/a.jpg' })).photoAbout).toBe('https://x/a.jpg');
    expect(settingsFromRows([]).photoAbout).toBeNull();
  });

  it('uses the default WhatsApp number when none is saved', () => {
    expect(settingsFromRows([]).whatsapp).toBe('923329999875');
  });

  it('reads the saved WhatsApp number', () => {
    expect(settingsFromRows(rows({ whatsapp_number: '923001112222' })).whatsapp).toBe('923001112222');
  });

  it('places left is null when doors are closed', () => {
    expect(settingsFromRows(rows({ doors_open: 'false', places_left: '5' })).placesLeft).toBeNull();
  });

  it('places left is a number when doors are open', () => {
    const s = settingsFromRows(rows({ doors_open: 'true', places_left: '5' }));
    expect(s.doorsOpen).toBe(true);
    expect(s.placesLeft).toBe(5);
  });

  it('turns social handles into profile links and drops empty ones', () => {
    const s = settingsFromRows(rows({ instagram: 'dr.arkfitness', tiktok: 'drarkfitness', youtube: '' }));
    expect(s.links.instagram).toBe('https://www.instagram.com/dr.arkfitness');
    expect(s.links.tiktok).toBe('https://www.tiktok.com/@drarkfitness');
    expect(s.links.youtube).toBeNull();
  });

  it('keeps full URLs as they are', () => {
    const s = settingsFromRows(rows({ youtube: 'https://www.youtube.com/@drark' }));
    expect(s.links.youtube).toBe('https://www.youtube.com/@drark');
  });
});

describe('welcome video', () => {
  it('uses the admin\'s existing video link when no separate YouTube key is set', () => {
    expect(settingsFromRows(rows({ video_url: 'https://youtu.be/dQw4w9WgXcQ' })).welcomeVideo).toBe('https://youtu.be/dQw4w9WgXcQ');
  });
  it('prefers welcome_video_youtube when set', () => {
    expect(settingsFromRows(rows({ video_url: 'https://a', welcome_video_youtube: 'https://youtu.be/x' })).welcomeVideo).toBe('https://youtu.be/x');
  });
});

describe('parsePrice', () => {
  it('reads digits from display strings', () => {
    expect(parsePrice('PKR 80,000')).toBe(80000);
    expect(parsePrice('499')).toBe(499);
    expect(parsePrice('')).toBeNull();
    expect(parsePrice(undefined)).toBeNull();
  });
});

describe('resultFromRow', () => {
  it('builds marker rows only for measures with a start and an end', () => {
    const r = resultFromRow({
      id: '1', name: 'Zaid', published: true, consent_given: true,
      weight_start: 92, weight_end: 84, weight_unit: 'kg',
      waist_start: 40, waist_end: null, waist_unit: 'in',
      hba1c_start: 6.1, hba1c_end: 5.6,
    });
    expect(r?.markers).toEqual([
      { label: 'Weight', start: 92, end: 84, unit: 'kg' },
      { label: 'HbA1c', start: 6.1, end: 5.6, unit: '%' },
    ]);
  });

  it('drops a result without consent even if published', () => {
    expect(resultFromRow({ id: '2', name: 'X', published: true, consent_given: false })).toBeNull();
  });

  it('drops an unpublished result', () => {
    expect(resultFromRow({ id: '3', name: 'X', published: false, consent_given: true })).toBeNull();
  });
});

describe('faqsFromRows', () => {
  it('keeps only published version-2 questions, in order', () => {
    const f = faqsFromRows([
      { id: 'a', question: 'Old', answer: 'x', published: true, site_version: 1, sort_order: 1 },
      { id: 'b', question: 'B', answer: 'y', published: true, site_version: 2, sort_order: 2, group_name: 'Food', show_on_home: true },
      { id: 'c', question: 'C', answer: 'z', published: false, site_version: 2, sort_order: 1 },
      { id: 'd', question: 'D', answer: 'w', published: true, site_version: 2, sort_order: 1 },
    ]);
    expect(f.map((q) => q.question)).toEqual(['D', 'B']);
    expect(f[1]).toMatchObject({ group: 'Food', showOnHome: true });
    expect(f[0].group).toBe('The program');
  });
});

describe('supabase source', () => {
  it('throws on a network or database error so the last good page is kept', async () => {
    const failing = {
      from: () => ({
        select: () => ({
          then: (resolve: (v: unknown) => void) => resolve({ data: null, error: { message: 'fetch failed' } }),
        }),
      }),
    };
    const source = createSupabaseSource(failing as never);
    await expect(source.siteContent()).rejects.toThrow('fetch failed');
  });
});
