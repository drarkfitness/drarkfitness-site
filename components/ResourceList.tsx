import type { Resource, ResourceType } from '@/lib/types';

const ACTION: Record<ResourceType, string> = {
  pdf: 'Download', diet_chart: 'Download', checklist: 'Download', course_link: 'Open', video: 'Watch', book: 'Open', guideline: 'Open', website: 'Open', other: 'Open',
};

/** One flat list of resources: title, a short line and one quiet action. */
export default function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className="resource-list">
      {resources.map((r) => (
        <li key={r.id} data-resource>
          <div>
            <strong>{r.title}</strong>
            {r.description && <p className="muted small">{r.description}</p>}
          </div>
          <a className="btn btn-quiet" href={r.href} target="_blank" rel="noopener">{ACTION[r.type]}<span className="sr-only">: {r.title}</span></a>
        </li>
      ))}
    </ul>
  );
}
