import Link from 'next/link';
import ResultCard from '@/components/ResultCard';
import WhatsAppLink from '@/components/WhatsAppLink';
import { getResults, getSettings } from '@/lib/data';
import { GOALS } from '@/lib/goals';
import PageHeader from '@/components/PageHeader';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/results", "Client results | Dr. ARK", "Real client results from the 16-Week Rebuild, shared with written consent: starting point, what changed and the numbers.");


export default async function ResultsPage({ searchParams }: { searchParams: Promise<{ goal?: string }> }) {
  const { goal } = await searchParams;
  const filter = goal && GOALS[goal] ? goal : undefined;
  const [all, settings] = await Promise.all([getResults(), getSettings()]);
  const shown = filter ? all.filter((r) => r.category === filter) : all;
  const present = Object.keys(GOALS).filter((g) => all.some((r) => r.category === g));
  return (
    <main>
      <PageHeader label="Results" title="Client results" lead={<>Each result is shared with the client&apos;s written consent. Results differ from person to person.</>} />
      <div className="wrap prose-wide">
      {all.length === 0 ? (
        <p>Client results will appear here as clients finish the program.</p>
      ) : (
        <>
          {present.length > 1 && (
            <nav className="filters" aria-label="Filter by goal">
              <Link href="/results" aria-current={!filter ? 'page' : undefined}>All</Link>
              {present.map((g) => (
                <Link key={g} href={`/results?goal=${g}`} aria-current={filter === g ? 'page' : undefined}>{GOALS[g]}</Link>
              ))}
            </nav>
          )}
          <div className="results-grid">{shown.map((r) => <ResultCard key={r.id} result={r} full />)}</div>
        </>
      )}
      <WhatsAppLink number={settings.whatsapp} page="results" />
      </div>
    </main>
  );
}
