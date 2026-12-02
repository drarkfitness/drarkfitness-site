import ReactMarkdown from 'react-markdown';
import PageHeader from '@/components/PageHeader';
import WhatsAppLink from '@/components/WhatsAppLink';
import { getPage, getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 3600;
export const metadata = pageMetadata('/contact', 'Contact | Dr. ARK', 'Message Dr. ARK on WhatsApp about coaching. Online coaching for South Asians in Pakistan and abroad.');

/** Always available: WhatsApp first, Instagram second. Dr. ARK's own text appears once he publishes it. */
export default async function Contact() {
  const [page, settings] = await Promise.all([getPage('contact'), getSettings()]);
  return (
    <main>
      <PageHeader label="Contact" title={page?.title ?? 'Contact Dr. ARK'} lead="Online coaching for South Asians in Pakistan and abroad." />
      <div className="wrap prose">
        {page && <ReactMarkdown>{page.bodyMd}</ReactMarkdown>}
        <p><WhatsAppLink number={settings.whatsapp} page="contact" /></p>
        {settings.links.instagram && (
          <p>Or follow and message on <a href={settings.links.instagram} className="text-link" target="_blank" rel="noopener">Instagram</a>.</p>
        )}
      </div>
    </main>
  );
}
