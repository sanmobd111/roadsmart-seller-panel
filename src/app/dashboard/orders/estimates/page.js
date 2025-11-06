import { BasicDashboardHeader } from '../../components/dashboard-header';
import EstimatesTables from './components/estimates-tables';

export default function DashboardEstimatesPage() {
  return (
    <>
      <BasicDashboardHeader title={'Estimates'} />
      <EstimatesTables />
    </>
  );
}
