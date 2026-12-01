import Hero from '@/components/home/Hero';
import { Guarantee, HowItWorks, Includes, Price, Questions, Results, ToolsRow, WhoFor, WhyDrArk } from '@/components/home/Sections';
import { getFaqs, getResults, getSettings } from '@/lib/data';
import { formatPrice, type Region } from '@/lib/region';

export const revalidate = 3600;

export default async function Home({ params }: { params: Promise<{ region: Region }> }) {
  const { region } = await params;
  const [settings, results, faqs] = await Promise.all([getSettings(), getResults({ limit: 3 }), getFaqs({ homeOnly: true })]);
  const price = formatPrice(region, settings);
  return (
    <main>
      <Hero whatsapp={settings.whatsapp} photo={settings.photoHero} />
      <Results results={results} />
      <WhyDrArk video={settings.welcomeVideo} />
      <WhoFor />
      <HowItWorks />
      <Includes />
      <Guarantee />
      <Price settings={settings} price={price.full} split={price.split} />
      <Questions faqs={faqs} price={price.full} />
      <ToolsRow />
    </main>
  );
}
