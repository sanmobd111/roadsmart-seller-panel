import { BasicDashboardHeader } from '../components/dashboard-header';
import { RequestsContents } from './components/requests-contents';

export default function DashboardRequestPage() {
  return (
    <>
      <BasicDashboardHeader title={'Requests'} />
      <RequestsContents />
    </>
  );
}
