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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp, Search } from 'lucide-react';
import * as React from 'react';

import { Badge } from '@/components/ui/badge';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';

const sortOptions = [
  { id: 'estimate-number', label: 'Estimate Number' },
  { id: 'date', label: 'Date' },
  { id: 'status', label: 'Status' },
  { id: 'total-price', label: 'Total Price' },
  { id: 'customer-name', label: 'Customer Name' },
];

export default function EstimatesTables() {
  const [selectedEstimates, setSelectedEstimates] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('estimates-title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSortMenu, setShowSortMenu] = React.useState(false);
  const [addNewViewModalOpen, setAddNewViewModalOpen] = React.useState(false);
  const [viewName, setViewName] = React.useState('');
  const [filter, setFilter] = React.useState('');
  const [filterEstimates, setFilterEstimates] = React.useState(estimates);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedEstimates(estimates.map((p) => p.id));
    } else {
      setSelectedEstimates([]);
    }
  };

  // Handle individual product selection
  const handleSelectProduct = (id, checked) => {
    if (checked) {
      setSelectedEstimates((prev) => [...prev, id]);
    } else {
      setSelectedEstimates((prev) => prev.filter((productId) => productId !== id));
    }
  };

  // Handle filter change
  const handleFilter = (filterValue) => {
    setFilter(filterValue);
    if (filterValue === 'all') {
      setFilterEstimates(estimates);
    } else {
      const filtered = estimates.filter(
        (estimate) => estimate.status.toLowerCase() === filterValue,
      );
      setFilterEstimates(filtered);
    }
  };

  // Filter estimates based on search query
  React.useEffect(() => {
    if (searchQuery) {
      const filteredEstimates = estimates.filter((estimate) =>
        estimate.customer.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setFilterEstimates(filteredEstimates);
    } else {
      setFilterEstimates(estimates);
    }
  }, [searchQuery]);

  return (
    <div className='w-full'>
      <div className='flex flex-col justify-start gap-4 py-2 lg:flex-row lg:items-center'>
        <div className='flex w-full flex-col justify-between gap-2 lg:flex-row lg:items-start'>
          {/* left side search  */}
          <div>
            <div className='relative w-full lg:w-fit'>
              <Search className='absolute top-3 left-4 h-4 w-4 text-gray-500' />
              <Input
                type='text'
                placeholder='Search'
                className='w-full rounded-xl py-4.5 pr-9 pl-10'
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
            <div className='mt-2 flex items-center gap-2'>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className={'border-0 !text-sm shadow-none'}>
                  <SelectValue placeholder='status' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='all'>All</SelectItem>
                  <SelectItem value='open'>Open</SelectItem>
                  <SelectItem value='closed'>Closed</SelectItem>
                  <SelectItem value='pending'>Pending</SelectItem>
                  <SelectItem value='fulfilled'>Fulfilled</SelectItem>
                  <SelectItem value='cancelled'>Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant={'ghost'}
                className={'text-xs font-normal'}
                onClick={() => handleFilter(filter)}
              >
                Add Filter
              </Button>
            </div>
          </div>
          {/* right side sort filter and buttons */}
          <div className='flex w-full flex-wrap items-start justify-between gap-2 sm:w-fit'>
            <div className='flex flex-wrap items-center gap-2'>
              <Link href='estimates/create'>
                <Button className={'sm:w-40'}> Create Estimate</Button>
              </Link>
              <Button variant={'outline'} className={'sm:w-40'}>
                Export
              </Button>
            </div>
            <div className='relative'>
              <Popover>
                <PopoverTrigger>
                  <span
                    className='-mt-[3px] inline-block cursor-pointer'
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
      <div className='mt-5 flex flex-wrap items-center justify-between gap-5'>
        <p className='text-small font-medium'>{selectedEstimates.length ?? 0} Selected</p>
        <div className='flex flex-wrap items-center gap-10 gap-y-5'>
          {selectedEstimates.length > 0 && (
            <p className='cursor-pointer text-red-500'>Delete Estimate</p>
          )}
          <p className='text-small cursor-pointer'>Mark As Fulfilled</p>
          <p className='text-small cursor-pointer'>Capture Payments </p>
        </div>
      </div>
      <DataTable className='overflow-hidden rounded-xl md:rounded-[24px]'>
        <DataTableContent>
          <DataTableHeader>
            <DataTableRow isHeader>
              <DataTableHead className='w-[40px] pl-5'>
                <Checkbox
                  checked={selectedEstimates.length === estimates.length && estimates.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </DataTableHead>
              <DataTableHead>Order</DataTableHead>
              <DataTableHead>Date</DataTableHead>
              <DataTableHead>Customer</DataTableHead>
              <DataTableHead>Status</DataTableHead>
              <DataTableHead>Total</DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filterEstimates.map((order, index) => (
              <DataTableRow
                key={order.id}
                className={filterEstimates?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='w-[40px] pl-5'>
                  <Checkbox
                    checked={selectedEstimates.includes(order.id)}
                    onCheckedChange={(checked) => handleSelectProduct(order.id, !!checked)}
                  />
                </DataTableCell>

                <DataTableCell className='text-paragraph block max-w-96 cursor-pointer truncate text-sm font-semibold underline-offset-2 hover:underline'>
                  <Link href={`/dashboard/orders/estimates/${order.estimateId}`}>
                    #{order.estimateId}
                  </Link>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{order.date}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>
                  {order.customer}
                </DataTableCell>
                <DataTableCell>
                  <Badge
                    className={cn(
                      'w-fit rounded-lg px-4 py-1 text-sm font-medium whitespace-nowrap',
                      order.status?.toLowerCase() === 'open' ||
                        order.status?.toLowerCase() === 'accepted'
                        ? 'bg-green-500/5 text-green-500 dark:bg-green-400/10 dark:text-green-400'
                        : '',
                    )}
                  >
                    {order.status}
                  </Badge>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{order.total}</DataTableCell>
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

export const estimates = [
  {
    id: '1',
    estimateId: '1004',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    total: 'ZK 0',
    status: 'Open',
  },
  {
    id: '2',
    estimateId: '1005',
    date: 'Yesterday | 10:20 Am',
    customer: 'Jane Doe',
    total: 'ZK 150',
    status: 'Accepted',
  },
  {
    id: '3',
    estimateId: '1006',
    date: 'May 14 | 03:30 Pm',
    customer: 'Peter Jones',
    total: 'ZK 50',
    status: 'Open',
  },
  {
    id: '4',
    estimateId: '1007',
    date: 'May 13 | 11:00 Am',
    customer: 'Alice Brown',
    total: 'ZK 20',
    status: 'Open',
  },
  {
    id: '5',
    estimateId: '1008',
    date: 'Today | 05:00 Pm',
    customer: 'John Miller',
    total: 'ZK 75',
    status: 'Open',
  },
];
