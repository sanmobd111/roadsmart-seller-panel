import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { OrderEditForm } from './components/order-edit-form';

export default function DashboardOrderEditPage({ params }) {
  const { orderId } = params;

  return (
    <>
      <BasicDashboardHeader title={`Edit Order #${orderId}`} />
      <OrderEditForm orderId={orderId} />
    </>
  );
}
