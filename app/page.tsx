import Hero from '@/components/home/Hero';
import JsonLd from '@/components/JsonLd';
import { businessSchema, personSchema } from '@/lib/schema';
import { HowItWorks, Questions, Results, ToolsRow, WhoFor, WhyDrArk } from '@/components/home/Sections';
import { getFaqs, getPublishedSlugs, getResources, getResults, getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/", "Dr. ARK | Doctor-led metabolic health coaching for South Asians", "Doctor-led lifestyle coaching for insulin resistance, prediabetes, PCOS and fatty liver, on the food you already eat. In Pakistan or anywhere in the world.");

export const revalidate = 3600;

export default async function Home() {
  const [settings, results, faqs, resources, published] = await Promise.all([getSettings(), getResults({ limit: 3 }), getFaqs({ homeOnly: true }), getResources(), getPublishedSlugs()]);
  return (
    <main>
      <JsonLd data={personSchema(settings)} />
      <JsonLd data={businessSchema(settings)} />
      <Hero whatsapp={settings.whatsapp} photo={settings.photoHero} published={published} />
      <Results results={results} />
      <WhyDrArk video={settings.welcomeVideo} photo={settings.photoAbout ?? settings.photoHero} published={published} />
      <WhoFor />
      <HowItWorks published={published} />
      <Questions faqs={faqs} />
      <ToolsRow hasResources={resources.length > 0} />
    </main>
  );
}
