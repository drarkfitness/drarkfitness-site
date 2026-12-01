import ResourceList from '@/components/ResourceList';
import EducationalEnd from '@/components/EducationalEnd';
import { getResources, getSettings } from '@/lib/data';
import PageHeader from '@/components/PageHeader';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 3600;
export const metadata = pageMetadata('/resources', 'Free resources | Dr. ARK', 'Free guides, diet charts and course links from Dr. ARK for better blood sugar, PCOS, fatty liver and fat loss on desi food.');

export default async function ResourcesPage() {
  const [resources, settings] = await Promise.all([getResources(), getSettings()]);
  return (
    <main>
      <PageHeader label="Free resources" title="Free resources" lead="Guides, diet charts and courses you can use on your own." />
      <div className="wrap prose">
      {resources.length === 0 ? <p>New guides are being prepared.</p> : <ResourceList resources={resources} />}
      <EducationalEnd related={{ href: '/tools', label: 'Free tools' }} whatsapp={settings.whatsapp} page="resources" />
      </div>
    </main>
  );
}
