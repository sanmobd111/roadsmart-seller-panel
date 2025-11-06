import { BasicDashboardHeader } from '../../components/dashboard-header';
import { PaymentsContent } from './components/payment-content';

export default function SettingPaymentsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Payments'} />
      <PaymentsContent />
    </>
  );
}
