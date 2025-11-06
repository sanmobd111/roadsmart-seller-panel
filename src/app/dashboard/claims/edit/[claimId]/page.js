import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { ClaimEditPage } from './components/claim-edit';

export default function DashboardClaimEditPage() {
  return (
    <>
      <BasicDashboardHeader title={'Edit Claim #1004'} />
      <ClaimEditPage />
    </>
  );
}
