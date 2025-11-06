import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { OrderFulFillmentContent } from './components/order-fulfillment-content';

export default function DashboardOrderFulfillmentsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Order'} />
      <OrderFulFillmentContent />
    </>
  );
}
