import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { FulFillOrderContent } from './components/fulfill-order-content';

export default function DashboardFulFillOrderPage() {
  return (
    <>
      <BasicDashboardHeader title={'Order'} />
      <FulFillOrderContent />
    </>
  );
}
