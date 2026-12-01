'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { readCookie, track } from '@/lib/track';
import { SOURCE_COOKIE, sourceFrom } from '@/lib/traffic';

/** Remembers where the visitor came from (session cookie) and records one view per page. */
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!readCookie(SOURCE_COOKIE)) {
      const utm = new URLSearchParams(location.search).get('utm_source');
      const external = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : null;
      document.cookie = `${SOURCE_COOKIE}=${sourceFrom({ utm, referrer: external })}; path=/; SameSite=Lax`;
    }
  }, []);

  useEffect(() => {
    track('view', pathname);
  }, [pathname]);

  return null;
}
