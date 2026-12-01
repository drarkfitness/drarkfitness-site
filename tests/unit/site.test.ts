import { describe, expect, it } from 'vitest';
import { isLive, liveNav } from '@/lib/site';

describe('links only to pages that exist', () => {
  it('a content page is linked only once Dr. ARK has published it', () => {
    expect(isLive('/program', [])).toBe(false);
    expect(isLive('/program#guarantee', ['program'])).toBe(true);
    expect(isLive('/conditions/pcos', ['conditions/pcos'])).toBe(true);
    expect(isLive('/conditions/pcos', ['program'])).toBe(false);
    expect(isLive('/glp-1', [])).toBe(false);
  });

  it('built-in pages are always linked', () => {
    for (const href of ['/', '/results', '/faq', '/tools', '/tools/bmi', '/resources', '/privacy']) expect(isLive(href, [])).toBe(true);
  });

  it('the menu leaves out unpublished pages and keeps its order', () => {
    expect(liveNav([]).map((n) => n.label)).toEqual(['Results', 'Free tools', 'Questions']);
    expect(liveNav(['about', 'program']).map((n) => n.label)).toEqual(['Program', 'Results', 'About', 'Free tools', 'Questions']);
  });
});
