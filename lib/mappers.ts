import { DEFAULT_WHATSAPP } from './site';
import type { Faq, Links, Marker, Page, Resource, ResourceType, Result, Row, Settings } from './types';

export function parsePrice(v: string | null | undefined): number | null {
  if (!v) return null;
  const digits = v.replace(/[^\d.]/g, '');
  return digits ? Number(digits) : null;
}

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);
const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

const PROFILE: Record<keyof Links, (h: string) => string> = {
  instagram: (h) => `https://www.instagram.com/${h}`,
  tiktok: (h) => `https://www.tiktok.com/@${h}`,
  youtube: (h) => `https://www.youtube.com/@${h}`,
  facebook: (h) => `https://www.facebook.com/${h}`,
  linkedin: (h) => `https://www.linkedin.com/in/${h}`,
};

function link(kind: keyof Links, v: string | null): string | null {
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return v;
  return PROFILE[kind](v.replace(/^@/, ''));
}

export function settingsFromRows(rows: { key: string; value: string | null }[]): Settings {
  const m = new Map(rows.map((r) => [r.key, r.value ?? '']));
  const pick = (k: string) => str(m.get(`v2_${k}`)) ?? str(m.get(k));
  const doorsOpen = pick('doors_open') === 'true';
  const places = num(pick('places_left'));
  return {
    pricePkr: parsePrice(pick('price_pkr')) ?? 80000,
    priceUsd: parsePrice(pick('price_usd')) ?? 499,
    splitPkr: parsePrice(pick('price_pkr_split')) ?? 42500,
    splitUsd: parsePrice(pick('price_usd_split')) ?? 265,
    doorsOpen,
    placesLeft: doorsOpen ? places : null,
    nextStartDate: pick('next_start_date'),
    whatsapp: (pick('whatsapp_number') ?? DEFAULT_WHATSAPP).replace(/\D/g, ''),
    whatsappDisplay: pick('whatsapp_display'),
    email: pick('email'),
    city: pick('city'),
    links: {
      instagram: link('instagram', pick('instagram')),
      tiktok: link('tiktok', pick('tiktok')),
      youtube: link('youtube', pick('youtube')),
      facebook: link('facebook', pick('facebook')),
      linkedin: link('linkedin', pick('linkedin')),
    },
    photoHero: pick('photo_hero'),
    photoAbout: pick('photo_about'),
    welcomeVideo: pick('welcome_video_youtube') ?? pick('video_url'),
  };
}

function marker(label: Marker['label'], start: unknown, end: unknown, unit: string): Marker | null {
  const s = num(start), e = num(end);
  return s !== null && e !== null ? { label, start: s, end: e, unit } : null;
}

export function resultFromRow(r: Row): Result | null {
  if (r.published !== true || r.consent_given !== true) return null;
  const markers = [
    marker('Weight', r.weight_start, r.weight_end, str(r.weight_unit) ?? 'kg'),
    marker('Waist', r.waist_start, r.waist_end, str(r.waist_unit) ?? 'in'),
    marker('HbA1c', r.hba1c_start, r.hba1c_end, '%'),
  ].filter((x): x is Marker => x !== null);
  return {
    id: String(r.id),
    name: str(r.name) ?? 'Client',
    age: str(r.age),
    ageRange: str(r.age_range),
    occupation: str(r.occupation),
    duration: str(r.duration),
    category: str(r.category),
    headline: str(r.headline),
    quote: str(r.quote),
    beforeText: str(r.before_text),
    focus: str(r.focus),
    changedText: str(r.changed_text),
    resultText: str(r.result_text),
    limitsNote: str(r.limits_note),
    photoBefore: str(r.photo_before),
    photoAfter: str(r.photo_after),
    markers,
  };
}

const bySort = (a: Row, b: Row) => (num(a.sort_order) ?? 0) - (num(b.sort_order) ?? 0);

export function resultsFromRows(rows: Row[]): Result[] {
  return [...rows].sort(bySort).map(resultFromRow).filter((r): r is Result => r !== null);
}

export function faqsFromRows(rows: Row[]): Faq[] {
  return [...rows]
    .filter((r) => r.published === true && num(r.site_version) === 2)
    .sort(bySort)
    .map((r) => ({
      id: String(r.id),
      question: str(r.question) ?? '',
      answer: str(r.answer) ?? '',
      group: str(r.group_name) ?? 'The program',
      showOnHome: r.show_on_home === true,
    }));
}

const TYPES: ResourceType[] = ['pdf', 'diet_chart', 'course_link', 'video', 'other'];

export function resourcesFromRows(rows: Row[]): Resource[] {
  return rows
    .filter((r) => r.published === true && (str(r.file_url) || str(r.link_url)))
    .map((r) => ({
      id: String(r.id),
      title: str(r.title) ?? '',
      description: str(r.description),
      type: (TYPES.includes(r.type as ResourceType) ? r.type : 'other') as ResourceType,
      href: (str(r.file_url) ?? str(r.link_url)) as string,
      createdAt: String(r.created_at ?? ''),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function pageFromRow(r: Row | null | undefined): Page | null {
  if (!r || r.status !== 'published' || !str(r.slug)) return null;
  const kind = r.kind === 'condition' || r.kind === 'tool' ? r.kind : 'page';
  return {
    slug: String(r.slug),
    title: str(r.title) ?? '',
    description: str(r.description),
    bodyMd: typeof r.body_md === 'string' ? r.body_md : '',
    kind,
    reviewedBy: str(r.reviewed_by),
    reviewedAt: str(r.reviewed_at),
    nextReviewAt: str(r.next_review_at),
  };
}
