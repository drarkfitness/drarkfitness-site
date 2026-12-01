import { readFileSync } from 'node:fs';
import path from 'node:path';
import ReactMarkdown from 'react-markdown';

export default function LegalPage({ title, file }: { title: string; file: 'privacy' | 'terms' }) {
  const md = readFileSync(path.join(process.cwd(), 'content', `${file}.md`), 'utf8');
  return (
    <main>
      <article className="prose wrap">
        <h1>{title}</h1>
        <ReactMarkdown>{md}</ReactMarkdown>
      </article>
    </main>
  );
}
