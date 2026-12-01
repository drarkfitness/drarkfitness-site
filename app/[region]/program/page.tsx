import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import MarkdownPage from '@/components/MarkdownPage';
import { serviceSchema } from '@/lib/schema';
import WhatsAppLink from '@/components/WhatsAppLink';
import { getPage, getSettings } from '@/lib/data';
import { formatDate } from '@/lib/format';
import { formatPrice, type Region } from '@/lib/region';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/program", "The 16-Week Rebuild | Dr. ARK", "Everything the 16-Week Rebuild includes: a doctor's review, a desi food plan, training, weekly reviews in ARK OS, and a refund guarantee.");

export const revalidate = 3600;

export default async function ProgramPage({ params }: { params: Promise<{ region: Region }> }) {
  const { region } = await params;
  const [page, settings] = await Promise.all([getPage('program'), getSettings()]);
  if (!page) notFound();
  const price = formatPrice(region, settings);
  const date = formatDate(settings.nextStartDate);
  const open = settings.doorsOpen && (settings.placesLeft ?? 0) > 0;
  return (
    <main>
      <JsonLd data={serviceSchema(settings, region)} />
      <MarkdownPage page={page}>
        <section className="program-price">
          <h2>Price</h2>
          <p className="price-line"><span className="num" data-price>{price.full}</span> for 16 weeks, or {price.split}.</p>
          {open ? (
            <p><strong>Next cohort</strong>{date ? <>: starts {date}</> : null}. {settings.placesLeft} places currently available.</p>
          ) : (
            <p>The next cohort is not open yet. You can join the waiting list on WhatsApp.</p>
          )}
          <WhatsAppLink number={settings.whatsapp} page="program" />
        </section>
      </MarkdownPage>
    </main>
  );
}
