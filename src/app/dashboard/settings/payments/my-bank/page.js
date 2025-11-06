import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { SettingsMyBankInfoContent } from './components/my-bank-info-content';

export default function SettingsPaymentsMyBankPage() {
  return (
    <>
      <BasicDashboardHeader title={'My Bank Info'} backBtn />
      <SettingsMyBankInfoContent />
    </>
  );
}
