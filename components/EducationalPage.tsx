import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import EducationalEnd from './EducationalEnd';
import JsonLd from './JsonLd';
import { breadcrumbSchema, medicalPageSchema } from '@/lib/schema';
import MarkdownPage from './MarkdownPage';
import { getPage, getPublishedSlugs, getSettings } from '@/lib/data';
import { isLive } from '@/lib/site';
import { RELATED, topicBySlug } from '@/lib/topics';
import { toolBySlug } from '@/lib/tool-pages';
import { pageMetadata } from '@/lib/seo';

export async function educationalMetadata(slug: string): Promise<Metadata> {
  const page = await getPage(slug);
  if (!page) return {};
  return pageMetadata(`/${slug}`, `${page.title} | Dr. ARK`, page.description ?? `${page.title}, explained in plain words by Dr. ARK.`);
}

export default async function EducationalPage({ slug, relatedKey }: { slug: string; relatedKey: keyof typeof RELATED }) {
  const [page, settings, published] = await Promise.all([getPage(slug), getSettings(), getPublishedSlugs()]);
  if (!page) notFound();
  const related = RELATED[relatedKey];
  const t = slug.startsWith('who-i-help/') ? toolBySlug(topicBySlug(slug.slice('who-i-help/'.length))?.tool ?? '') : undefined;
  return (
    <main>
      <JsonLd data={medicalPageSchema(page)} />
      <JsonLd data={breadcrumbSchema(slug.startsWith('who-i-help/') ? [['Who I help', '/who-i-help'], [page.title, `/${slug}`]] : [[page.title, `/${slug}`]])} />
      <MarkdownPage page={page}>
        <EducationalEnd
          related={isLive(related.href, published) ? related : null}
          tool={t ? { href: `/tools/${t.slug}`, label: t.name } : null}
          whatsapp={settings.whatsapp}
          page={slug.replace('/', '-')}
        />
      </MarkdownPage>
    </main>
  );
}
