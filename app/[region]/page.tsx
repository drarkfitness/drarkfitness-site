import { getSettings } from '@/lib/data';
import { formatPrice, type Region } from '@/lib/region';

// Temporary: replaced by the full home page in Task 6.
export default async function Home({ params }: { params: Promise<{ region: Region }> }) {
  const { region } = await params;
  const price = formatPrice(region, await getSettings());
  return (
    <main className="wrap">
      <p data-price>{price.full}</p>
    </main>
  );
}
