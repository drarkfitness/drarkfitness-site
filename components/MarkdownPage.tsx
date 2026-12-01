import { Children, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import PageHeader from './PageHeader';
import ReviewStamp from './ReviewStamp';
import type { Page } from '@/lib/types';

/** Splits a trailing "{#id}" off a heading so content can link to it (e.g. /program#guarantee). */
function withAnchor(children: ReactNode): { id?: string; children: ReactNode } {
  const parts = Children.toArray(children);
  const last = parts.at(-1);
  if (typeof last === 'string') {
    const m = last.match(/\s*\{#([a-z0-9-]+)\}\s*$/);
    if (m) return { id: m[1], children: [...parts.slice(0, -1), last.slice(0, m.index)] };
  }
  return { children };
}

const H2 = ({ children }: { children?: ReactNode }) => {
  const h = withAnchor(children);
  return <h2 id={h.id}>{h.children}</h2>;
};
const H3 = ({ children }: { children?: ReactNode }) => {
  const h = withAnchor(children);
  return <h3 id={h.id}>{h.children}</h3>;
};
const A = ({ href, children }: { href?: string; children?: ReactNode }) => {
  const external = href?.startsWith('http');
  return <a href={href} className="text-link" {...(external ? { target: '_blank', rel: 'noopener' } : {})}>{children}</a>;
};

const LABELS: Record<string, string> = { program: 'The program', about: 'About', method: 'The method', 'glp-1': 'Medicines' };
function labelFor(slug: string): string {
  return LABELS[slug] ?? (slug.startsWith('conditions/') ? 'Conditions' : 'Dr. ARK');
}

export default function MarkdownPage({ page, children, lead }: { page: Page; children?: ReactNode; lead?: ReactNode }) {
  return (
    <>
    <PageHeader label={labelFor(page.slug)} title={page.title} lead={page.description} />
    <article className="prose wrap">
      {lead}
      <ReviewStamp page={page} />
      <ReactMarkdown components={{ h2: H2, h3: H3, a: A }}>{page.bodyMd}</ReactMarkdown>
      {children}
    </article>
    </>
  );
}
