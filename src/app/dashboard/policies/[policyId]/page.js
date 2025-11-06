import { BasicDashboardHeader } from '../../components/dashboard-header';
import { PolicyDetailsContent } from './components/policy-details-content';

export default function DashboardPolicyDetailsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Policy'} />
      <PolicyDetailsContent />
    </>
  );
}
