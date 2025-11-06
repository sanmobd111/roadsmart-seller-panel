import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { ComplianceDetailsContent } from './components/compliance-details-content';

export default function DashboardProductsServiceVariantPage() {
  return (
    <>
      <BasicDashboardHeader title={'Compliance'} />
      <ComplianceDetailsContent />
    </>
  );
}
