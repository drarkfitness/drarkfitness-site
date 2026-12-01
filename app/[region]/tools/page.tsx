import Link from 'next/link';
import { TOOLS } from '@/lib/tool-pages';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/tools', 'Free health calculators | Dr. ARK', 'Free calculators from Dr. ARK: TDEE, BMR, protein, BMI with South Asian limits, and waist-to-height ratio. No sign-up.');

export default function ToolsPage() {
  return (
    <main className="wrap prose">
      <h1>Free tools</h1>
      <p className="lead">Work out your own numbers. Free, no sign-up, and nothing you type is stored.</p>
      <ul className="tool-list">
        {TOOLS.map((t) => (
          <li key={t.slug}>
            <Link href={`/tools/${t.slug}`} className="text-link">{t.name}</Link>
            <p className="muted small">{t.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
