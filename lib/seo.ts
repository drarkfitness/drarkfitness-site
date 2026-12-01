import type { Metadata } from 'next';

export const SITE_URL = 'https://drarkfitness.com';
export const SITE_NAME = 'Dr. ARK Fitness';
export const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: 'Dr. ARK: doctor-led metabolic health coaching' };

/** Title, description, canonical address and link preview for one page. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: 'website', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
