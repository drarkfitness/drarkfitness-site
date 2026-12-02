import { describe, expect, it } from 'vitest';
import { isLive, liveNav } from '@/lib/site';
import { TOPICS } from '@/lib/topics';

describe('links only to pages that exist', () => {
  it('a content page is linked only once Dr. ARK has published it', () => {
    expect(isLive('/about', [])).toBe(false);
    expect(isLive('/work-with-dr-ark', ['work-with-dr-ark'])).toBe(true);
    expect(isLive('/who-i-help/pcos', ['who-i-help/pcos'])).toBe(true);
    expect(isLive('/who-i-help/pcos', ['about'])).toBe(false);
  });

  it('the Who I help hub is linked once at least one topic is published', () => {
    expect(isLive('/who-i-help', [])).toBe(false);
    expect(isLive('/who-i-help', ['who-i-help/fat-loss'])).toBe(true);
  });

  it('built-in pages are always linked', () => {
    for (const href of ['/', '/results', '/faq', '/tools', '/tools/bmi', '/resources', '/privacy', '/contact', '/work-with-dr-ark']) expect(isLive(href, [])).toBe(true);
  });

  it('the menu leaves out unpublished pages and keeps its order', () => {
    expect(liveNav([]).map((n) => n.label)).toEqual(['Results', 'Resources', 'Questions']);
    expect(liveNav(['about', 'method', 'who-i-help/pcos']).map((n) => n.label)).toEqual(['Who I help', 'How I work', 'Results', 'Resources', 'About', 'Questions']);
  });

  it('lists the seven topics, each with a tool that exists', () => {
    expect(TOPICS.map((t) => t.slug)).toEqual(['fat-loss', 'metabolic-health', 'insulin-resistance', 'prediabetes-type-2', 'pcos', 'fatty-liver', 'glp-1']);
    for (const t of TOPICS) expect(['tdee', 'bmr', 'protein', 'bmi', 'waist-to-height']).toContain(t.tool);
  });
});
