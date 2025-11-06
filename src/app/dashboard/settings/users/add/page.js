import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { AddUserContent } from './components/add-user';

export default function SettingsAddUserPage() {
  return (
    <>
      <BasicDashboardHeader title={'Add User'} backBtn />
      <AddUserContent />
    </>
  );
}
