import Link from 'next/link';
import { TOOLS } from '@/lib/tool-pages';
import PageHeader from '@/components/PageHeader';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/tools', 'Free health calculators | Dr. ARK', 'Free calculators from Dr. ARK: TDEE, BMR, protein, BMI with South Asian limits, and waist-to-height ratio. No sign-up.');

export default function ToolsPage() {
  return (
    <main>
      <PageHeader label="Free tools" title="Free tools" lead="Work out your own numbers. Free, no sign-up, and nothing you type is stored." />
      <div className="wrap prose">
      <ul className="tool-list">
        {TOOLS.map((t) => (
          <li key={t.slug}>
            <Link href={`/tools/${t.slug}`} className="text-link">{t.name}</Link>
            <p className="muted small">{t.description}</p>
          </li>
        ))}
      </ul>
      </div>
    </main>
  );
}
