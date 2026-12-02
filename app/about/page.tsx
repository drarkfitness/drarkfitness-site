import Image from 'next/image';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import MarkdownPage from '@/components/MarkdownPage';
import { personSchema } from '@/lib/schema';
import WhatsAppLink from '@/components/WhatsAppLink';
import YouTubeLite from '@/components/YouTubeLite';
import { getPage, getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/about", "About Dr. ARK | Dr. Abdur Rehman Khan", "Dr. Abdur Rehman Khan (Dr. ARK): MBBS, PMDC 829867-03-M, NASM Certified Personal Trainer and Precision Nutrition Level 1. Doctor-led metabolic health and fat-loss coaching, online for South Asians in Pakistan and abroad.");

export const revalidate = 3600;

export default async function AboutPage() {
  const [page, settings] = await Promise.all([getPage('about'), getSettings()]);
  if (!page) notFound();
  return (
    <main>
      <JsonLd data={personSchema(settings)} />
      <MarkdownPage
        page={page}
        lead={
          <div className="about-media">
            {settings.photoHero && (
              <Image src={settings.photoHero} alt="Dr. Abdur Rehman Khan (Dr. ARK)" width={480} height={600} sizes="(min-width: 900px) 420px, 92vw" />
            )}
            {settings.welcomeVideo && <YouTubeLite url={settings.welcomeVideo} title="Meet Dr. ARK" />}
          </div>
        }
      >
        <ul className="creds num">
          <li>MBBS, RMP</li>
          <li>PMDC 829867-03-M</li>
          <li>NASM Certified Personal Trainer</li>
          <li>Precision Nutrition Level 1</li>
        </ul>
        <WhatsAppLink number={settings.whatsapp} page="about" />
      </MarkdownPage>
    </main>
  );
}
