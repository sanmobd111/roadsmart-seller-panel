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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Building2, Edit, Info } from 'lucide-react';
import React from 'react';

export function SettingsMyBankInfoContent() {
  const [tab, setTab] = React.useState('bank-info');
  return (
    <div className='bg-white dark:bg-gray-900'>
      <div className='mb-4 flex items-center gap-2'>
        <Button
          variant={'ghost'}
          className={`${tab === 'bank-info' ? 'bg-gray-100 dark:bg-gray-800' : ''}`}
          onClick={() => setTab('bank-info')}
        >
          My Bank Info
        </Button>
        <Button
          variant={'ghost'}
          className={`${tab === 'withdraw-details' ? 'bg-gray-100 dark:bg-gray-800' : ''}`}
          onClick={() => setTab('withdraw-details')}
        >
          Withdraw details
        </Button>
      </div>
      {tab === 'bank-info' && (
        <div className='card-box'>
          {/* Header */}
          <div className='mb-4 flex items-center gap-2'>
            <Building2 className='h-4 w-4 text-gray-500 dark:text-gray-400' />
            <h1 className='text-base font-medium text-gray-900 dark:text-gray-100'>
              Account details
            </h1>
            <Info className='h-4 w-4 text-gray-500 dark:text-gray-400' />
          </div>

          {/* Content Area */}
          <div className='bg-primary/5 mx-auto w-full space-y-3 rounded-lg p-4 md:w-[768px] dark:bg-gray-800'>
            {/* Holder Name Row */}
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <span className='text-sm text-gray-700 dark:text-gray-300'>Holder Name:</span>
                <span className='text-sm font-medium text-gray-900 dark:text-gray-100'>Fatema</span>
              </div>
              <Button size='sm' className='bg-primary h-6 px-2 text-xs text-white'>
                <Edit className='h-3 w-3' />
              </Button>
            </div>

            {/* Bank Name Row */}
            <div className='flex items-center gap-2'>
              <span className='text-sm text-gray-700 dark:text-gray-300'>Bank Name:</span>
              <span className='text-sm font-medium text-gray-900 dark:text-gray-100'>
                City Bank
              </span>
            </div>

            {/* Branch Name Row */}
            <div className='flex items-center gap-2'>
              <span className='text-sm text-gray-700 dark:text-gray-300'>Branch Name:</span>
              <span className='text-sm font-medium text-gray-900 dark:text-gray-100'>
                Mirpur 12
              </span>
            </div>

            {/* Account Number Row */}
            <div className='flex items-center gap-2'>
              <span className='text-sm text-gray-700 dark:text-gray-300'>Account Number:</span>
              <span className='text-sm font-medium text-gray-900 dark:text-gray-100'>1234567</span>
            </div>
          </div>
        </div>
      )}
      {/* withdraw requests table  */}
      {tab === 'withdraw-details' && (
        <div className='px-5 pb-8'>
          <div className='mt-8 flex items-center justify-between gap-2'>
            <div className='mb-4 flex items-center gap-2'>
              <h3 className='text-heading flex items-center gap-2 text-sm font-medium'>
                WIthdraw request table{' '}
                <Badge
                  variant={'ghost'}
                  className={'size-5 rounded-full bg-gray-100 dark:bg-gray-800'}
                >
                  3
                </Badge>
              </h3>
            </div>
            <div className='flex items-center gap-2'>
              <Select>
                <SelectTrigger className='w-full !text-xs'>
                  <SelectValue placeholder='All' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='all'>All</SelectItem>
                  <SelectItem value='pending'>Pending</SelectItem>
                  <SelectItem value='approved'>Approved</SelectItem>
                  <SelectItem value='rejected'>Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className='w-full !text-xs'>
                  <SelectValue placeholder='Export' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='export'>Export</SelectItem>
                  <SelectItem value='download'>Download</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* table  */}
          <DataTable className='overflow-hidden rounded-lg md:rounded-[24px]'>
            <DataTableContent>
              <DataTableHeader>
                <DataTableRow isHeader className={'dark:bg-gray-900'}>
                  <DataTableHead className='text-small text-sm font-normal'>SL</DataTableHead>
                  <DataTableHead className='text-small text-sm font-normal'>Amount</DataTableHead>
                  <DataTableHead className='text-small text-sm font-normal whitespace-nowrap'>
                    Request Time
                  </DataTableHead>
                  <DataTableHead className='text-small text-sm font-normal whitespace-nowrap'>
                    Status
                  </DataTableHead>
                  <DataTableHead className='text-small text-sm font-normal whitespace-nowrap'>
                    Action
                  </DataTableHead>
                </DataTableRow>
              </DataTableHeader>
              <DataTableBody>
                {withdrawData.map((withdraw, index) => (
                  <DataTableRow key={withdraw.sl}>
                    <DataTableCell>{withdraw.sl}</DataTableCell>
                    <DataTableCell
                      className={cn('text-heading max-w-[300px] truncate text-sm font-semibold')}
                    >
                      ${withdraw.amount}
                    </DataTableCell>
                    <DataTableCell className='text-heading text-sm font-semibold whitespace-nowrap'>
                      {withdraw.requestTime}
                    </DataTableCell>
                    <DataTableCell>
                      <Badge
                        className={cn(
                          withdraw.status === 'Denied' && 'bg-red-100 text-red-600',
                          withdraw.status === 'Approved' && 'bg-green-100 text-green-600',
                          withdraw.status === 'Pending' && 'bg-blue-100 text-blue-600',
                        )}
                      >
                        {withdraw.status}
                      </Badge>
                    </DataTableCell>
                    <DataTableCell className='text-heading text-sm font-semibold whitespace-nowrap'>
                      <Badge variant={'destructive'}>Close</Badge>
                    </DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTableContent>
          </DataTable>
        </div>
      )}
    </div>
  );
}

const withdrawData = [
  {
    sl: 1,
    amount: 1000,
    requestTime: 'October 22, 2022',
    status: 'Denied',
  },
  {
    sl: 2,
    amount: 2000,
    requestTime: 'October 23, 2022',
    status: 'Approved',
  },
  {
    sl: 3,
    amount: 1500,
    requestTime: 'October 24, 2022',
    status: 'Pending',
  },
];
