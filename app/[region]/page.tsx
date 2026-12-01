import Hero from '@/components/home/Hero';
import AskYourAi from '@/components/home/AskYourAi';
import JsonLd from '@/components/JsonLd';
import { businessSchema, personSchema } from '@/lib/schema';
import { Guarantee, HowItWorks, Includes, Price, Questions, Results, ToolsRow, WhoFor, WhyDrArk } from '@/components/home/Sections';
import { getFaqs, getPublishedSlugs, getResources, getResults, getSettings } from '@/lib/data';
import { formatPrice, type Region } from '@/lib/region';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/", "Dr. ARK | Doctor-led metabolic health coaching for South Asians", "Doctor-led lifestyle coaching for insulin resistance, prediabetes, PCOS and fatty liver, on the food you already eat. In Pakistan or anywhere in the world.");

export const revalidate = 3600;

export default async function Home({ params }: { params: Promise<{ region: Region }> }) {
  const { region } = await params;
  const [settings, results, faqs, resources, published] = await Promise.all([getSettings(), getResults({ limit: 3 }), getFaqs({ homeOnly: true }), getResources(), getPublishedSlugs()]);
  const price = formatPrice(region, settings);
  return (
    <main>
      <JsonLd data={personSchema(settings)} />
      <JsonLd data={businessSchema(settings)} />
      <Hero whatsapp={settings.whatsapp} photo={settings.photoHero} published={published} />
      <Results results={results} />
      <WhyDrArk video={settings.welcomeVideo} photo={settings.photoAbout ?? settings.photoHero} published={published} />
      <WhoFor />
      <HowItWorks published={published} />
      <Includes published={published} />
      <Guarantee published={published} />
      <Price settings={settings} price={price.full} split={price.split} />
      <Questions faqs={faqs} price={price.full} />
      <ToolsRow hasResources={resources.length > 0} />
      <AskYourAi />
    </main>
  );
}
