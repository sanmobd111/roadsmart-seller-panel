import { BasicDashboardHeader } from '../components/dashboard-header';
import { JobsContents } from './components/jobs-contents';

export default function DashboardJobsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Jobs'} />
      <JobsContents />
    </>
  );
}
