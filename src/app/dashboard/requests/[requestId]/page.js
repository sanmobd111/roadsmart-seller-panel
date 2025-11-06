import { BasicDashboardHeader } from '../../components/dashboard-header';
import { RequestDetailsContent } from './components/request-details-content';

export default function DashboardRequestDetailsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Request'} />
      <RequestDetailsContent />
    </>
  );
}
