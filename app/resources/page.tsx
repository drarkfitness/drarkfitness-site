import Link from 'next/link';
import ResourceList from '@/components/ResourceList';
import EducationalEnd from '@/components/EducationalEnd';
import PageHeader from '@/components/PageHeader';
import { getResources, getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { TOOLS } from '@/lib/tool-pages';

export const revalidate = 3600;
export const metadata = pageMetadata('/resources', 'Free resources | Dr. ARK', 'Free calculators, downloads and recommended reading from Dr. ARK on fat loss, blood sugar, PCOS and fatty liver, for South Asian food and lives.');

/** One page, three sections. Empty sections are hidden; the tools always show. */
export default async function ResourcesPage() {
  const [resources, settings] = await Promise.all([getResources(), getSettings()]);
  const downloads = resources.filter((r) => r.section === 'download');
  const recommended = resources.filter((r) => r.section === 'recommended');
  return (
    <main>
      <PageHeader label="Free resources" title="Free resources" lead="Calculators, downloads and reading I recommend. Free to use, whether or not you ever work with me." />
      <div className="wrap prose">
        <section className="resource-group" data-section="tools">
          <h2>Tools</h2>
          <ul className="tool-list">
            {TOOLS.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="text-link">{t.name}</Link>
                <p className="muted small">{t.description}</p>
              </li>
            ))}
          </ul>
        </section>
        {downloads.length > 0 && (
          <section className="resource-group" data-section="downloads">
            <h2>PDFs and checklists</h2>
            <ResourceList resources={downloads} />
          </section>
        )}
        {recommended.length > 0 && (
          <section className="resource-group" data-section="recommended">
            <h2>Recommended</h2>
            <ResourceList resources={recommended} />
          </section>
        )}
        {downloads.length === 0 && recommended.length === 0 && <p className="muted">New guides are being prepared.</p>}
        <EducationalEnd related={null} whatsapp={settings.whatsapp} page="resources" />
      </div>
    </main>
  );
}
