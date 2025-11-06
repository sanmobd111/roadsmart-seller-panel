import { BasicDashboardHeader } from '../../components/dashboard-header';
import { UsersTableContent } from './components/user-table';

export default function SettingUsersPage() {
  return (
    <>
      <BasicDashboardHeader title={'Users'} />
      <UsersTableContent />
    </>
  );
}
