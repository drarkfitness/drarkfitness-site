import type { ReactNode } from 'react';

/** The dark band every inner page opens with: a small label, the page's only h1, and an optional lead. */
export default function PageHeader({ label, title, lead }: { label: ReactNode; title: ReactNode; lead?: ReactNode }) {
  return (
    <header className="band page-header" data-page-header>
      <div className="wrap">
        <p className="section-label">{label}</p>
        <h1>{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
      </div>
    </header>
  );
}
