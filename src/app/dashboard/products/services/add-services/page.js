import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { AddServicesForm } from './components/add-services-form';

export default function DashboardProductsAddServicesPage() {
  return (
    <>
      <BasicDashboardHeader title={'Add Services'} />
      <AddServicesForm />
    </>
  );
}
