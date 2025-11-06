import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { SettingsPaymentMethodAddContent } from './components/add-payment-method-content';

export default function SettingsAddPaymentMethodPage() {
  return (
    <>
      <BasicDashboardHeader title={'Add Payment Method'} backBtn />
      <SettingsPaymentMethodAddContent />
    </>
  );
}
