import { BasicDashboardHeader } from '../../components/dashboard-header';
import { JobDetailsContents } from './components/job-details-contents';

export default function DashboardJobDetailsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Jobs Details'} />
      <JobDetailsContents />
    </>
  );
}
