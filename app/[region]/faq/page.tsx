import FaqList from '@/components/FaqList';
import JsonLd from '@/components/JsonLd';
import { faqSchema } from '@/lib/schema';
import WhatsAppLink from '@/components/WhatsAppLink';
import { getFaqs, getSettings } from '@/lib/data';
import { formatPrice, type Region } from '@/lib/region';
import { FAQ_GROUPS } from '@/lib/goals';
import PageHeader from '@/components/PageHeader';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/faq", "Questions | Dr. ARK", "Answers about the 16-Week Rebuild: food, training, medicines, blood tests, price, the guarantee and coaching from abroad.");

export const revalidate = 3600;

export default async function FaqPage({ params }: { params: Promise<{ region: Region }> }) {
  const { region } = await params;
  const [faqs, settings] = await Promise.all([getFaqs(), getSettings()]);
  const price = formatPrice(region, settings).full;
  const known = new Set(FAQ_GROUPS);
  const groups = [...FAQ_GROUPS, ...new Set(faqs.map((f) => f.group).filter((g) => !known.has(g)))];
  return (
    <main>
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs, price)} />}
      <PageHeader label="Questions" title="Questions" />
      <div className="wrap prose-wide">
      {groups.map((g) => {
        const items = faqs.filter((f) => f.group === g);
        return items.length ? (
          <section key={g} className="faq-group">
            <h2>{g}</h2>
            <FaqList faqs={items} price={price} />
          </section>
        ) : null;
      })}
      <p className="muted">Your question is not here? Ask on WhatsApp.</p>
      <WhatsAppLink number={settings.whatsapp} page="faq" />
      </div>
    </main>
  );
}
