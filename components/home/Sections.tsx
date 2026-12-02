import Image from 'next/image';
import Link from 'next/link';
import { isLive } from '@/lib/site';
import { TOPICS } from '@/lib/topics';
import WhatsAppLink from '@/components/WhatsAppLink';
import FaqList from '@/components/FaqList';
import ResultCard from '@/components/ResultCard';
import YouTubeLite from '@/components/YouTubeLite';
import { youtubeId } from '@/lib/format';
import type { Faq, Result } from '@/lib/types';

function Head({ n, label, title }: { n: string; label: string; title: React.ReactNode }) {
  return (
    <>
      <p className="section-label">{n} / {label}</p>
      <h2>{title}</h2>
    </>
  );
}

export function Results({ results }: { results: Result[] }) {
  if (results.length === 0) return null;
  return (
    <section className="section" data-section="results">
      <div className="wrap">
        <Head n="04" label="Results" title={<>What changed for <span className="accent">real clients</span></>} />
        <div className="results-row">{results.map((r) => <ResultCard key={r.id} result={r} />)}</div>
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
      <Image src={photo} alt="Dr. Abdur Rehman Khan (Dr. ARK)" fill sizes="(min-width: 900px) 58vw, 100vw" />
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
          <Head n="03" label="Why Dr. ARK" title={<>A doctor, a trainer and a nutrition coach in <span className="accent">one person</span></>} />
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

/** The seven areas, always named so visitors see who this is for; linked only once their page is published. */
export function WhoIHelp({ published }: { published: readonly string[] }) {
  return (
    <section className="section" data-section="who">
      <div className="wrap" data-reveal>
        <Head n="01" label="Who I help" title={<>South Asian adults working on their <span className="accent">health</span></>} />
        <ul className="ticks two">
          {TOPICS.map((t) => (
            <li key={t.slug}>
              {isLive(`/who-i-help/${t.slug}`, published) ? <Link href={`/who-i-help/${t.slug}`} className="text-link">{t.title}</Link> : t.title}
            </li>
          ))}
        </ul>
        <p className="muted">Alongside your own doctor, who stays in charge of your diagnosis and medicines.</p>
      </div>
    </section>
  );
}

const STEPS: [string, string][] = [
  ['Assess', 'I look at your health, reports, medicines, food, sleep and daily life.'],
  ['Plan', 'We agree your goal, and you get a food and training plan that fits your life.'],
  ['Implement', 'You follow it day to day, with my help when life gets in the way.'],
  ['Review', 'I check your progress regularly, not once at the start.'],
  ['Adjust', 'When something stalls or your life changes, I change the plan.'],
];

export function HowIWork({ published }: { published: readonly string[] }) {
  return (
    <section className="section" data-section="how">
      <div className="wrap" data-reveal>
        <Head n="02" label="How I work" title="A plan built around you, then adjusted" />
        <ol className="steps">
          {STEPS.map(([name, line]) => <li key={name} data-step><strong>{name}.</strong> {line}</li>)}
        </ol>
        {isLive('/method', published) && <p><Link href="/method" className="text-link">More on how I work</Link></p>}
      </div>
    </section>
  );
}

export function Questions({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  return (
    <section className="section quiet" data-section="faq">
      <div className="wrap" data-reveal>
        <h2>Questions</h2>
        <FaqList faqs={faqs} />
        <p><Link href="/faq" className="text-link">See all questions</Link></p>
      </div>
    </section>
  );
}

export function WorkWith({ whatsapp, published }: { whatsapp: string; published: readonly string[] }) {
  return (
    <section className="section quiet" data-section="work">
      <div className="wrap" data-reveal>
        <h2>Work with Dr. ARK</h2>
        <p>Coaching is one to one, built around your health, your goals and your life. Tell me about your situation, and I will tell you honestly whether coaching is right for you.</p>
        <div className="actions">
          <WhatsAppLink number={whatsapp} page="home-work" />
          {isLive('/work-with-dr-ark', published) && <Link href="/work-with-dr-ark" className="text-link">How coaching works</Link>}
        </div>
      </div>
    </section>
  );
}

export function FreeResources({ hasResources }: { hasResources: boolean }) {
  return (
    <section className="section quiet" data-section="resources">
      <div className="wrap">
        <p className="label">Free resources</p>
        <p className="tool-links">
          <Link href="/tools/tdee">TDEE calculator</Link>
          <Link href="/tools/bmr">BMR calculator</Link>
          <Link href="/tools/protein">Protein calculator</Link>
          <Link href="/tools/bmi">BMI, South Asian limits</Link>
          <Link href="/tools/waist-to-height">Waist-to-height ratio</Link>
          <Link href="/resources">{hasResources ? 'Downloads and more' : 'All free resources'}</Link>
        </p>
      </div>
    </section>
  );
}
