import EducationalPage, { educationalMetadata } from '@/components/EducationalPage';

export const revalidate = 3600;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  return educationalMetadata(`conditions/${slug}`);
}

export default async function ConditionPage({ params }: Params) {
  const { slug } = await params;
  return <EducationalPage slug={`conditions/${slug}`} relatedKey="condition" />;
}
