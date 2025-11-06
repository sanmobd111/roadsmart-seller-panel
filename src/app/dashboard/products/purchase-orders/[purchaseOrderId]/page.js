'use client';
import { ActionDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { useParams } from 'next/navigation';
import { purchaseOrders } from '../components/purchase-orders-tables';
import { MarkAsOrderedDialog } from './components/mark-as-ordered-dialog';
import { PurchaseOrderDetails } from './components/purchase-order-details';
import { ReceivedInventoryDialog } from './components/received-inventory-dialog';

export default function DashboardPurchaseOrderDetailsPage() {
  const { purchaseOrderId } = useParams();
  const purchaseOrder = purchaseOrders.find(
    (purchaseOrder) => purchaseOrder.purchaseOrder === purchaseOrderId,
  );
  if (!purchaseOrder) {
    return <div>Purchase order not found</div>;
  }
  return (
    <div>
      <ActionDashboardHeader title={purchaseOrder.purchaseOrder} status={purchaseOrder.status}>
        <div className='mr-6 hidden items-center gap-6 lg:flex'>
          {purchaseOrder.status === 'Received' ? (
            <span className='paragraph text-sm font-medium'>Edit</span>
          ) : (
            <span className='paragraph text-sm font-medium'>Delete</span>
          )}
          <span className='paragraph text-sm font-medium'>Duplicate</span>
          <span className='paragraph text-sm font-medium'>More action</span>
          {purchaseOrder.status === 'Draft' && <MarkAsOrderedDialog />}
          {purchaseOrder.status === 'Ordered' ||
            (purchaseOrder.status === 'Received' && (
              <ReceivedInventoryDialog purchaseOrder={purchaseOrder} />
            ))}
        </div>
      </ActionDashboardHeader>
      <PurchaseOrderDetails purchaseOrder={purchaseOrder} />
    </div>
  );
}
