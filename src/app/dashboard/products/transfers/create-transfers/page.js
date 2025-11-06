import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { CreateTransferForm } from './components/create-transfers-form';

export default function DashboardCreateTransfersPage() {
  return (
    <>
      <BasicDashboardHeader title={'Create Transfers'} />
      <CreateTransferForm />
    </>
  );
}
