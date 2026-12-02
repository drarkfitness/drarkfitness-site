import { describe, expect, it } from 'vitest';
import { EXTRA, pathsFromSitemap, sitemapIsUsable } from '../support/legacy';

describe('the live scan', () => {
  it('refuses to call a site clean when the sitemap could not be read', () => {
    expect(sitemapIsUsable(pathsFromSitemap(''))).toBe(false);
    expect(sitemapIsUsable(pathsFromSitemap('<html>Gateway error</html>'))).toBe(false);
  });

  it('accepts a real sitemap', () => {
    const xml = ['/', '/about', '/results', '/faq', '/tools', '/resources', '/contact']
      .map((p) => `<url><loc>https://drarkfitness.com${p === '/' ? '' : p}</loc></url>`).join('');
    const paths = pathsFromSitemap(xml);
    expect(paths.length).toBe(7 + EXTRA.length);
    expect(sitemapIsUsable(paths)).toBe(true);
  });
});
