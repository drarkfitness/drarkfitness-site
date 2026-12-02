/** Everything the old offer-led site carried. Nothing public may contain it (see the identity restructure design). */
export const LEGACY =
  // "16-week" (the offer's name) and "for 16 weeks" (its price wording); a client result may still say it lasted 16 weeks.
  /16-week|sixteen weeks|for 16 weeks|rebuild|\bPKR\b|\bUSD\b|priceCurrency|"price"|"offers"|guarantee|cohort|places (left|currently)|waiting list|doors open/i;

/** Addresses that are public but not listed in the sitemap. */
export const EXTRA = ['/sitemap.xml', '/llms.txt', '/llms-full.txt', '/robots.txt'];

/** Every public path: each <loc> in the sitemap (so newly published pages are covered), plus EXTRA. */
export function pathsFromSitemap(xml: string): string[] {
  const paths = [...xml.matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)?<\/loc>/g)].map((m) => m[1] || '/');
  return [...new Set([...paths, ...EXTRA])];
}

/** A sitemap that could not be read yields only EXTRA; never call such a site clean. */
export function sitemapIsUsable(paths: string[]): boolean {
  return paths.length >= EXTRA.length + 5;
}
