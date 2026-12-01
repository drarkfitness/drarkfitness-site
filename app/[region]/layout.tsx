import { notFound } from 'next/navigation';
import { REGIONS, type Region } from '@/lib/region';

export function generateStaticParams() {
  return REGIONS.map((region) => ({ region }));
}

export default async function RegionLayout({ children, params }: { children: React.ReactNode; params: Promise<{ region: string }> }) {
  const { region } = await params;
  if (!REGIONS.includes(region as Region)) notFound();
  return children;
}
