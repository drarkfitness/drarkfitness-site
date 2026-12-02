import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import PageHeader from '@/components/PageHeader';
import { breadcrumbSchema } from '@/lib/schema';
import { getPage, getPublishedSlugs } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { TOPICS } from '@/lib/topics';

export const revalidate = 3600;
export const metadata = pageMetadata('/who-i-help', 'Who I help | Dr. ARK', 'Dr. ARK helps South Asian adults work on fat loss, metabolic health, insulin resistance, prediabetes, PCOS, fatty liver and life on GLP-1 medicines.');

/** The hub lists only the topics Dr. ARK has published; with none published it does not exist. */
export default async function WhoIHelp() {
  const published = await getPublishedSlugs();
  const live = TOPICS.filter((t) => published.includes(`who-i-help/${t.slug}`));
  if (live.length === 0) notFound();
  const [intro, ...pages] = await Promise.all([getPage('who-i-help'), ...live.map((t) => getPage(`who-i-help/${t.slug}`))]);
  return (
    <main>
      <JsonLd data={breadcrumbSchema([['Who I help', '/who-i-help']])} />
      <PageHeader label="Who I help" title={intro?.title ?? 'Who I help'} lead={intro?.description ?? 'South Asian adults working on their weight and metabolic health, alongside their own doctor.'} />
      <div className="wrap prose">
        <ul className="topic-list">
          {live.map((t, i) => (
            <li key={t.slug}>
              <Link href={`/who-i-help/${t.slug}`} className="text-link">{pages[i]?.title ?? t.title}</Link>
              {pages[i]?.description && <p className="muted small">{pages[i]?.description}</p>}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
