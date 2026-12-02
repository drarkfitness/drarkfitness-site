import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import MarkdownPage from '@/components/MarkdownPage';
import WhatsAppLink from '@/components/WhatsAppLink';
import { educationalMetadata } from '@/components/EducationalPage';
import { getPage, getSettings } from '@/lib/data';
import { serviceSchema } from '@/lib/schema';

export const revalidate = 3600;
export const generateMetadata = () => educationalMetadata('work-with-dr-ark');

export default async function WorkWith() {
  const [page, settings] = await Promise.all([getPage('work-with-dr-ark'), getSettings()]);
  if (!page) notFound();
  return (
    <main>
      <JsonLd data={serviceSchema()} />
      <MarkdownPage page={page}>
        <div className="page-end" data-page-end>
          <WhatsAppLink number={settings.whatsapp} page="work-with" />
        </div>
      </MarkdownPage>
    </main>
  );
}
