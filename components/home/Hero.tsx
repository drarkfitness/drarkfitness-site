import Image from 'next/image';
import Link from 'next/link';
import WhatsAppLink from '@/components/WhatsAppLink';
import { isLive } from '@/lib/site';

/** The dark top band. Dr. ARK's photo is part of the band, faded into it, never in a box. */
export default function Hero({ whatsapp, photo, published }: { whatsapp: string; photo: string | null; published: readonly string[] }) {
  return (
    <>
      <section className={`hero band${photo ? ' has-photo' : ''}`} data-section="hero">
        {photo && (
          <div className="hero-media">
            <Image
              src={photo}
              alt="Dr. Abdur Rehman Khan (Dr. ARK)"
              fill
              sizes="(min-width: 900px) 55vw, 100vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        )}
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="section-label">Dr. Abdur Rehman Khan · Dr. ARK</p>
            <h1>Bring your sugar down. Lose the belly. Keep eating <span className="accent">roti.</span></h1>
            <p className="identity">Doctor-led metabolic health coaching for South Asians</p>
            <div className="actions">
              <WhatsAppLink number={whatsapp} page="home" />
              {isLive('/program', published) && <Link href="/program" className="text-link">See how the Rebuild works</Link>}
            </div>
            <p className="trust num">MBBS · PMDC 829867-03-M · NASM Certified Personal Trainer · Precision Nutrition Level 1</p>
          </div>
        </div>
      </section>
      <div className="wrap">
        <p className="hero-lead">
          Lifestyle coaching for insulin resistance, prediabetes, PCOS and fatty liver. Your plan is built on your food, your schedule and
          your reports, and a doctor checks on you every week. In Pakistan or anywhere in the world.
        </p>
      </div>
    </>
  );
}
