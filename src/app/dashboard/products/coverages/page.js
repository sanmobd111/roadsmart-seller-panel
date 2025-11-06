import { BasicDashboardHeader } from '../../components/dashboard-header';
import CoveragesTables from './components/coverages-tables';

export default function DashboardCoveragesPage() {
  return (
    <>
      <BasicDashboardHeader title={'Coverages'} />
      <CoveragesTables />
    </>
  );
}
