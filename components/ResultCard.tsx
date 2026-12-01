import type { Marker, Result } from '@/lib/types';

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

function MarkerRow({ m }: { m: Marker }) {
  const diff = m.end - m.start;
  const unit = m.unit === '%' ? '%' : ` ${m.unit}`;
  return (
    <div className="marker num">
      <span className="marker-label">{m.label}</span>
      <span>{fmt(m.start)}{unit} → {fmt(m.end)}{unit}</span>
      <span className="marker-change">{diff > 0 ? '+' : diff < 0 ? '−' : ''}{fmt(Math.abs(diff))}{unit}</span>
    </div>
  );
}

/** One client's result as a short, factual case. */
export default function ResultCard({ result, full = false }: { result: Result; full?: boolean }) {
  const who = [result.ageRange ?? result.age, result.occupation, result.duration].filter(Boolean).join(' · ');
  return (
    <article className="result-card" data-reveal>
      {result.photoAfter && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="result-photo" src={result.photoAfter} alt={`${result.name}, after the program`} loading="lazy" />
      )}
      <div className="result-body">
        <p className="label">{result.name}{who ? ` · ${who}` : ''}</p>
        {result.headline && <h3>{result.headline}</h3>}
        {result.markers.length > 0 && <div className="markers">{result.markers.map((m) => <MarkerRow key={m.label} m={m} />)}</div>}
        {full && result.beforeText && <p><strong>Starting point.</strong> {result.beforeText}</p>}
        {full && result.focus && <p><strong>What we worked on.</strong> {result.focus}</p>}
        {full && result.changedText && <p><strong>What changed.</strong> {result.changedText}</p>}
        {result.quote && <blockquote>{result.quote}</blockquote>}
        {result.limitsNote && <p className="muted small">{result.limitsNote}</p>}
      </div>
    </article>
  );
}
