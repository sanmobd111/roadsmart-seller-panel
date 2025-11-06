import { BasicDashboardHeader } from '../components/dashboard-header';
import { AnalyticsBoardControl } from './components/analytics-board-control';

export default function DashboardAnalyticsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Analytics'} />
      <AnalyticsBoardControl />
    </>
  );
}
