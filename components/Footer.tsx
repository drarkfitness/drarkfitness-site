import Link from 'next/link';
import { liveNav } from '@/lib/site';

export default function Footer({ published }: { published: readonly string[] }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <p><strong>Dr. ARK Fitness</strong> by Dr. Abdur Rehman Khan (Dr. ARK)</p>
            <p className="muted">Doctor-led metabolic health and fat-loss coaching. Online coaching for South Asians in Pakistan and abroad.</p>
            <p className="muted num" style={{ fontSize: 13 }}>MBBS, RMP · PMDC 829867-03-M · NASM Certified Personal Trainer · Precision Nutrition Level 1</p>
          </div>
          <ul>
            {liveNav(published).map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
          <ul>
            <li><Link href="/work-with-dr-ark">Work with Dr. ARK</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/resources">Free resources</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
        </div>
        <p className="fineprint">Results are different for everyone and depend on how closely the plan is followed. Information on this website is general and does not replace advice from your own doctor.</p>
      </div>
    </footer>
  );
}
