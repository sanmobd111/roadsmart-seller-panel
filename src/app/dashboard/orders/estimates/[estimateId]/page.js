import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { EstimatesDetailsContent } from './components/estimates-details-content';

export default function DashboardEstimatePage() {
  return (
    <>
      <BasicDashboardHeader title={'Estimate'} />
      <EstimatesDetailsContent />
    </>
  );
}
