import { BasicDashboardHeader } from '../../components/dashboard-header';
import { OrderDetailsContent } from './components/order-details-content';

export default function DashboardOrderPage() {
  return (
    <>
      <BasicDashboardHeader title={'Order'} />
      <OrderDetailsContent />
    </>
  );
}
