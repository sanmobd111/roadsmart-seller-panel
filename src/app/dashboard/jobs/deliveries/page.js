import { BasicDashboardHeader } from '../../components/dashboard-header';
import { DeliveriesTable } from './components/deliveries-table';

export default function DashboardDeliveriesPage() {
  return (
    <>
      <BasicDashboardHeader title={'Deliveries'} />
      <DeliveriesTable />
    </>
  );
}
