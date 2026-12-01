'use client';

import { useEffect, useState } from 'react';
import { readCookie, track } from '@/lib/track';
import { pageKey, SOURCE_COOKIE } from '@/lib/traffic';
import { whatsappUrl } from '@/lib/whatsapp';

type Variant = 'primary' | 'quiet' | 'text';

const CLASS: Record<Variant, string> = { primary: 'btn', quiet: 'btn btn-quiet', text: 'text-link' };

/** A WhatsApp link whose message names the visitor's source and the page. */
export default function WhatsAppLink({
  number,
  page,
  variant = 'primary',
  className,
  children = 'Message Dr. ARK on WhatsApp',
}: {
  number: string;
  page?: string;
  variant?: Variant;
  className?: string;
  children?: React.ReactNode;
}) {
  const [href, setHref] = useState(() => whatsappUrl(number, 'direct', page ?? 'site'));

  useEffect(() => {
    // The visitor's source lives in a browser cookie, so the link is finished after load.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHref(whatsappUrl(number, readCookie(SOURCE_COOKIE) ?? 'direct', page ?? pageKey(location.pathname)));
  }, [number, page]);

  return (
    <a
      className={[CLASS[variant], className].filter(Boolean).join(' ')}
      href={href}
      target="_blank"
      rel="noopener"
      data-variant={variant}
      onClick={() => track('whatsapp_click')}
    >
      {children}
    </a>
  );
}
