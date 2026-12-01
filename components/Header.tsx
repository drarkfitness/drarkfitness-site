import Link from 'next/link';
import { liveNav } from '@/lib/site';
import ThemeToggle from './ThemeToggle';
import WhatsAppLink from './WhatsAppLink';

export default function Header({ whatsapp, published }: { whatsapp: string; published: readonly string[] }) {
  const nav = liveNav(published);
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="logo">Dr. <span>ARK</span></Link>
        <nav className="nav" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <WhatsAppLink number={whatsapp} variant="quiet" className="header-wa">WhatsApp</WhatsAppLink>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Sections">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
      </nav>
    </header>
  );
}
