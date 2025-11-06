'use client';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { useParams } from 'next/navigation';
import { transfers } from '../../components/transfers-tables';
import { EditTransferForm } from './components/edit-transfers-form';

export default function DashboardCreateTransfersPage() {
  const { transferId } = useParams();
  const transfer = transfers.find((transfer) => transfer.transferId === transferId);
  if (!transfer) {
    return <div>Purchase order not found</div>;
  }
  return (
    <>
      <BasicDashboardHeader title={'Edit Transfers'} />
      <EditTransferForm transfer={transfer} />
    </>
  );
}
