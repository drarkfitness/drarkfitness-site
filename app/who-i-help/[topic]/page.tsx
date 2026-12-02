import EducationalPage, { educationalMetadata } from '@/components/EducationalPage';
import { TOPICS } from '@/lib/topics';

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => TOPICS.map((t) => ({ topic: t.slug }));

type Params = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Params) {
  const { topic } = await params;
  return educationalMetadata(`who-i-help/${topic}`);
}

export default async function TopicPage({ params }: Params) {
  const { topic } = await params;
  return <EducationalPage slug={`who-i-help/${topic}`} relatedKey="topic" />;
}
