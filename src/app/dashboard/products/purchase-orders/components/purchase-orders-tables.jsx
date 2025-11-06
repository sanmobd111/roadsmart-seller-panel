'use client';

import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp, Search } from 'lucide-react';
import * as React from 'react';

import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import Link from 'next/link';

const sortOptions = [
  { id: 'title', label: 'title' },
  { id: 'created', label: 'Created' },
  { id: 'updated', label: 'Updated' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'type', label: 'type' },
  { id: 'publishing-error', label: 'Publishing error' },
  { id: 'vendor', label: 'Vendor' },
];

export function PurchaseOrdersTables() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedPurchaseOrders, setSelectedPurchaseOrders] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSortMenu, setShowSortMenu] = React.useState(false);
  const [addNewViewModalOpen, setAddNewViewModalOpen] = React.useState(false);
  const [viewName, setViewName] = React.useState('');

  // Filter purchaseOrders based on active tab
  const filteredPurchaseOrders = React.useMemo(() => {
    if (activeTab === 'All') return purchaseOrders;
    return purchaseOrders.filter((product) =>
      activeTab === 'Draft'
        ? product.status === 'Draft'
        : activeTab === 'Ordered'
          ? product.status === 'Ordered'
          : activeTab === 'Partial'
            ? product.status === 'Partial'
            : activeTab === 'Received'
              ? product.status === 'Received'
              : activeTab === 'Closed'
                ? product.status === 'Closed'
                : true,
    );
  }, [activeTab, purchaseOrders]);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedPurchaseOrders(filteredPurchaseOrders.map((p) => p.id));
    } else {
      setSelectedPurchaseOrders([]);
    }
  };

  // Handle individual product selection
  const handleSelectProduct = (id, checked) => {
    if (checked) {
      setSelectedPurchaseOrders((prev) => [...prev, id]);
    } else {
      setSelectedPurchaseOrders((prev) => prev.filter((productId) => productId !== id));
    }
  };

  return (
    <div className='w-full'>
      <div className='flex flex-col justify-start gap-4 px-4 py-2 2xl:flex-row 2xl:items-center'>
        <div className='flex flex-wrap items-center space-x-1 gap-y-2'>
          <Button
            variant={activeTab === 'All' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'All' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('All')}
          >
            All
          </Button>
          <Button
            variant={activeTab === 'Draft' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Draft' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Draft')}
          >
            Draft
          </Button>
          <Button
            variant={activeTab === 'Ordered' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Ordered' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Ordered')}
          >
            Ordered
          </Button>
          <Button
            variant={activeTab === 'Partial' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Partial' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Partial')}
          >
            Partial
          </Button>
          <Button
            variant={activeTab === 'Received' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Received' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Received')}
          >
            Received
          </Button>
          <Button
            variant={activeTab === 'Closed' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Closed' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Closed')}
          >
            Closed
          </Button>
        </div>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center 2xl:ml-auto'>
          <Link href='/dashboard/products/purchase-orders/create-purchase-order'>
            <Button
              size='sm'
              variant={'ghost'}
              className='text-primary hover:text-primary !h-9 px-2'
            >
              Create Purchase Order
            </Button>
          </Link>
          <div className='flex items-center gap-2'>
            <div className='relative flex-1'>
              <Search className='absolute top-3 left-4 h-4 w-4 text-gray-500' />
              <Input
                type='text'
                placeholder='Search'
                className='w-full rounded-xl py-4.5 pr-9 pl-10 sm:w-[290px]'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className='absolute top-px right-3.5 h-6 w-6 rounded-md p-1 dark:brightness-80'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='28'
                  height='28'
                  viewBox='0 0 28 28'
                  fill='none'
                >
                  <rect width='28' height='28' rx='7.33' fill='#FCF2F2' />
                  <path
                    d='M19.1656 11.5434H16.0656C15.849 11.5434 15.6768 11.3712 15.6768 11.1545C15.6768 10.9378 15.849 10.7656 16.0656 10.7656H19.1656C19.3823 10.7656 19.5545 10.9378 19.5545 11.1545C19.5545 11.3712 19.3823 11.5434 19.1656 11.5434Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M10.8979 11.5434H8.83127C8.61461 11.5434 8.44238 11.3712 8.44238 11.1545C8.44238 10.9378 8.61461 10.7656 8.83127 10.7656H10.8979C11.1146 10.7656 11.2868 10.9378 11.2868 11.1545C11.2868 11.3712 11.109 11.5434 10.8979 11.5434Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M12.965 13.3498C14.1769 13.3498 15.1594 12.3673 15.1594 11.1554C15.1594 9.94342 14.1769 8.96094 12.965 8.96094C11.753 8.96094 10.7705 9.94342 10.7705 11.1554C10.7705 12.3673 11.753 13.3498 12.965 13.3498Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M19.1684 17.2309H17.1018C16.8851 17.2309 16.7129 17.0587 16.7129 16.842C16.7129 16.6253 16.8851 16.4531 17.1018 16.4531H19.1684C19.3851 16.4531 19.5573 16.6253 19.5573 16.842C19.5573 17.0587 19.3851 17.2309 19.1684 17.2309Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M11.9313 17.2309H8.83127C8.61461 17.2309 8.44238 17.0587 8.44238 16.842C8.44238 16.6253 8.61461 16.4531 8.83127 16.4531H11.9313C12.1479 16.4531 12.3202 16.6253 12.3202 16.842C12.3202 17.0587 12.1424 17.2309 11.9313 17.2309Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M15.0323 19.0373C16.2443 19.0373 17.2268 18.0548 17.2268 16.8429C17.2268 15.6309 16.2443 14.6484 15.0323 14.6484C13.8204 14.6484 12.8379 15.6309 12.8379 16.8429C12.8379 18.0548 13.8204 19.0373 15.0323 19.0373Z'
                    fill='#CA2026'
                  />
                </svg>
              </span>
            </div>
            <div className='relative'>
              <Popover>
                <PopoverTrigger>
                  <span
                    className='mt-1.5 inline-block cursor-pointer'
                    onClick={() => setShowSortMenu(!showSortMenu)}
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='42'
                      height='42'
                      viewBox='0 0 50 42'
                      fill='none'
                    >
                      <rect x='0.5' y='0.5' width='49' height='41' rx='11.5' stroke='#BEBEBE' />
                      <path
                        d='M23.44 15.72L19.72 12L16 15.72'
                        stroke='#707070'
                        strokeWidth='1.5'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M19.7188 30V12'
                        stroke='#707070'
                        strokeWidth='1.5'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M26.5391 26.2812L30.2591 30.0012L33.9791 26.2812'
                        stroke='#707070'
                        strokeWidth='1.5'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M30.2578 12V30'
                        stroke='#707070'
                        strokeWidth='1.5'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                  </span>
                </PopoverTrigger>
                <PopoverContent className={'absolute top-2 -right-4 w-[200px]'}>
                  <div className='mb-3 text-sm font-medium'>Sort by</div>
                  <RadioGroup value={sortBy} onValueChange={setSortBy} className='space-y-2'>
                    {sortOptions.map((option) => (
                      <div key={option.id} className='flex items-center space-x-2'>
                        <RadioGroupItem value={option.id} id={option.id} />
                        <Label htmlFor={option.id} className='text-heading'>
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                  <div className='border-border/30 mt-3 space-y-1 border-t pt-3'>
                    <div
                      onClick={() => setSortDirection('oldest-first')}
                      key={'oldest-first'}
                      className={cn(
                        'flex cursor-pointer items-center gap-1 rounded-md p-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-900',
                        { 'bg-gray-100 dark:bg-gray-900': sortDirection === 'oldest-first' },
                      )}
                    >
                      <ArrowUp size='15' className='text-paragraph' /> Oldest first
                    </div>
                    <div
                      onClick={() => setSortDirection('newest-first')}
                      key={'newest-first'}
                      className={cn(
                        'flex cursor-pointer items-center gap-1 rounded-md p-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-900',
                        { 'bg-gray-100 dark:bg-gray-900': sortDirection === 'newest-first' },
                      )}
                    >
                      <ArrowDown size='15' className='text-paragraph' /> Newest first
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>
      <DataTable className='overflow-hidden rounded-xl md:rounded-[24px]'>
        <DataTableContent>
          <DataTableHeader>
            <DataTableRow isHeader>
              <DataTableHead className='w-[40px] pl-5 sm:pl-10'>
                <Checkbox
                  checked={
                    selectedPurchaseOrders.length === filteredPurchaseOrders.length &&
                    filteredPurchaseOrders.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </DataTableHead>
              <DataTableHead className='whitespace-nowrap'>Purchase Order</DataTableHead>
              <DataTableHead>Supplier</DataTableHead>
              <DataTableHead>Destination</DataTableHead>
              <DataTableHead>Status</DataTableHead>
              <DataTableHead>Received</DataTableHead>
              <DataTableHead>Total</DataTableHead>
              <DataTableHead className='whitespace-nowrap'>Expected arrival</DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filteredPurchaseOrders.map((purchaseOrder, index) => (
              <DataTableRow
                key={purchaseOrder.id}
                className={filteredPurchaseOrders?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='w-[40px] pl-5 sm:pl-10'>
                  <Checkbox
                    checked={selectedPurchaseOrders.includes(purchaseOrder.id)}
                    onCheckedChange={(checked) => handleSelectProduct(purchaseOrder.id, !!checked)}
                  />
                </DataTableCell>
                <DataTableCell className='max-w-96 truncate'>
                  <Link
                    href={`/dashboard/products/purchase-orders/${purchaseOrder.purchaseOrder}`}
                    className='underline-offset-2 hover:underline'
                  >
                    {purchaseOrder.purchaseOrder}
                  </Link>
                </DataTableCell>
                <DataTableCell className='max-w-96 truncate'>
                  {purchaseOrder.supplier}
                </DataTableCell>
                <DataTableCell className='max-w-96 truncate'>
                  {purchaseOrder.destination}
                </DataTableCell>
                <DataTableCell>
                  <Badge
                    variant='outline'
                    className={cn(
                      'rounded-xl border-none px-6 py-3',
                      purchaseOrder.status === 'Draft'
                        ? 'bg-gray-100 text-gray-600 dark:bg-gray-500/10 dark:text-gray-400'
                        : purchaseOrder.status === 'Ordered'
                          ? 'bg-[#FFF4E5] text-[#F59E0B] dark:bg-[#F59E0B]/10'
                          : purchaseOrder.status === 'Partial'
                            ? 'bg-[#E8F5FF] text-[#0EA5E9] dark:bg-[#0EA5E9]/10'
                            : purchaseOrder.status === 'Received'
                              ? 'bg-[#EAF8E2] text-[#56BD18] dark:bg-[#56BD18]/10'
                              : purchaseOrder.status === 'Closed'
                                ? 'bg-[#FCE8E6] text-[#CA2026] dark:bg-[#CA2026]/10'
                                : 'bg-gray-100 text-gray-500 dark:bg-gray-500/20 dark:text-gray-400',
                    )}
                  >
                    {purchaseOrder.status}
                  </Badge>
                </DataTableCell>
                <DataTableCell className='max-w-96 truncate'>
                  {purchaseOrder.received}
                </DataTableCell>
                <DataTableCell className='max-w-96 truncate'>{purchaseOrder.total}</DataTableCell>
                <DataTableCell className='max-w-96 truncate'>
                  {purchaseOrder.expectedArrival}
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTableContent>
      </DataTable>

      <Modal isOpen={addNewViewModalOpen} onClose={() => setAddNewViewModalOpen(false)}>
        <ModalHeader
          title='Create new view'
          className='border-border/50 border-b bg-gray-100 text-base font-semibold dark:bg-gray-900'
        />

        <ModalBody className=''>
          <Label htmlFor='name'>Name</Label>
          <Input
            id='name'
            placeholder='Name your view'
            className='mt-1.5 w-full rounded-lg py-1 shadow-none'
            onChange={(e) => setViewName(e.target.value)}
          />
        </ModalBody>

        <ModalFooter className='border-border/15 border-t p-4'>
          <Button
            variant='outline'
            className='px-3'
            size='sm'
            onClick={() => setAddNewViewModalOpen(false)}
          >
            Cancel
          </Button>
          <Button size='sm' className='px-3' disabled={!viewName}>
            Save
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

export const purchaseOrders = [
  {
    id: 1,
    purchaseOrder: 'PO-123456',
    supplier: 'Supplier A',
    destination: 'Location A',
    status: 'Received',
    received: '1 of 1',
    total: 'ZK 567.00',
    expectedArrival: 'Oct 10, 2024',
  },
  {
    id: 2,
    purchaseOrder: 'PO-123457',
    supplier: 'Supplier B',
    destination: 'Location B',
    status: 'Ordered',
    received: '0 of 1',
    total: 'ZK 123.00',
    expectedArrival: 'Oct 15, 2024',
  },
  {
    id: 3,
    purchaseOrder: 'PO-123458',
    supplier: 'Supplier C',
    destination: 'Location C',
    status: 'Partial',
    received: '1 of 2',
    total: 'ZK 789.00',
    expectedArrival: 'Oct 20, 2024',
  },
  {
    id: 4,
    purchaseOrder: 'PO-123459',
    supplier: 'Supplier D',
    destination: 'Location D',
    status: 'Draft',
    received: '0 of 1',
    total: 'ZK 456.00',
    expectedArrival: 'Oct 25, 2024',
  },

  {
    id: 5,
    purchaseOrder: 'PO-123460',
    supplier: 'Supplier E',
    destination: 'Location E',
    status: 'Closed',
    received: '1 of 1',
    total: 'ZK 234.00',
    expectedArrival: 'Oct 30, 2024',
  },
];
