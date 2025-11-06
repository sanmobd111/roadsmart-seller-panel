import { BasicDashboardHeader } from '../../components/dashboard-header';
import { InventoryTable } from './components/inventory-tables';

export default function DashboardInventoryPage() {
  return (
    <>
      <BasicDashboardHeader title={'Inventory'} />
      <InventoryTable />
    </>
  );
}
