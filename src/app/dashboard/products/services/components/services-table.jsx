'use client';

import carImage from '@/assets/images/carImage.svg';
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

import { ProgressCircle } from '@/app/dashboard/components/progress-circle';
import { services } from '@/constants/sample-services';
import Image from 'next/image';
import Link from 'next/link';

const sortOptions = [
  { id: 'product-title', label: 'Product title' },
  { id: 'created', label: 'Created' },
  { id: 'updated', label: 'Updated' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'product-type', label: 'Product type' },
  { id: 'publishing-error', label: 'Publishing error' },
  { id: 'vendor', label: 'Vendor' },
];

export default function ServicesTable() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedServices, setSelectedServices] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('product-title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSortMenu, setShowSortMenu] = React.useState(false);

  // Filter services based on active tab
  const filteredServices = React.useMemo(() => {
    if (activeTab === 'All') return services;
    return services.filter((product) =>
      activeTab === 'Active'
        ? product.status === 'Active'
        : activeTab === 'Draft'
          ? product.status === 'Draft'
          : activeTab === 'Archived'
            ? product.status === 'Archived'
            : activeTab === 'Sold'
              ? product.status === 'Sold'
              : true,
    );
  }, [activeTab, services, searchQuery]);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedServices(filteredServices.map((p) => p.id));
    } else {
      setSelectedServices([]);
    }
  };

  // Handle individual product selection
  const handleSelectProduct = (id, checked) => {
    if (checked) {
      setSelectedServices((prev) => [...prev, id]);
    } else {
      setSelectedServices((prev) => prev.filter((productId) => productId !== id));
    }
  };

  return (
    <div className='w-full'>
      <div className='mb-4 flex items-center justify-between'>
        <div className='flex w-full items-center justify-end gap-2'>
          <Button variant='outline' size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
            Export
          </Button>
          <Button variant='outline' size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
            Import
          </Button>
          <Button variant='outline' size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
            More Actions
          </Button>

          <Link href='/dashboard/products/services/add-services'>
            <Button
              size='sm'
              className='bg-primary hover:bg-primary/90 !h-9 !rounded-xl px-2 lg:w-[128px]'
            >
              Add Services
            </Button>
          </Link>
        </div>
      </div>
      {/* card for services */}
      <div className='my-8 flex flex-wrap gap-6'>
        {cardsData.map((card, index) => (
          <div
            key={index}
            className='flex flex-1 basis-[320px] items-center justify-between rounded-[15px] border border-[#BEBEBE] p-2'
          >
            <div className='flex items-center justify-center gap-4'>
              {card.image}
              <div>
                <h6 className='text-heading text-lg font-bold'>{card.title}</h6>
                <p className='text-paragraph text-sm'>{card.subtitle}</p>
              </div>
            </div>
            <ProgressCircle percent={card.percent} color={'#FF0000'} />
          </div>
        ))}
      </div>
      <div className='flex flex-col gap-5 px-4 py-2 md:flex-row md:items-center'>
        <div className='flex flex-wrap items-center space-x-1 gap-y-3'>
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
            variant={activeTab === 'Active' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Active' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Active')}
          >
            Active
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
        </div>
        <div className='flex items-center gap-2 md:ml-auto'>
          <div className='relative flex-1'>
            <Search className='absolute top-3 left-4 h-4 w-4 text-gray-500' />
            <Input
              type='text'
              placeholder='Search'
              className='w-full rounded-xl py-4.5 pr-9 pl-10 md:w-[290px]'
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
      <DataTable className='overflow-hidden rounded-xl md:rounded-[24px]'>
        <DataTableContent>
          <DataTableHeader>
            <DataTableRow isHeader>
              <DataTableHead className='w-[40px] pl-5 sm:pl-10'>
                <Checkbox
                  checked={
                    selectedServices.length === filteredServices.length &&
                    filteredServices.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </DataTableHead>
              <DataTableHead></DataTableHead>
              <DataTableHead>Product</DataTableHead>
              <DataTableHead>Status</DataTableHead>
              <DataTableHead>Variants</DataTableHead>
              <DataTableHead>Category</DataTableHead>
              <DataTableHead>Tags</DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filteredServices.map((service, index) => (
              <DataTableRow
                key={service.id}
                className={filteredServices?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='w-[40px] pl-5 sm:pl-10'>
                  <Checkbox
                    checked={selectedServices.includes(service.id)}
                    onCheckedChange={(checked) => handleSelectProduct(service.id, !!checked)}
                  />
                </DataTableCell>
                <DataTableCell className='min-w-[100px]'>
                  <Image
                    src={carImage}
                    alt={service.name}
                    className='h-14 !w-20 rounded-md bg-gray-50 object-contain p-2 dark:bg-gray-900'
                  />
                </DataTableCell>
                <DataTableCell>
                  <Link
                    href={`/dashboard/products/services/${service.id}`}
                    className='text-paragraph max-w-[300px] truncate font-semibold underline underline-offset-2'
                  >
                    {service.name}
                  </Link>
                </DataTableCell>
                <DataTableCell>
                  <Badge
                    variant='outline'
                    className={cn(
                      'rounded-xl border-none px-6 py-3',
                      service.status === 'Active'
                        ? 'bg-[#EAF8E2] text-[#56BD18] dark:bg-[#56BD18]/10'
                        : service.status === 'Draft'
                          ? 'bg-[#EAF3FF] text-[#377DD7] dark:bg-[#377DD7]/10'
                          : service.status === 'Archived'
                            ? 'bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-300'
                            : service.status === 'Sold'
                              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200'
                              : '',
                    )}
                  >
                    {service.status}
                  </Badge>
                </DataTableCell>
                <DataTableCell>{service.salesChannels}</DataTableCell>
                <DataTableCell className='max-w-[300px] truncate'>{service.category}</DataTableCell>
                <DataTableCell className='max-w-[300px] truncate'>{service.tags}</DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTableContent>
      </DataTable>
    </div>
  );
}

const cardsData = [
  {
    image: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='60'
        height='60'
        viewBox='0 0 70 70'
        fill='none'
      >
        <rect width='69.4023' height='69.4023' rx='8.67508' fill='#FCF2F2' />
        <path
          d='M29.7119 36.717C29.7119 38.3158 30.9482 39.6015 32.4646 39.6015H35.5634C36.882 39.6015 37.9534 38.4806 37.9534 37.0796C37.9534 35.5796 37.2941 35.0357 36.3216 34.6895L31.3602 32.9588C30.3877 32.6127 29.7284 32.0852 29.7284 30.5688C29.7284 29.1842 30.7998 28.0469 32.1184 28.0469H35.2172C36.7337 28.0469 37.9699 29.3326 37.9699 30.9314'
          stroke='#CA2026'
          strokeWidth='2.57996'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M33.833 26.416V41.2508'
          stroke='#CA2026'
          strokeWidth='2.57996'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M50.3167 33.8327C50.3167 42.9313 42.9323 50.3157 33.8336 50.3157C24.735 50.3157 17.3506 42.9313 17.3506 33.8327C17.3506 24.734 24.735 17.3496 33.8336 17.3496'
          stroke='#CA2026'
          strokeWidth='2.57996'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M50.3169 23.9428V17.3496H43.7236'
          stroke='#CA2026'
          strokeWidth='2.57996'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M42.0752 25.5911L50.3167 17.3496'
          stroke='#CA2026'
          strokeWidth='2.57996'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    title: '0%',
    subtitle: 'Service by days of inventory remaining',
    percent: 25,
  },
  {
    image: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='60'
        height='60'
        viewBox='0 0 73 73'
        fill='none'
      >
        <rect x='0.0761719' width='72.4995' height='72.4995' rx='9.06222' fill='#FCF2F2' />
        <path
          d='M44.4813 31.7188L36.8689 39.3312L33.9689 34.9812L28.1689 40.7812'
          stroke='#CA2026'
          strokeWidth='2.83694'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M30.8886 54.3748H41.7635C50.826 54.3748 54.4509 50.7498 54.4509 41.6873V30.8124C54.4509 21.75 50.826 18.125 41.7635 18.125H30.8886C21.8261 18.125 18.2012 21.75 18.2012 30.8124V41.6873C18.2012 50.7498 21.8261 54.3748 30.8886 54.3748Z'
          stroke='#CA2026'
          strokeWidth='2.83694'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M42.7881 29.4727H46.4131V33.0976'
          stroke='#CA2026'
          strokeWidth='2.83694'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    title: '10 Days',
    subtitle: 'Service by days of inventory remaining',
    percent: 34,
  },
  {
    image: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='60'
        height='60'
        viewBox='0 0 73 73'
        fill='none'
      >
        <rect x='0.0761719' width='72.4995' height='72.4995' rx='9.06222' fill='#FCF2F2' />
        <path
          d='M44.4813 31.7188L36.8689 39.3312L33.9689 34.9812L28.1689 40.7812'
          stroke='#CA2026'
          strokeWidth='2.83694'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M30.8886 54.3748H41.7635C50.826 54.3748 54.4509 50.7498 54.4509 41.6873V30.8124C54.4509 21.75 50.826 18.125 41.7635 18.125H30.8886C21.8261 18.125 18.2012 21.75 18.2012 30.8124V41.6873C18.2012 50.7498 21.8261 54.3748 30.8886 54.3748Z'
          stroke='#CA2026'
          strokeWidth='2.83694'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M42.7881 29.4727H46.4131V33.0976'
          stroke='#CA2026'
          strokeWidth='2.83694'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    title: '0',
    subtitle: 'ABC Service analysis',
    percent: 14,
  },
];
