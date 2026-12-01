import ResourceList from '@/components/ResourceList';
import EducationalEnd from '@/components/EducationalEnd';
import { getResources, getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 3600;
export const metadata = pageMetadata('/resources', 'Free resources | Dr. ARK', 'Free guides, diet charts and course links from Dr. ARK for better blood sugar, PCOS, fatty liver and fat loss on desi food.');

export default async function ResourcesPage() {
  const [resources, settings] = await Promise.all([getResources(), getSettings()]);
  return (
    <main className="wrap prose">
      <h1>Free resources</h1>
      <p className="lead">Guides, diet charts and courses you can use on your own.</p>
      {resources.length === 0 ? <p>New guides are being prepared.</p> : <ResourceList resources={resources} />}
      <EducationalEnd related={{ href: '/tools', label: 'Free tools' }} whatsapp={settings.whatsapp} page="resources" />
    </main>
  );
}
