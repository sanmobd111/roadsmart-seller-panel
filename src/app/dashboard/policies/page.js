import { BasicDashboardHeader } from '../components/dashboard-header';
import PoliciesTables from './components/policies-tables';

export default function DashboardPoliciesPage() {
  return (
    <>
      <BasicDashboardHeader title={'Policies'} />
      <PoliciesTables />
    </>
  );
}
