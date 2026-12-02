import type { Metadata } from 'next';
import { Outfit, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Effects from '@/components/Effects';
import Analytics from '@/components/Analytics';
import { getPublishedSlugs, getSettings } from '@/lib/data';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import './globals.css';

const body = Outfit({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
// Only the body font is preloaded; the gold italic word and the small labels can arrive a moment later, so the hero photo loads first.
const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500'], style: ['italic'], variable: '--font-serif', display: 'swap', preload: false });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata(
    '/',
    'Dr. ARK | Doctor-led metabolic health coaching for South Asians',
    'Doctor-led lifestyle coaching for insulin resistance, prediabetes, PCOS and fatty liver, on the food you already eat. In Pakistan or anywhere in the world.',
  ),
};

// Runs before first paint: cookie wins, otherwise the device setting.
const themeScript = `(function(){document.documentElement.classList.add('js');try{var m=document.cookie.match(/(?:^|; )theme=(light|dark)/);var t=m?m[1]:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, published] = await Promise.all([getSettings(), getPublishedSlugs()]);
  return (
    <html lang="en" className={`${body.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Effects />
        <Analytics />
        <Header whatsapp={settings.whatsapp} published={published} />
        {children}
        <Footer published={published} />
      </body>
    </html>
  );
}
