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
import Link from 'next/link';

const sortOptions = [
  { id: 'policies-title', label: 'Policies title' },
  { id: 'created', label: 'Created' },
  { id: 'updated', label: 'Updated' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'policies-type', label: 'Policies type' },
  { id: 'publishing-error', label: 'Publishing error' },
  { id: 'vendor', label: 'Vendor' },
];

export default function PoliciesTables() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedPolicies, setSelectedPolicies] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('policies-title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSortMenu, setShowSortMenu] = React.useState(false);
  const [addNewViewModalOpen, setAddNewViewModalOpen] = React.useState(false);
  const [viewName, setViewName] = React.useState('');

  // Filter policies based on active tab
  const filteredPolicies = React.useMemo(() => {
    if (activeTab === 'All') return policies;
    return policies.filter((police) =>
      activeTab === 'Unfulfilled'
        ? police.status.toLowerCase() === 'unfulfilled'
        : activeTab === 'Unpaid'
          ? police.status.toLowerCase() === 'unpaid'
          : activeTab === 'Open'
            ? police.status.toLowerCase() === 'open'
            : true,
    );
  }, [activeTab, policies]);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedPolicies(filteredPolicies.map((p) => p.id));
    } else {
      setSelectedPolicies([]);
    }
  };

  // Handle individual product selection
  const handleSelectProduct = (id, checked) => {
    if (checked) {
      setSelectedPolicies((prev) => [...prev, id]);
    } else {
      setSelectedPolicies((prev) => prev.filter((productId) => productId !== id));
    }
  };

  return (
    <div className='w-full'>
      <Link
        href='/dashboard/policies/create'
        className='text-primary flex justify-end !text-xs font-semibold'
      >
        <Button>Create Policy</Button>
      </Link>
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
                    className='mt-1.5 inline-block'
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
              <DataTableHead className='w-[40px] pl-5'>
                <Checkbox
                  checked={
                    selectedPolicies.length === filteredPolicies.length &&
                    filteredPolicies.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </DataTableHead>
              <DataTableHead>Policies</DataTableHead>
              <DataTableHead>Issue Date</DataTableHead>
              <DataTableHead>Customer</DataTableHead>
              <DataTableHead>Policy Type</DataTableHead>
              <DataTableHead className='text-sm whitespace-nowrap'>Payment Status</DataTableHead>
              <DataTableHead>Status</DataTableHead>
              <DataTableHead className='text-sm whitespace-nowrap'>Issued Items</DataTableHead>
              <DataTableHead>Channel</DataTableHead>
              <DataTableHead>Tags</DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filteredPolicies.map((police, index) => (
              <DataTableRow
                key={police.id}
                className={filteredPolicies?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='h-14 w-[40px] pl-5'>
                  <Checkbox
                    checked={selectedPolicies.includes(police.id)}
                    onCheckedChange={(checked) => handleSelectProduct(police.id, !!checked)}
                  />
                </DataTableCell>

                <DataTableCell className='text-paragraph h-full max-w-96 truncate text-sm font-semibold'>
                  <Link
                    href={`/dashboard/policies/${police.policeId}`}
                    className='underline-offset-2 hover:underline'
                  >
                    #{police.policeId}
                  </Link>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{police.date}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>
                  {police.customer}
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>
                  {police.category}
                </DataTableCell>
                <DataTableCell>
                  <Badge
                    className={cn(
                      'inline-block rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap',
                      police.paymentStatus === 'Paid'
                        ? 'bg-green-500/5 text-green-500 dark:bg-green-400/10 dark:text-green-400'
                        : police.paymentStatus === 'Pending'
                          ? 'bg-yellow-400/5 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400'
                          : police.paymentStatus === 'Due'
                            ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                            : 'bg-gray-500/5 text-gray-600 dark:bg-gray-400/10 dark:text-gray-400',
                    )}
                  >
                    {police.paymentStatus}
                  </Badge>
                </DataTableCell>
                <DataTableCell>
                  <Badge
                    className={cn(
                      'w-fit rounded-lg px-2 py-1 text-sm font-medium whitespace-nowrap',
                      police.status?.toLowerCase() === 'confirmed'
                        ? 'bg-blue-600/5 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400'
                        : police.status?.toLowerCase() === 'processing'
                          ? 'bg-yellow-400/5 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-400'
                          : police.status?.toLowerCase() === 'completed'
                            ? 'bg-green-500/5 text-green-500 dark:bg-green-400/10 dark:text-green-400'
                            : police.status?.toLowerCase() === 'pending'
                              ? 'bg-orange-500/5 text-orange-700 dark:bg-orange-400/10 dark:text-orange-400'
                              : police.status?.toLowerCase() === 'archived'
                                ? 'bg-gray-500/5 text-gray-600 dark:bg-gray-400/10 dark:text-gray-400'
                                : police.status?.toLowerCase() === 'unfulfilled'
                                  ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                                  : police.status?.toLowerCase() === 'unpaid'
                                    ? 'bg-red-600/5 text-red-700 dark:bg-red-400/10 dark:text-red-400'
                                    : police.status?.toLowerCase() === 'open'
                                      ? 'bg-blue-600/5 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400'
                                      : police.status?.toLowerCase() === 'fullfilled'
                                        ? 'bg-green-500/5 text-green-500 dark:bg-green-400/10 dark:text-green-400'
                                        : '',
                    )}
                  >
                    {police.status}
                  </Badge>
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{police.items}</DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>
                  {police.channel}
                </DataTableCell>
                <DataTableCell className='text-sm whitespace-nowrap'>{police.tags}</DataTableCell>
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

const policies = [
  {
    id: '1',
    policeId: '1004',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    paymentStatus: 'Pending',
    status: 'Confirmed',
    channel: 'Email',
    items: '2 items',
    tags: '',
  },
  {
    id: '2',
    policeId: '1005',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    paymentStatus: 'Paid',
    status: 'Processing',
    channel: 'Marketplace',
    items: '2 items',
    tags: 'New',
  },
  {
    id: '3',
    policeId: '1006',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    paymentStatus: 'Due',
    status: 'Completed',
    channel: 'Direct',
    items: '2 items',
    tags: 'New',
  },
  {
    id: '4',
    policeId: '1006',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    paymentStatus: 'Paid',
    status: 'Completed',
    channel: 'Direct',
    items: '2 items',
    tags: 'New',
  },
  {
    id: '5',
    policeId: '1006',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    paymentStatus: 'Paid',
    status: 'Completed',
    channel: 'Direct',
    items: '2 items',
    tags: 'New',
  },
  {
    id: '6',
    policeId: '1006',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    paymentStatus: 'Paid',
    status: 'Completed',
    channel: 'Direct',
    items: '2 items',
    tags: 'New',
  },
  {
    id: '7',
    policeId: '1006',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    paymentStatus: 'Paid',
    status: 'Completed',
    channel: 'Direct',
    items: '2 items',
    tags: 'New',
  },
  {
    id: '8',
    policeId: '1006',
    date: 'Today | 0:45 Am',
    customer: 'Billy Smith',
    category: 'Repairs',
    paymentStatus: 'Paid',
    status: 'Completed',
    channel: 'Direct',
    items: '2 items',
    tags: 'New',
  },
];
