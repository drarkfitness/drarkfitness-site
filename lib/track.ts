'use client';

import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL, TRACKING_OFF } from './public-config';
import { SOURCE_COOKIE, trackBody, type TrackEvent } from './traffic';

export function readCookie(name: string): string | null {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}

/** Records one event in page_views. Never blocks the page and ignores failures. */
export function track(event: TrackEvent, path: string = location.pathname): void {
  if (TRACKING_OFF) return;
  const body = trackBody(event, path, readCookie(SOURCE_COOKIE) ?? 'direct', document.referrer, /Mobi|Android|iPhone/i.test(navigator.userAgent));
  fetch(`${PUBLIC_SUPABASE_URL}/rest/v1/page_views`, {
    method: 'POST',
    keepalive: true,
    headers: {
      apikey: PUBLIC_SUPABASE_ANON_KEY,
      Authorization: `Bearer ${PUBLIC_SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(body),
  }).catch(() => {});
}
