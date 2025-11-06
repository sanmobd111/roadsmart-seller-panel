import { BasicDashboardHeader } from '../../components/dashboard-header';
import { CheckoutSettingsContent } from './components/checkout-settings-content';

export default function SettingsCheckoutPage() {
  return (
    <>
      <BasicDashboardHeader title={'Checkout'} />
      <CheckoutSettingsContent />
    </>
  );
}
