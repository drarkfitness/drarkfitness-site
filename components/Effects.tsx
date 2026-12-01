'use client';

import { useEffect, useState } from 'react';

/** Scroll progress, header blur, reveal-on-scroll and the soft cursor glow.
 *  Motion effects are skipped for touch devices and reduced motion. */
export default function Effects() {
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const root = document.documentElement;

    const bar = document.querySelector<HTMLElement>('[data-progress]');
    const header = document.querySelector<HTMLElement>('.site-header');
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      header?.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let observer: IntersectionObserver | undefined;
    if (!reduce && 'IntersectionObserver' in window) {
      root.classList.add('js-reveal');
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible');
              observer?.unobserve(e.target);
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      document.querySelectorAll('[data-reveal]').forEach((el) => observer?.observe(el));
    }

    // Pointer and motion settings exist only in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGlow(fine && !reduce);
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!glow) return;
    const el = document.querySelector<HTMLElement>('[data-cursor-glow]');
    let x = window.innerWidth / 2, y = window.innerHeight / 3, tx = x, ty = y, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, [glow]);

  return (
    <>
      <div className="progress" data-progress aria-hidden="true" />
      {glow && <div className="cursor-glow" data-cursor-glow aria-hidden="true" />}
    </>
  );
}
