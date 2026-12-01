import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import EducationalEnd from './EducationalEnd';
import JsonLd from './JsonLd';
import { medicalPageSchema } from '@/lib/schema';
import MarkdownPage from './MarkdownPage';
import { getPage, getPublishedSlugs, getSettings } from '@/lib/data';
import { isLive } from '@/lib/site';
import { RELATED } from '@/lib/medical';
import { pageMetadata } from '@/lib/seo';

export async function educationalMetadata(slug: string): Promise<Metadata> {
  const page = await getPage(slug);
  if (!page) return {};
  return pageMetadata(`/${slug}`, `${page.title} | Dr. ARK`, page.description ?? `${page.title}, explained in plain words by Dr. ARK.`);
}

export default async function EducationalPage({ slug, relatedKey }: { slug: string; relatedKey: string }) {
  const [page, settings, published] = await Promise.all([getPage(slug), getSettings(), getPublishedSlugs()]);
  const related = RELATED[relatedKey];
  if (!page) notFound();
  return (
    <main>
      <JsonLd data={medicalPageSchema(page)} />
      <MarkdownPage page={page}>
        <EducationalEnd related={related && isLive(related.href, published) ? related : null} whatsapp={settings.whatsapp} page={slug.replace('/', '-')} />
      </MarkdownPage>
    </main>
  );
}
