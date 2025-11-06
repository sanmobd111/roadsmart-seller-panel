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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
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

export default function OrdersTables() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedOrders, setSelectedOrders] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('orders-title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSortMenu, setShowSortMenu] = React.useState(false);
  const [addNewViewModalOpen, setAddNewViewModalOpen] = React.useState(false);
  const [viewName, setViewName] = React.useState('');
  const [isSelectAll, setIsSelectAll] = React.useState(false);
  const [exportRequestModal, setExportRequestModal] = React.useState(false);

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
      setSelectedOrders(filteredOrders.map((p) => p.orderId));
      setIsSelectAll(true);
    } else {
      setSelectedOrders([]);
      setIsSelectAll(false);
    }
  };

  // Handle individual product selection
  const handleSelectProduct = (id, checked) => {
    if (!isSelectAll) setIsSelectAll(true);
    if (checked) {
      setSelectedOrders((prev) => [...prev, id]);
    } else {
      setSelectedOrders((prev) => prev.filter((productId) => productId !== id));
    }
  };

  return (
    <div className='w-full'>
      <div className='flex justify-end'>
        <Button onClick={() => setExportRequestModal(true)} className={'sm:w-40'}>
          Export
        </Button>
      </div>
      <div className='flex flex-col justify-start gap-4 px-4 py-2 lg:flex-row lg:items-center'>
        {isSelectAll ? (
          <div className='flex items-center gap-2'>
            <Checkbox
              id='selectall'
              checked={selectedOrders.length === filteredOrders.length && filteredOrders.length > 0}
              onCheckedChange={handleSelectAll}
            />
            <Label htmlFor='selectall' className='text-paragraph !text-sm'>
              Select All
            </Label>
          </div>
        ) : (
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
        )}
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center lg:ml-auto'>
          <div className='flex items-center gap-5'>
            {isSelectAll ? (
              <div className='flex flex-wrap items-center gap-5'>
                <p className='text-paragraph text-sm'>Mark As Fulfilled </p>
                <p className='text-paragraph text-sm'>Capture Payments</p>
              </div>
            ) : (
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
            )}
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
            {filteredOrders.map((order, index) => (
              <DataTableRow
                key={order.orderId}
                className={filteredOrders?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='h-14 w-[40px] pl-5'>
                  <Checkbox
                    checked={selectedOrders.includes(order.orderId)}
                    onCheckedChange={(checked) => handleSelectProduct(order.orderId, !!checked)}
                  />
                </DataTableCell>

                <DataTableCell>
                  <Link
                    href={`/dashboard/orders/${order.orderId}`}
                    className='text-paragraph block max-w-96 truncate text-sm font-semibold underline underline-offset-2'
                  >
                    #{order.orderId}
                  </Link>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{order.date}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>
                  {order.customer}
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>
                  {order.category}
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{order.channel}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{order.total}</DataTableCell>
                <DataTableCell>
                  <Badge
                    className={cn(
                      'inline-block rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap',
                      order.paymentStatus === 'Paid'
                        ? 'bg-green-600/5 text-green-600 dark:bg-green-400/10 dark:text-green-400'
                        : order.paymentStatus === 'Pending'
                          ? 'bg-yellow-400/5 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400'
                          : order.paymentStatus === 'Due'
                            ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                            : 'bg-gray-500/5 text-gray-600 dark:bg-gray-400/10 dark:text-gray-400',
                    )}
                  >
                    {order.paymentStatus}
                  </Badge>
                </DataTableCell>
                <DataTableCell>
                  <Badge
                    className={cn(
                      'w-fit rounded-lg px-2 py-1 text-sm font-medium whitespace-nowrap',
                      order.status?.toLowerCase() === 'confirmed'
                        ? 'bg-blue-600/5 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400'
                        : order.status?.toLowerCase() === 'processing'
                          ? 'bg-yellow-400/5 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400'
                          : order.status?.toLowerCase() === 'completed'
                            ? 'bg-green-600/5 text-green-700 dark:bg-green-400/10 dark:text-green-400'
                            : order.status?.toLowerCase() === 'pending'
                              ? 'bg-orange-500/5 text-orange-700 dark:bg-orange-400/10 dark:text-orange-400'
                              : order.status?.toLowerCase() === 'archived'
                                ? 'bg-gray-500/5 text-gray-600 dark:bg-gray-400/10 dark:text-gray-400'
                                : order.status?.toLowerCase() === 'unfulfilled'
                                  ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                                  : order.status?.toLowerCase() === 'unpaid'
                                    ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                                    : order.status?.toLowerCase() === 'open'
                                      ? 'bg-blue-600/5 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400'
                                      : order.status?.toLowerCase() === 'fullfilled'
                                        ? 'bg-green-600/5 text-green-700 dark:bg-green-400/10 dark:text-green-400'
                                        : '',
                    )}
                  >
                    {order.status}
                  </Badge>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{order.items}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>
                  {order.deliveryMethod}
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{order.tags}</DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTableContent>
      </DataTable>
      {/* add new modal  */}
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
      {/* export request modal  */}
      <Modal
        isOpen={exportRequestModal}
        onClose={() => setExportRequestModal(false)}
        primaryCloseButton
        contentClassName='lg:max-w-[991px]'
      >
        <ModalHeader
          title='Export Requests'
          className='border-border/50 border-b px-8 py-5 text-xl font-semibold dark:bg-gray-900'
        />

        <ModalBody className='px-8 pb-8'>
          <div className='border-border/50 border-b pb-8'>
            <p className='text-paragraph text-sm font-semibold'>Export</p>
            <RadioGroup
              defaultValue='comfortable'
              className={'mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-y-10'}
            >
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='Current Page' id='r1' />
                <Label htmlFor='r1'>Current Page</Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='All Request' id='r2' />
                <Label htmlFor='r2'>All Request</Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='Selected : 0 Requests' id='r3' />
                <Label htmlFor='r3'>Selected : 0 Requests</Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='4 Requests : Matching Your search' id='r4' />
                <Label htmlFor='r4'>4 Requests : Matching Your search</Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='Requests by Date' id='r5' />
                <Label htmlFor='r5'>Requests by Date</Label>
              </div>
            </RadioGroup>
          </div>

          <div className='pt-5'>
            <p className='text-paragraph text-sm font-semibold'>Export As</p>
            <RadioGroup defaultValue='comfortable' className={'mt-6 space-y-3'}>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem
                  value='Csv for Excel, Numbers, or other Spreadsheet Programs'
                  id='r6'
                />
                <Label htmlFor='r6'>Csv for Excel, Numbers, or other Spreadsheet Programs</Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='Plain CSV File' id='r7' />
                <Label htmlFor='r7'>Plain CSV File</Label>
              </div>
            </RadioGroup>
          </div>

          <div className='mt-8 flex items-center gap-2'>
            <Button className='sm:w-40'>Export Request</Button>
            <Button
              variant='outline'
              className='sm:w-40'
              onClick={() => setExportRequestModal(false)}
            >
              Cancel
            </Button>
          </div>
          <p className='text-primary mt-4 text-sm underline underline-offset-4'>
            Export Transaction Histories
          </p>
        </ModalBody>
      </Modal>
    </div>
  );
}

const orders = [
  {
    orderId: '1004',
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
    orderId: '1005',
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
    orderId: '1006',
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
    orderId: '1007',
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
    orderId: '1008',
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
