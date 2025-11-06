import { BasicDashboardHeader } from '../../components/dashboard-header';
import { ClaimsDetailsContent } from './components/claims-details-content';

export default function DashboardClaimsDetailsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Claim Details'} />
      <ClaimsDetailsContent />
    </>
  );
}
