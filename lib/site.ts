export const DEFAULT_WHATSAPP = '923329999875';

export const NAV = [
  { href: '/who-i-help', label: 'Who I help' },
  { href: '/method', label: 'How I work' },
  { href: '/results', label: 'Results' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'Questions' },
] as const;

/** Pages whose text lives in the database and goes live only when Dr. ARK publishes it. */
const CONTENT_PAGE = /^\/(about|method|work-with-dr-ark|who-i-help\/[a-z0-9-]+)$/;

/** True when a link leads somewhere that exists: built-in pages always, content pages once published. */
export function isLive(href: string, published: readonly string[]): boolean {
  const path = href.split('#')[0];
  // The Who I help hub exists once at least one topic is published.
  if (path === '/who-i-help') return published.some((s) => s.startsWith('who-i-help/'));
  return !CONTENT_PAGE.test(path) || published.includes(path.slice(1));
}

export function liveNav(published: readonly string[]) {
  return NAV.filter((item) => isLive(item.href, published));
}
