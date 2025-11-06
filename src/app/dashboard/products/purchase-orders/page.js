import { BasicDashboardHeader } from '../../components/dashboard-header';
import { PurchaseOrdersTables } from './components/purchase-orders-tables';

export default function DashboardPurchaseOrdersPage() {
  return (
    <>
      <BasicDashboardHeader title={'Purchase Orders'} />
      <PurchaseOrdersTables />
    </>
  );
}
