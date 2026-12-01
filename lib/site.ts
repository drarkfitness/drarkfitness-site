export const DEFAULT_WHATSAPP = '923329999875';

export const NAV = [
  { href: '/program', label: 'Program' },
  { href: '/method', label: 'Method' },
  { href: '/results', label: 'Results' },
  { href: '/about', label: 'About' },
  { href: '/tools', label: 'Free tools' },
  { href: '/faq', label: 'Questions' },
] as const;

/** Pages whose text lives in the database and goes live only when Dr. ARK publishes it. */
const CONTENT_PAGE = /^\/(program|about|method|glp-1|conditions\/[a-z0-9-]+)$/;

/** True when a link leads somewhere that exists: built-in pages always, content pages once published. */
export function isLive(href: string, published: readonly string[]): boolean {
  const path = href.split('#')[0];
  return !CONTENT_PAGE.test(path) || published.includes(path.slice(1));
}

export function liveNav(published: readonly string[]) {
  return NAV.filter((item) => isLive(item.href, published));
}
