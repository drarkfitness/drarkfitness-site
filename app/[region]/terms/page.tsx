import LegalPage from '@/components/LegalPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/terms", "Terms of service | Dr. ARK", "Terms for the Dr. ARK Fitness website and the 16-Week Rebuild, including price, payment and the refund guarantee.");


export default function TermsPage() {
  return <LegalPage title="Terms of service" file="terms" />;
}
