import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { RefundOrderDetailsContent } from './components/refund-order-details-content';

export default function DashboardRefundPage({ params }) {
  return (
    <>
      <BasicDashboardHeader title={`Refund #${params.orderId}`} />
      <RefundOrderDetailsContent orderId={params.orderId} />
    </>
  );
}
