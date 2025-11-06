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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { reports } from '@/constants/sample-reports';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp, Search } from 'lucide-react';
import * as React from 'react';

const sortOptions = [
  { id: 'product-title', label: 'Product title' },
  { id: 'created', label: 'Created' },
  { id: 'updated', label: 'Updated' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'product-type', label: 'Product type' },
  { id: 'publishing-error', label: 'Publishing error' },
  { id: 'vendor', label: 'Vendor' },
];

export function ReportsTable() {
  const [sortBy, setSortBy] = React.useState('product-title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSortMenu, setShowSortMenu] = React.useState(false);

  // Filter reports based on search
  const filteredReports = React.useMemo(() => {
    if (!searchQuery) {
      return reports;
    }
    const lowercasedFilter = searchQuery.toLowerCase();
    const filteredData = reports.filter((item) => {
      return (
        item.name.toLowerCase().includes(lowercasedFilter) ||
        item.category.toLowerCase().includes(lowercasedFilter) ||
        item.lastView.toLowerCase().includes(lowercasedFilter) ||
        item.createdBy.toLowerCase().includes(lowercasedFilter)
      );
    });
    return filteredData;
  }, [reports, searchQuery]);

  return (
    <div className='w-full'>
      <div className='flex items-center px-4 py-2'>
        <div className='ml-auto flex flex-wrap items-center gap-7 sm:gap-10'>
          <div className='flex flex-wrap items-center gap-7 sm:gap-10'>
            <small className='text-small'>Lorem Ipsum</small>
            <small className='text-small'>Lorem Ipsum</small>
            <small className='text-small'>Lorem Ipsum</small>
          </div>
          <div className='flex items-center gap-4'>
            <div className='relative'>
              <Search className='absolute top-3 left-4 h-4 w-4 text-gray-500' />
              <Input
                type='text'
                placeholder='Search'
                className='w-[150px] rounded-xl py-4.5 pr-9 pl-10 sm:w-auto lg:w-[370px]'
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
            <div>
              <span>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='42'
                  height='42'
                  viewBox='0 0 50 42'
                  fill='none'
                >
                  <path
                    d='M22 31H28C33 31 35 29 35 24V18C35 13 33 11 28 11H22C17 11 15 13 15 18V24C15 29 17 31 22 31Z'
                    stroke='#707070'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M21.25 21V30.5'
                    stroke='#707070'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M28.75 31V21'
                    stroke='#707070'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M21.25 21V11'
                    stroke='#707070'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M28.75 20.9991V11.5391'
                    stroke='#707070'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <rect x='0.5' y='0.5' width='49' height='41' rx='11.5' stroke='#BEBEBE' />
                </svg>
              </span>
            </div>
            <div className='relative'>
              <span onClick={() => setShowSortMenu(!showSortMenu)}>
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
              {showSortMenu && (
                <div className='bg-background shadow-user-menu absolute top-full right-0 z-50 mt-1 w-[200px] rounded-2xl p-4'>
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
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <DataTable className='overflow-hidden rounded-lg md:rounded-[24px]'>
        <DataTableContent>
          <DataTableHeader>
            <DataTableRow isHeader className={'dark:bg-gray-900'}>
              <DataTableHead></DataTableHead>
              <DataTableHead className='text-small text-sm font-normal'>Name</DataTableHead>
              <DataTableHead className='text-small text-sm font-normal'>Category</DataTableHead>
              <DataTableHead className='text-small text-sm font-normal whitespace-nowrap'>
                Last View
              </DataTableHead>
              <DataTableHead className='text-small text-sm font-normal whitespace-nowrap'>
                Created By
              </DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filteredReports.map((report, index) => (
              <DataTableRow
                key={report.id}
                className={cn(
                  filteredReports?.length === index + 1 ? 'border-none' : '',
                  'h-[65px]',
                )}
              >
                <DataTableCell className='w-[40px] pl-5 sm:pl-10'></DataTableCell>
                <DataTableCell
                  className={cn('text-heading max-w-[300px] truncate text-sm font-semibold')}
                >
                  {report.name}
                </DataTableCell>
                <DataTableCell>
                  <Badge
                    variant='outline'
                    className={cn(
                      'rounded-xl border-none px-6 py-3',
                      report.category === 'Finance' &&
                        'bg-[#EAF8E2] text-[#56BD18] dark:bg-[#56BD18]/10',
                    )}
                  >
                    {report.category}
                  </Badge>
                </DataTableCell>
                <DataTableCell className='text-heading text-sm font-semibold whitespace-nowrap'>
                  {report.lastView}
                </DataTableCell>
                <DataTableCell className='text-heading text-sm font-semibold whitespace-nowrap'>
                  {report.createdBy}
                </DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTableContent>
      </DataTable>
    </div>
  );
}
