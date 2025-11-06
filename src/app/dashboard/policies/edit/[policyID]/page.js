import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { UpdatePolicyContent } from './components/update-policy-content';

export default function DashboardPoliciesEditPage() {
  return (
    <>
      <BasicDashboardHeader title={'Update Policy'} />
      <UpdatePolicyContent />
    </>
  );
}
