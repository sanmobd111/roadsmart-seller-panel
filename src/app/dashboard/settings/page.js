import { BasicDashboardHeader } from '../components/dashboard-header';
import { SettingsContents } from './components/settings-contents';

export default function DashboardSettingsPage() {
  return (
    <>
      <BasicDashboardHeader title={'General'} />
      <SettingsContents />
    </>
  );
}
