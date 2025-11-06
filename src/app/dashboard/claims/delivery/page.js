import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { CreateDeliveryForm } from './components/create-delivery-form';

export default function DashboardDeliveriesAddPage() {
  return (
    <>
      <BasicDashboardHeader title={'Add Delivery'} />
      <CreateDeliveryForm />
    </>
  );
}
