'use client';
import { ActionDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { useParams } from 'next/navigation';
import { transfers } from '../components/transfers-tables';
import { MarkAsPendingDialog } from './components/mark-as-pending-dialog';
import { ReceivedInventoryDialog } from './components/received-inventory-dialog';
import { TransferDetails } from './components/transfer-details';

export default function DashboardTransferDetailsPage() {
  const { transferId } = useParams();
  const transfer = transfers.find((transfer) => transfer.transferId === transferId);
  if (!transfer) {
    return <div>Purchase order not found</div>;
  }
  return (
    <div>
      <ActionDashboardHeader title={transfer.transferId} status={transfer.status}>
        <div className='mr-6 hidden items-center gap-6 lg:flex'>
          {transfer.status === 'Received' || transfer.status === 'Pending' ? (
            <span className='text-paragraph text-sm font-medium'>Edit</span>
          ) : transfer.status !== 'Draft' ? (
            <span className='text-paragraph text-sm font-medium'>Delete</span>
          ) : (
            <span></span>
          )}
          <span className='text-paragraph text-sm font-medium'>Duplicate</span>
          <span className='text-paragraph text-sm font-medium'>More action</span>
          {transfer.status === 'Draft' && <MarkAsPendingDialog />}
          {(transfer.status === 'Ordered' ||
            transfer.status === 'Pending' ||
            transfer.status === 'Received') && <ReceivedInventoryDialog transfer={transfer} />}
        </div>
      </ActionDashboardHeader>
      <TransferDetails transfer={transfer} />
    </div>
  );
}
