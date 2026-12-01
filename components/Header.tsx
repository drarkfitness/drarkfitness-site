import Link from 'next/link';
import { NAV } from '@/lib/site';
import ThemeToggle from './ThemeToggle';

export default function Header({ whatsappHref }: { whatsappHref: string }) {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="logo">Dr. <span>ARK</span></Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="btn header-wa" href={whatsappHref} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Sections">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
      </nav>
    </header>
  );
}
