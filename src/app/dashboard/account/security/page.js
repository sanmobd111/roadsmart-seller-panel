import { BasicDashboardHeader } from '../../components/dashboard-header';
import { SecurityContent } from './components/security-content';

export default function DashboardAccountSecurityPage() {
  return (
    <>
      <BasicDashboardHeader title={'Security'} />
      <SecurityContent />
    </>
  );
}
