import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { SettingsPayoutMethodAddContent } from './components/add-payout-method-content';

export default function SettingsAddPaymentMethodPage() {
  return (
    <>
      <BasicDashboardHeader title={'Add Payout Method'} backBtn />
      <SettingsPayoutMethodAddContent />
    </>
  );
}
