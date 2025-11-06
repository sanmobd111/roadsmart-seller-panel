import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { DetailsCoverageForm } from './components/details-coverage-form';

export default function DashboardProductsAddCoveragePage() {
  return (
    <>
      <BasicDashboardHeader title={'Coverage Details'} />
      <DetailsCoverageForm />
    </>
  );
}
