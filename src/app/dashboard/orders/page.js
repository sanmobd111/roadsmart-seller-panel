import { BasicDashboardHeader } from '../components/dashboard-header';
import { OrdersContents } from './components/orders-contents';

export default function DashboardOrdersPage() {
  return (
    <>
      <BasicDashboardHeader title={'Orders'} />
      <OrdersContents />
    </>
  );
}
