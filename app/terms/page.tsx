import LegalPage from '@/components/LegalPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/terms", "Terms of service | Dr. ARK", "Terms for using the Dr. ARK website and for coaching: health information, results, your coaching agreement and contact.");


export default function TermsPage() {
  return <LegalPage title="Terms of service" file="terms" />;
}
