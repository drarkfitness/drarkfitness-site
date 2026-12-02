import JsonLd from '@/components/JsonLd';
import MarkdownPage from '@/components/MarkdownPage';
import PageHeader from '@/components/PageHeader';
import WhatsAppLink from '@/components/WhatsAppLink';
import { educationalMetadata } from '@/components/EducationalPage';
import { getPage, getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';

export const revalidate = 3600;

export async function generateMetadata() {
  const live = await educationalMetadata('work-with-dr-ark');
  return Object.keys(live).length > 0
    ? live
    : pageMetadata('/work-with-dr-ark', 'Work with Dr. ARK', 'One-to-one coaching with Dr. ARK, built around your health, your goals and your life. Start with a message on WhatsApp.');
}

/** Always available (old /program links land here). Dr. ARK's own text replaces the short built-in one once he publishes it. */
export default async function WorkWith() {
  const [page, settings] = await Promise.all([getPage('work-with-dr-ark'), getSettings()]);
  const button = (
    <div className="page-end" data-page-end>
      <WhatsAppLink number={settings.whatsapp} page="work-with" />
    </div>
  );
  return (
    <main>
      <JsonLd data={serviceSchema()} />
      <JsonLd data={breadcrumbSchema([['Work with Dr. ARK', '/work-with-dr-ark']])} />
      {page ? (
        <MarkdownPage page={page}>{button}</MarkdownPage>
      ) : (
        <>
          <PageHeader label="Coaching" title="Work with Dr. ARK" lead="One-to-one coaching, built around your health, your goals and your life." />
          <div className="wrap prose">
            <p>Coaching is online, for South Asians in Pakistan and abroad, alongside your own doctor. Tell me about your situation on WhatsApp, and I will tell you honestly whether coaching is right for you. Every coaching option comes with its details and terms in writing before you pay.</p>
            {button}
          </div>
        </>
      )}
    </main>
  );
}
