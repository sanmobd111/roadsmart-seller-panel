import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { CreateEstimate } from './components/create-estimate';

export default function CreateEstimatePage() {
  return (
    <>
      <BasicDashboardHeader title={'Estimates'} />
      <CreateEstimate />
    </>
  );
}
