import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { CreatePurchaseOrdersForm } from './components/create-purchase-order-form';

export default function DashboardCreatePurchaseOrdersPage() {
  return (
    <>
      <BasicDashboardHeader title={'Create Purchase Orders'} />
      <CreatePurchaseOrdersForm />
    </>
  );
}
