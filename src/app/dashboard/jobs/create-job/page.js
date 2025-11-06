import { BasicDashboardHeader } from '../../components/dashboard-header';
import { CreateJobForm } from './components/create-job-form';

export default function DashboardCreateJobsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Create Jobs'} />
      <CreateJobForm />
    </>
  );
}
