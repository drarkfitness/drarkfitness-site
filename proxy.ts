import { NextResponse, type NextRequest } from 'next/server';
import { pickRegion, REGION_COOKIE } from '@/lib/region';

/** Picks the price region and serves the matching pre-rendered page. URLs never show the region. */
export function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const first = pathname.split('/')[1];

  if (first === 'sa' || first === 'intl') {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(first.length + 1) || '/';
    return NextResponse.redirect(url, 308);
  }

  const currency = searchParams.get('currency')?.toLowerCase() ?? null;
  const region = pickRegion({
    currency,
    cookie: req.cookies.get(REGION_COOKIE)?.value,
    country: req.headers.get('x-vercel-ip-country'),
  });

  const url = req.nextUrl.clone();
  url.pathname = `/${region}${pathname === '/' ? '' : pathname}`;
  const res = NextResponse.rewrite(url);
  if (currency === 'pkr' || currency === 'usd') {
    res.cookies.set(REGION_COOKIE, region, { path: '/', maxAge: 60 * 60 * 24 * 30, sameSite: 'lax' });
  }
  res.headers.set('Vary', 'x-vercel-ip-country, cookie');
  return res;
}

export const config = {
  // Skip API routes, Next internals and any file with an extension (admin.html, robots.txt, llms.txt, images).
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
