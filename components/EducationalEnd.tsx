import Link from 'next/link';
import WhatsAppLink from './WhatsAppLink';

type LinkTo = { href: string; label: string };

/** How educational pages end: a related tool and page, then one clear invitation to talk on WhatsApp. */
export default function EducationalEnd({ related, tool, whatsapp, page }: { related: LinkTo | null; tool?: LinkTo | null; whatsapp: string; page: string }) {
  return (
    <div className="page-end" data-page-end>
      {tool && <p>Try the free <Link href={tool.href} className="text-link">{tool.label}</Link>.</p>}
      {related && <p>Related: <Link href={related.href} className="text-link">{related.label}</Link></p>}
      <p className="page-end-title"><strong>Want help applying this to your own situation?</strong></p>
      <p className="muted">Tell Dr. ARK about your goals and health, and he will tell you honestly whether coaching is right for you.</p>
      <WhatsAppLink number={whatsapp} page={page} />
    </div>
  );
}
