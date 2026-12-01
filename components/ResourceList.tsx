import type { Resource, ResourceType } from '@/lib/types';

const GROUP: Record<ResourceType, string> = {
  pdf: 'Guides',
  diet_chart: 'Diet charts',
  course_link: 'Courses',
  video: 'Videos',
  other: 'More',
};
const ACTION: Record<ResourceType, string> = { pdf: 'Download', diet_chart: 'Download', course_link: 'Open', video: 'Watch', other: 'Open' };

export default function ResourceList({ resources }: { resources: Resource[] }) {
  const types = (Object.keys(GROUP) as ResourceType[]).filter((t) => resources.some((r) => r.type === t));
  return (
    <>
      {types.map((t) => (
        <section key={t} className="resource-group">
          <h2>{GROUP[t]}</h2>
          <ul className="resource-list">
            {resources.filter((r) => r.type === t).map((r) => (
              <li key={r.id} data-resource>
                <div>
                  <strong>{r.title}</strong>
                  {r.description && <p className="muted small">{r.description}</p>}
                </div>
                <a className="btn btn-quiet" href={r.href} target="_blank" rel="noopener">{ACTION[r.type]}<span className="sr-only">: {r.title}</span></a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
