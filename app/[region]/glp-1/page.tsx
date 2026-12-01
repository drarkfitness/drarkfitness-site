import EducationalPage, { educationalMetadata } from '@/components/EducationalPage';

export const revalidate = 3600;
export const generateMetadata = () => educationalMetadata('glp-1');

export default function Glp1Page() {
  return <EducationalPage slug="glp-1" relatedKey="glp-1" />;
}
