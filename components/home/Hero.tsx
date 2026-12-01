import Link from 'next/link';
import WhatsAppLink from '@/components/WhatsAppLink';
import { isLive } from '@/lib/site';

export default function Hero({ whatsapp, photo, published }: { whatsapp: string; photo: string | null; published: readonly string[] }) {
  return (
    <section className="hero" data-section="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="label">Dr. ARK&apos;s 16-Week Rebuild</p>
          <h1>Bring your sugar down. Lose the belly. Keep eating <span className="accent">roti.</span></h1>
          <p className="identity">Doctor-led metabolic health coaching for South Asians</p>
          <p className="lead">
            Lifestyle coaching for insulin resistance, prediabetes, PCOS and fatty liver. Your plan is built on your food, your schedule and
            your reports, and a doctor checks on you every week. In Pakistan or anywhere in the world.
          </p>
          <div className="actions">
            <WhatsAppLink number={whatsapp} page="home" />
            {isLive('/program', published) && <Link href="/program" className="text-link">See how the Rebuild works</Link>}
          </div>
          <p className="trust num">MBBS · PMDC 829867-03-M · NASM Certified Personal Trainer · Precision Nutrition Level 1</p>
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="hero-photo" src={photo} alt="Dr. Abdur Rehman Khan (Dr. ARK)" fetchPriority="high" width={600} height={750} />
        )}
      </div>
    </section>
  );
}
