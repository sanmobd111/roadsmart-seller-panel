import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { InsuranceDetailsContent } from './components/insurance-details-content';

export default function DashboardProductsServiceVariantPage() {
  return (
    <>
      <BasicDashboardHeader title={'Insurance'} />
      <InsuranceDetailsContent />
    </>
  );
}
