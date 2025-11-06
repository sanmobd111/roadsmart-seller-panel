import { BasicDashboardHeader } from '../../../components/dashboard-header';
import { RequestEditForm } from './components/request-edit-form';

export default function DashboardRequestEditPage() {
  return (
    <>
      <BasicDashboardHeader title={'Edit Item'} />
      <RequestEditForm />
    </>
  );
}
