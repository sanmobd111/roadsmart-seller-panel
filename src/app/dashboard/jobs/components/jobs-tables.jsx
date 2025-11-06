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
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';
import * as React from 'react';

import { Badge } from '@/components/ui/badge';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import Link from 'next/link';

const sortOptions = [
  { id: 'Request fulfillment', label: 'Request fulfillment' },
  { id: 'Cancel fulfillment requests', label: 'Cancel fulfillment requests' },
  { id: 'Mark as unfulfilled', label: 'Mark as unfulfilled' },
  { id: 'Change fulfillment location', label: 'Change fulfillment location' },
  { border: 1 },
  { id: 'Print packing slips', label: 'Print packing slips' },
  { id: 'Archive orders', label: 'Archive orders' },
  { id: 'Unarchive orders', label: 'Unarchive orders' },
  { id: 'Cancel orders', label: 'Cancel orders' },
  { border: 1 },
  { id: 'Add tags', label: 'Add tags' },
  { id: 'Remove tags', label: 'Remove tags' },
];

export default function JobsTables() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedOrders, setSelectedOrders] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('orders-title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSortMenu, setShowSortMenu] = React.useState(false);
  const [addNewViewModalOpen, setAddNewViewModalOpen] = React.useState(false);
  const [viewName, setViewName] = React.useState('');

  // Filter orders based on active tab
  const filteredOrders = React.useMemo(() => {
    if (activeTab === 'All') return orders;
    return orders.filter((product) =>
      activeTab === 'Unfulfilled'
        ? product.status === 'Unfulfilled'
        : activeTab === 'Unpaid'
          ? product.status === 'Unpaid'
          : activeTab === 'Open'
            ? product.status === 'Open'
            : activeTab === 'Archived'
              ? product.status === 'Archived'
              : activeTab === 'Fullfilled'
                ? product.status === 'Fullfilled'
                : true,
    );
  }, [activeTab, orders]);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedOrders(filteredOrders.map((p) => p.jobId));
    } else {
      setSelectedOrders([]);
    }
  };

  // Handle individual product selection
  const handleSelectProduct = (id, checked) => {
    if (checked) {
      setSelectedOrders((prev) => [...prev, id]);
    } else {
      setSelectedOrders((prev) => prev.filter((productId) => productId !== id));
    }
  };

  return (
    <div className='w-full'>
      <div className='flex flex-col justify-start gap-4 px-4 py-2 lg:flex-row lg:items-center'>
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
            variant={activeTab === 'Unfulfilled' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Unfulfilled' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Unfulfilled')}
          >
            Unfulfilled
          </Button>
          <Button
            variant={activeTab === 'Unpaid' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Unpaid' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Unpaid')}
          >
            Unpaid
          </Button>
          <Button
            variant={activeTab === 'Open' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Open' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Open')}
          >
            Open
          </Button>
          <Button
            variant={activeTab === 'Archived' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Archived' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Archived')}
          >
            Archived
          </Button>
          <Button
            variant={activeTab === 'Fullfilled' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Fullfilled' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Fullfilled')}
          >
            Fullfilled
          </Button>
        </div>
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center lg:ml-auto'>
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
                <PopoverContent align='end'>
                  {/* <div className='mb-3 text-sm font-medium'>Sort by</div> */}
                  {sortOptions.map((option) => (
                    <React.Fragment key={option.id}>
                      {option.border !== 1 ? (
                        <ul className='flex items-center'>
                          <li className='text-heading cursor-pointer py-1.5'>{option.label}</li>
                        </ul>
                      ) : (
                        <span className='my-2 block border-b'></span>
                      )}
                    </React.Fragment>
                  ))}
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
              <DataTableHead className='w-[40px] pl-5'>
                <Checkbox
                  checked={
                    selectedOrders.length === filteredOrders.length && filteredOrders.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </DataTableHead>
              <DataTableHead>Order</DataTableHead>
              <DataTableHead>Date</DataTableHead>
              <DataTableHead>Customer</DataTableHead>
              <DataTableHead>Category</DataTableHead>
              <DataTableHead>Channel</DataTableHead>
              <DataTableHead>Total</DataTableHead>
              <DataTableHead className='text-sm whitespace-nowrap'>Payment Status</DataTableHead>
              <DataTableHead>Status</DataTableHead>
              <DataTableHead className='text-sm whitespace-nowrap'>Items Delivery</DataTableHead>
              <DataTableHead className='text-sm whitespace-nowrap'>Delivery Method</DataTableHead>
              <DataTableHead>Tags</DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filteredOrders.map((job, index) => (
              <DataTableRow
                key={job.id}
                className={filteredOrders?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='h-14 w-[40px] pl-5'>
                  <Checkbox
                    checked={selectedOrders.includes(job.jobId)}
                    onCheckedChange={(checked) => handleSelectProduct(job.jobId, !!checked)}
                  />
                </DataTableCell>

                <DataTableCell className='text-paragraph h-full max-w-96 truncate text-sm font-semibold'>
                  <Link
                    href={`/dashboard/jobs/${job.jobId}`}
                    className='underline-offset-2 hover:underline'
                  >
                    #{job.jobId}
                  </Link>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{job.date}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{job.customer}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{job.category}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{job.channel}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{job.total}</DataTableCell>
                <DataTableCell>
                  <Badge
                    className={cn(
                      'inline-block rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap',
                      job.paymentStatus === 'Paid'
                        ? 'bg-green-600/5 text-green-600 dark:bg-green-400/10 dark:text-green-400'
                        : job.paymentStatus === 'Pending'
                          ? 'bg-yellow-400/5 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400'
                          : job.paymentStatus === 'Due'
                            ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                            : 'bg-gray-500/5 text-gray-600 dark:bg-gray-400/10 dark:text-gray-400',
                    )}
                  >
                    {job.paymentStatus}
                  </Badge>
                </DataTableCell>
                <DataTableCell>
                  <Badge
                    className={cn(
                      'w-fit rounded-lg px-2 py-1 text-sm font-medium whitespace-nowrap',
                      job.status?.toLowerCase() === 'confirmed'
                        ? 'bg-blue-600/5 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400'
                        : job.status?.toLowerCase() === 'processing'
                          ? 'bg-yellow-400/5 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400'
                          : job.status?.toLowerCase() === 'completed'
                            ? 'bg-green-600/5 text-green-700 dark:bg-green-400/10 dark:text-green-400'
                            : job.status?.toLowerCase() === 'pending'
                              ? 'bg-orange-500/5 text-orange-700 dark:bg-orange-400/10 dark:text-orange-400'
                              : job.status?.toLowerCase() === 'archived'
                                ? 'bg-gray-500/5 text-gray-600 dark:bg-gray-400/10 dark:text-gray-400'
                                : job.status?.toLowerCase() === 'unfulfilled'
                                  ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                                  : job.status?.toLowerCase() === 'unpaid'
                                    ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                                    : job.status?.toLowerCase() === 'open'
                                      ? 'bg-blue-600/5 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400'
                                      : job.status?.toLowerCase() === 'fullfilled'
                                        ? 'bg-green-600/5 text-green-700 dark:bg-green-400/10 dark:text-green-400'
                                        : '',
                    )}
                  >
                    {job.status}
                  </Badge>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{job.items}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>
                  {job.deliveryMethod}
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{job.tags}</DataTableCell>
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

const orders = [
  {
    jobId: '1004',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    channel: 'Open Request',
    total: 'ZK 0',
    paymentStatus: 'Pending',
    status: 'Confirmed',
    items: '2 items',
    delivery: null,
    deliveryMethod: 'Shipping no required',
    tags: null,
  },
  {
    jobId: '1005',
    date: 'Yesterday | 10:20 Am',
    customer: 'Jane Doe',
    category: 'Purchase',
    channel: 'Website',
    total: 'ZK 150',
    paymentStatus: 'Paid',
    status: 'Processing',
    items: '1 item',
    delivery: 'Tomorrow',
    deliveryMethod: 'Standard Shipping',
    tags: ['urgent'],
  },
  {
    jobId: '1006',
    date: 'May 14 | 03:30 Pm',
    customer: 'Peter Jones',
    category: 'Service',
    channel: 'Phone Call',
    total: 'ZK 50',
    paymentStatus: 'Due',
    status: 'Pending',
    items: '3 items',
    delivery: null,
    deliveryMethod: 'Email',
    tags: null,
  },
  {
    jobId: '1007',
    date: 'May 13 | 11:00 Am',
    customer: 'Alice Brown',
    category: 'Subscription',
    channel: 'Email',
    total: 'ZK 20',
    paymentStatus: 'Paid',
    status: 'Completed',
    items: '1 item',
    delivery: null,
    deliveryMethod: 'N/A',
    tags: ['renewal'],
  },
  {
    jobId: '1008',
    date: 'Today | 05:00 Pm',
    customer: 'John Miller',
    category: 'Repairs',
    channel: 'In-Store',
    total: 'ZK 75',
    paymentStatus: 'Pending',
    status: 'Confirmed',
    items: '4 items',
    delivery: null,
    deliveryMethod: 'Customer Pickup',
    tags: null,
  },
];
