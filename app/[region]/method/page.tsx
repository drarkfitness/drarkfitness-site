import EducationalPage, { educationalMetadata } from '@/components/EducationalPage';

export const revalidate = 3600;
export const generateMetadata = () => educationalMetadata('method');

export default function MethodPage() {
  return <EducationalPage slug="method" relatedKey="method" />;
}
