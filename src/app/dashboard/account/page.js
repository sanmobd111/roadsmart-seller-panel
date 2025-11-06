import { BasicDashboardHeader } from '../components/dashboard-header';
import { AccountContent } from './components/account-content';

export default function DashboardAccountPage() {
  return (
    <>
      <BasicDashboardHeader title={'General'} />
      <AccountContent />
    </>
  );
}
