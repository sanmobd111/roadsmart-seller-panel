import { BasicDashboardHeader } from '../../components/dashboard-header';
import { SchedulesContent } from './components/schedules-content';

export default function DashboardSchedulesPage() {
  return (
    <>
      <BasicDashboardHeader title={'Schedules'} />
      <SchedulesContent />
    </>
  );
}
