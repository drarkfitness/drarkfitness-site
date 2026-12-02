import LegalPage from '@/components/LegalPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata("/privacy", "Privacy policy | Dr. ARK", "What Dr. ARK Fitness collects on this website and in coaching, why, who can see it, and how to ask for it to be deleted.");


export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" file="privacy" />;
}
