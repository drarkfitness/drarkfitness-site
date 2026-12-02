import Hero from '@/components/home/Hero';
import JsonLd from '@/components/JsonLd';
import { businessSchema, personSchema } from '@/lib/schema';
import { FreeResources, HowIWork, Questions, Results, WhoIHelp, WhyDrArk, WorkWith } from '@/components/home/Sections';
import { getFaqs, getPublishedSlugs, getResources, getResults, getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/", "Dr. ARK | Doctor-led metabolic health and fat-loss coaching for South Asians", "Dr. Abdur Rehman Khan (Dr. ARK), MBBS: one-to-one coaching for fat loss, insulin resistance, prediabetes, PCOS and fatty liver, on the food you already eat. Online in Pakistan and abroad.");

export const revalidate = 3600;

export default async function Home() {
  const [settings, results, faqs, resources, published] = await Promise.all([getSettings(), getResults({ limit: 3 }), getFaqs({ homeOnly: true }), getResources(), getPublishedSlugs()]);
  return (
    <main>
      <JsonLd data={personSchema(settings)} />
      <JsonLd data={businessSchema(settings)} />
      <Hero whatsapp={settings.whatsapp} photo={settings.photoHero} published={published} />
      <WhoIHelp published={published} />
      <HowIWork published={published} />
      <WhyDrArk video={settings.welcomeVideo} photo={settings.photoAbout ?? settings.photoHero} published={published} />
      <Results results={results} />
      <FreeResources hasResources={resources.length > 0} />
      <WorkWith whatsapp={settings.whatsapp} published={published} />
      <Questions faqs={faqs} />
    </main>
  );
}
