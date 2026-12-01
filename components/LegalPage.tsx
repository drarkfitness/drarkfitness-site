import { readFileSync } from 'node:fs';
import path from 'node:path';
import ReactMarkdown from 'react-markdown';
import PageHeader from './PageHeader';

export default function LegalPage({ title, file }: { title: string; file: 'privacy' | 'terms' }) {
  const md = readFileSync(path.join(process.cwd(), 'content', `${file}.md`), 'utf8');
  return (
    <main>
      <PageHeader label="Legal" title={title} />
      <article className="prose wrap">
        <ReactMarkdown>{md}</ReactMarkdown>
      </article>
    </main>
  );
}
