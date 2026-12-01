export type Source = 'ig' | 'tt' | 'yt' | 'google' | 'direct' | 'other';
export type TrackEvent = 'view' | 'whatsapp_click' | 'ai_review_click' | 'tool_use';
export const SOURCE_COOKIE = 'src';

const RULES: [RegExp, Source][] = [
  [/instagram|^ig$/i, 'ig'],
  [/tiktok|^tt$/i, 'tt'],
  [/youtube|youtu\.be|^yt$/i, 'yt'],
  [/google/i, 'google'],
];

function match(v: string): Source {
  for (const [re, s] of RULES) if (re.test(v)) return s;
  return 'other';
}

/** utm_source wins; otherwise the referring site; nothing at all is "direct". */
export function sourceFrom(p: { utm?: string | null; referrer?: string | null }): Source {
  if (p.utm) return match(p.utm);
  if (p.referrer) {
    try {
      return match(new URL(p.referrer).hostname);
    } catch {
      return 'other';
    }
  }
  return 'direct';
}

export function pageKey(path: string): string {
  const parts = path.split('/').filter(Boolean);
  return parts.length ? parts.join('-') : 'home';
}

export function trackBody(event: TrackEvent, path: string, source: string, referrer: string | null, mobile: boolean) {
  return { event, path, page: pageKey(path), source, referrer: referrer || null, device: mobile ? 'mobile' : 'desktop' };
}
