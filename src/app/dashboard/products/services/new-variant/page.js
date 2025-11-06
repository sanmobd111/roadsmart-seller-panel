import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { ServiceNewVariantContent } from './components/service-new-variant-content';

export default function DashboardProductServiceNewVariantPage() {
  return (
    <>
      <BasicDashboardHeader title={`New Variant`} />
      <ServiceNewVariantContent />
    </>
  );
}
