import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { AddCoverageForm } from './components/add-coverage-form';

export default function DashboardProductsAddCoveragePage() {
  return (
    <>
      <BasicDashboardHeader title={'Add Coverage'} />
      <AddCoverageForm />
    </>
  );
}
