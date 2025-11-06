import { BasicDashboardHeader } from '../../components/dashboard-header';
import { ReportsTable } from './components/reports-table';

export default function DashboardReportsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Reports'} />
      <ReportsTable />
    </>
  );
}
