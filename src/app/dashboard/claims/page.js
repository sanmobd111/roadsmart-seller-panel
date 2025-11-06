import { BasicDashboardHeader } from '../components/dashboard-header';
import ClaimsTables from './components/claims-tables';

export default function DashboardClaimsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Claims'} />
      <ClaimsTables />
    </>
  );
}
