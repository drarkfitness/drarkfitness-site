import Link from 'next/link';
import WhatsAppLink from './WhatsAppLink';

/** How educational pages end: a related page, then one soft line. No big buttons. */
export default function EducationalEnd({ related, whatsapp, page }: { related: { href: string; label: string } | null; whatsapp: string; page: string }) {
  return (
    <div className="page-end" data-page-end>
      {related && <p>Related: <Link href={related.href} className="text-link">{related.label}</Link></p>}
      <p className="muted">
        If you&apos;d like to discuss whether this approach suits you, you can{' '}
        <WhatsAppLink number={whatsapp} page={page} variant="text">message Dr. ARK on WhatsApp</WhatsAppLink>.
      </p>
    </div>
  );
}
