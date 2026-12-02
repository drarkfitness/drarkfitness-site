// Scans every public address of the live site for anything from the old offer.
// Usage: npm run check:live            (https://drarkfitness.com)
//        npm run check:live -- <url>   (another deployment)
import { LEGACY, pathsFromSitemap, sitemapIsUsable } from '../tests/support/legacy.ts';

const base = (process.argv[2] ?? 'https://drarkfitness.com').replace(/\/$/, '');
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = pathsFromSitemap(sitemap);
if (!sitemapIsUsable(paths)) {
  console.log(`PROBLEM  could not read ${base}/sitemap.xml, so the scan cannot be trusted.`);
  process.exit(1);
}
let problems = 0;
for (const path of paths) {
  const res = await fetch(base + path, { redirect: 'follow' });
  const text = await res.text();
  const hit = text.match(LEGACY)?.[0];
  if (res.status >= 400 || hit) {
    problems++;
    console.log(`PROBLEM  ${path}  ${res.status >= 400 ? `status ${res.status}` : `contains "${hit}"`}`);
  } else {
    console.log(`ok       ${path}`);
  }
}
console.log(problems === 0 ? `\nAll ${paths.length} public addresses are clean.` : `\n${problems} of ${paths.length} addresses need attention.`);
process.exit(problems === 0 ? 0 : 1);
