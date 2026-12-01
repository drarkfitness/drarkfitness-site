import Link from 'next/link';
import { isLive } from '@/lib/site';
import FaqList from '@/components/FaqList';
import ResultCard from '@/components/ResultCard';
import WhatsAppLink from '@/components/WhatsAppLink';
import YouTubeLite from '@/components/YouTubeLite';
import { formatDate, youtubeId } from '@/lib/format';
import type { Faq, Result, Settings } from '@/lib/types';

function Head({ n, label, title }: { n: string; label: string; title: React.ReactNode }) {
  return (
    <>
      <p className="label">{n} / {label}</p>
      <h2>{title}</h2>
    </>
  );
}

export function Results({ results }: { results: Result[] }) {
  if (results.length === 0) return null;
  return (
    <section className="section strong" data-section="results">
      <div className="wrap">
        <Head n="01" label="Results" title={<>What changed for <span className="accent">real clients</span></>} />
        <div className="results-grid">{results.map((r) => <ResultCard key={r.id} result={r} />)}</div>
        <p><Link href="/results" className="text-link">See all results</Link></p>
      </div>
    </section>
  );
}

const CREDS = ['MBBS, RMP', 'PMDC 829867-03-M', 'NASM Certified Personal Trainer', 'Precision Nutrition Level 1'];

/** The video when there is a YouTube link; otherwise Dr. ARK's photo with his credentials; otherwise no frame at all. */
function Media({ video, photo }: { video: string | null; photo: string | null }) {
  if (video && youtubeId(video)) return <div className="media" data-media><YouTubeLite url={video} title="Meet Dr. ARK" /></div>;
  if (!photo) return null;
  return (
    <div className="media media-photo" data-media>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt="Dr. Abdur Rehman Khan (Dr. ARK)" loading="lazy" />
      <ul className="media-creds num">{CREDS.map((c) => <li key={c}>{c}</li>)}</ul>
    </div>
  );
}

export function WhyDrArk({ video, photo, published }: { video: string | null; photo: string | null; published: readonly string[] }) {
  const hasMedia = Boolean((video && youtubeId(video)) || photo);
  return (
    <section className="section" data-section="why">
      <div className={`wrap${hasMedia ? ' why-grid' : ''}`}>
        <Media video={video} photo={photo} />
        <div data-reveal>
          <Head n="02" label="Why Dr. ARK" title={<>A doctor, a trainer and a nutrition coach in <span className="accent">one person</span></>} />
          <p>
            I am Dr. Abdur Rehman Khan. In medicine I kept meeting people too late, after years of sugar creeping up in tests nobody followed.
            I trained separately as a personal trainer and a nutrition coach so I could help people long before they need medicine.
          </p>
          <ul className="creds num">{CREDS.map((c) => <li key={c}>{c}</li>)}</ul>
          {isLive('/about', published) && <p><Link href="/about" className="text-link">More about Dr. ARK</Link></p>}
        </div>
      </div>
    </section>
  );
}

export function WhoFor() {
  return (
    <section className="section" data-section="who">
      <div className="wrap" data-reveal>
        <Head n="03" label="Who it is for" title="Is this you?" />
        <ul className="ticks">
          <li>Your sugar or HbA1c keeps creeping up, and nobody told you how to bring it down.</li>
          <li>You have insulin resistance or prediabetes.</li>
          <li>You have PCOS, and losing weight feels twice as hard.</li>
          <li>A scan showed fatty liver.</li>
          <li>Belly fat that has not moved in years.</li>
          <li>Diabetes runs in your family, and you want to know where you stand.</li>
        </ul>
        <p className="muted">
          Earlier attempts often stop working because food, exercise, sleep, stress and medical factors need to be handled together, and a plan
          that leaves one of them out is hard to keep.
        </p>
      </div>
    </section>
  );
}

