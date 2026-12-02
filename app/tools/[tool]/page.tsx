import Link from 'next/link';
import { notFound } from 'next/navigation';
import ToolForm from '@/components/ToolForm';
import { getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/PageHeader';
import { TOOLS, toolBySlug } from '@/lib/tool-pages';

type Params = { params: Promise<{ tool: string }> };

export function generateStaticParams() {
  return TOOLS.map((t) => ({ tool: t.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params) {
  const t = toolBySlug((await params).tool);
  return t ? pageMetadata(`/tools/${t.slug}`, `${t.title} | Dr. ARK`, t.description) : {};
}

export default async function ToolPage({ params }: Params) {
  const t = toolBySlug((await params).tool);
  if (!t) notFound();
  const settings = await getSettings();
  return (
    <main>
      <PageHeader label={<Link href="/tools">Free tools</Link>} title={t.title} lead={t.intro} />
      <div className="wrap prose">
      <ToolForm tool={t.slug} whatsapp={settings.whatsapp} />
      {t.slug === 'protein' && (
        <p className="muted small">If you have kidney disease, check with your doctor before eating more protein.</p>
      )}
      <p className="muted small">
        Source: {t.source.href ? <a href={t.source.href} className="text-link" target="_blank" rel="noopener">{t.source.label}</a> : t.source.label}.
        {t.slug === 'bmi' || t.slug === 'waist-to-height' ? ' For adults with a BMI under 35.' : ''}
      </p>
      </div>
    </main>
  );
}
