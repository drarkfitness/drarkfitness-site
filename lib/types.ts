export type Links = Record<'instagram' | 'tiktok' | 'youtube' | 'facebook' | 'linkedin', string | null>;

export interface Settings {
  pricePkr: number;
  priceUsd: number;
  splitPkr: number;
  splitUsd: number;
  doorsOpen: boolean;
  placesLeft: number | null;
  nextStartDate: string | null;
  whatsapp: string;
  whatsappDisplay: string | null;
  email: string | null;
  city: string | null;
  links: Links;
  photoHero: string | null;
  photoAbout: string | null;
  welcomeVideo: string | null;
}

export interface Marker { label: 'Weight' | 'Waist' | 'HbA1c'; start: number; end: number; unit: string }

export interface Result {
  id: string;
  name: string;
  age: string | null;
  ageRange: string | null;
  occupation: string | null;
  duration: string | null;
  category: string | null;
  headline: string | null;
  quote: string | null;
  beforeText: string | null;
  focus: string | null;
  changedText: string | null;
  resultText: string | null;
  limitsNote: string | null;
  photoBefore: string | null;
  photoAfter: string | null;
  markers: Marker[];
}

export interface Faq { id: string; question: string; answer: string; group: string; showOnHome: boolean }

export type ResourceType = 'pdf' | 'diet_chart' | 'course_link' | 'video' | 'other';
export interface Resource { id: string; title: string; description: string | null; type: ResourceType; href: string; createdAt: string }

export interface Page {
  slug: string;
  title: string;
  description: string | null;
  bodyMd: string;
  kind: 'page' | 'condition' | 'tool';
  reviewedBy: string | null;
  reviewedAt: string | null;
  nextReviewAt: string | null;
}

export type Row = Record<string, unknown>;