export function HowItWorks({ published }: { published: readonly string[] }) {
  return (
    <section className="section" data-section="how">
      <div className="wrap" data-reveal>
        <Head n="04" label="How it works" title="Three steps" />
        <ol className="steps">
          <li><strong>We talk.</strong> A free chat on WhatsApp. I tell you honestly whether this is right for you.</li>
          <li><strong>Your plan.</strong> I read your history, medicines and reports, we agree your goal in writing, and you get a food and training plan built around your life.</li>
          <li><strong>I check every week.</strong> You log your day in the ARK OS app in under two minutes. I read your week, send you a voice note, and change the plan when your numbers stall.</li>
        </ol>
        {isLive('/method', published) && <p><Link href="/method" className="text-link">How the ARK Method works</Link></p>}
      </div>
    </section>
  );
}

export function Includes({ published }: { published: readonly string[] }) {
  return (
    <section className="section" data-section="include">
      <div className="wrap" data-reveal>
        <Head n="05" label="The program" title="What the 16 weeks include" />
        <ul className="ticks two">
          <li>A full health review by a doctor: your history, medicines and reports</li>
          <li>Your blood tests read and explained in plain words, at the start and at the end</li>
          <li>A food plan on the food your family already cooks</li>
          <li>A training plan of three sessions a week, at home or in a gym</li>
          <li>Daily tracking in the ARK OS app</li>
          <li>A weekly review and voice note from Dr. ARK</li>
          <li>Help with habits, cravings, stress and sleep</li>
          <li>WhatsApp six days a week, and a video call every month</li>
        </ul>
        <p className="muted">Practical guides are included where useful.</p>
        {isLive('/program', published) && <p><Link href="/program" className="text-link">The full program</Link></p>}
      </div>
    </section>
  );
}

export function Guarantee({ published }: { published: readonly string[] }) {
  return (
    <section className="section quiet" data-section="guarantee">
      <div className="wrap" data-reveal>
        <h2>The guarantee</h2>
        <p>
          Follow at least 80% of your plan for 16 weeks. If you don&apos;t reach the goal we agree on at the start, you get your full fee back.
        </p>
        <p className="muted">
          No one can honestly promise your body a number, so the goal is one we set together from your own history and reports.
          {isLive('/program', published) && <>{' '}<Link href="/program#guarantee" className="text-link">Full terms</Link></>}
        </p>
      </div>
    </section>
  );
}

export function Price({ settings, price, split }: { settings: Settings; price: string; split: string }) {
  const date = formatDate(settings.nextStartDate);
  const open = settings.doorsOpen && (settings.placesLeft ?? 0) > 0;
  return (
    <section className="section quiet" data-section="price">
      <div className="wrap" data-reveal>
        <h2>Price</h2>
        <p className="price-line"><span className="num" data-price>{price}</span> for 16 weeks, or {split}.</p>
        {open ? (
          <>
            <p><strong>Next cohort</strong>{date ? <>: starts {date}</> : null}. {settings.placesLeft} places currently available.</p>
            <WhatsAppLink number={settings.whatsapp} page="price" />
          </>
        ) : (
          <>
            <p>The next cohort is not open yet.</p>
            <WhatsAppLink number={settings.whatsapp} page="waitlist" variant="quiet">Join the waiting list on WhatsApp</WhatsAppLink>
          </>
        )}
      </div>
    </section>
  );
}

export function Questions({ faqs, price }: { faqs: Faq[]; price: string }) {
  return (
    <section className="section quiet" data-section="faq">
      <div className="wrap" data-reveal>
        <h2>Questions</h2>
        {faqs.length > 0 && <FaqList faqs={faqs} price={price} />}
        <p><Link href="/faq" className="text-link">See all questions</Link></p>
      </div>
    </section>
  );
}

export function ToolsRow({ hasResources }: { hasResources: boolean }) {
  return (
    <section className="section quiet" data-section="tools">
      <div className="wrap">
        <p className="label">Free tools and resources</p>
        <p className="tool-links">
          <Link href="/tools/tdee">TDEE calculator</Link>
          <Link href="/tools/bmr">BMR calculator</Link>
          <Link href="/tools/protein">Protein calculator</Link>
          <Link href="/tools/bmi">BMI, South Asian limits</Link>
          <Link href="/tools/waist-to-height">Waist-to-height ratio</Link>
          {hasResources && <Link href="/resources">Free resources</Link>}
        </p>
      </div>
    </section>
  );
}
