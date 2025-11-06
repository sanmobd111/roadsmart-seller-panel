import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { ServicesVariantContent } from './components/services-variant-content';

export default function DashboardProductsServiceVariantPage() {
  return (
    <>
      <BasicDashboardHeader title={'Services'} />
      <ServicesVariantContent />
    </>
  );
}
