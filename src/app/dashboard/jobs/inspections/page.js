import { BasicDashboardHeader } from '../../components/dashboard-header';
import { InspectionsTable } from './components/inspections-table';

export default function DashboardInspectionsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Inspections'} />
      <InspectionsTable />
    </>
  );
}
