import Image from 'next/image';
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

function Photos({ result }: { result: Result }) {
  const shots = [
    result.photoBefore && { src: result.photoBefore, tag: 'Before' },
    result.photoAfter && { src: result.photoAfter, tag: 'After' },
  ].filter(Boolean) as { src: string; tag: string }[];
  if (shots.length === 0) return null;
  return (
    <div className={`result-photos${shots.length === 2 ? ' pair' : ''}`} data-photos>
      {shots.map((p) => (
        <figure key={p.tag}>
          <Image src={p.src} alt={`${result.name}, ${p.tag.toLowerCase()}`} fill sizes={shots.length === 2 ? '(min-width: 900px) 190px, 42vw' : '(min-width: 900px) 380px, 84vw'} />
          {shots.length === 2 && <figcaption className="num">{p.tag}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

/** One client's result as a short, factual case: who, what we worked on, what changed, their words, and what it does not show. */
export default function ResultCard({ result, full = false }: { result: Result; full?: boolean }) {
  const who = [result.ageRange ?? result.age, result.occupation, result.duration].filter(Boolean).join(' · ');
  return (
    <article className="result-card" data-reveal>
      <Photos result={result} />
      <div className="result-body">
        <p className="label">{result.name}{who ? ` · ${who}` : ''}</p>
        {result.headline && <h3>{result.headline}</h3>}
        {full && result.beforeText && <p><strong>Starting point.</strong> {result.beforeText}</p>}
        {result.focus && <p className="small"><strong>What we worked on.</strong> {result.focus}</p>}
        {result.markers.length > 0 && <div className="markers">{result.markers.map((m) => <MarkerRow key={m.label} m={m} />)}</div>}
        {full && result.changedText && <p><strong>What changed.</strong> {result.changedText}</p>}
        {result.quote && <blockquote>{result.quote}</blockquote>}
        {result.limitsNote && <p className="muted small" data-limits>{result.limitsNote}</p>}
      </div>
    </article>
  );
}
