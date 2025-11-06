import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { RefundExchangeDetailsContent } from './components/refund-exchange-details-content';

export default function DashboardRefundExchangePage() {
  return (
    <>
      <BasicDashboardHeader title={`Refund and Exchange`} />
      <RefundExchangeDetailsContent />
    </>
  );
}
