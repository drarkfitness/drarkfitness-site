'use client';

import { useEffect } from 'react';

/** The gold scroll-progress line and the header's state. Motion itself is CSS-only (see globals.css). */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const bar = document.querySelector<HTMLElement>('[data-progress]');
    const header = document.querySelector<HTMLElement>('.site-header');
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      // Look the band up each time: after moving to another page it is a different element.
      const band = document.querySelector<HTMLElement>('main > .band:first-of-type');
      const edge = band ? band.offsetHeight - (header?.offsetHeight ?? 0) : window.innerHeight * 0.6;
      header?.classList.toggle('scrolled', window.scrollY > Math.max(edge, 1));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return <div className="progress" data-progress aria-hidden="true" />;
}
