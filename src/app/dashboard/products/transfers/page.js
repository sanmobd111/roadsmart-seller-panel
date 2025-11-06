import { BasicDashboardHeader } from '../../components/dashboard-header';
import { TransfersTables } from './components/transfers-tables';

export default function DashboardPurchaseOrdersPage() {
  return (
    <>
      <BasicDashboardHeader title={'Transfers'} />
      <TransfersTables />
    </>
  );
}
