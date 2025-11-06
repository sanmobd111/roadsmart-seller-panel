'use client';

import servicesImg from '@/assets/images/add_services.svg';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowDownUp, ArrowUp, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export function ServicesContents() {
  const [showSortMenu, setShowSortMenu] = React.useState(false);
  const [sortDirection, setSortDirection] = React.useState('newest-first');

  return (
    <div className='mt-7'>
      {/* controls  */}
      <div className='flex flex-wrap items-center justify-between gap-5'>
        <div className='flex items-center justify-center gap-9'>
          <Button variant={'outline'}>All</Button>
        </div>
        <div className='flex items-center justify-center gap-3'>
          <div className='relative'>
            <Search className='absolute top-3 left-4 h-4 w-4 text-gray-500' />
            <Input
              type='text'
              placeholder='Search'
              className='w-auto rounded-xl py-4.5 pr-9 pl-10 sm:w-[200px]'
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
                <Button
                  variant='outline'
                  size='icon'
                  className='h-9 w-9'
                  onClick={() => setShowSortMenu(!showSortMenu)}
                >
                  <ArrowDownUp className='text-paragraph h-4 w-4' />
                </Button>
              </PopoverTrigger>
              <PopoverContent className={'absolute top-2 -right-4 w-[200px]'}>
                <div className='mb-3 text-sm font-medium'>Sort by</div>
                <RadioGroup className='space-y-2'>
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
      {/* contents   */}
      <div className='shadow-table mt-7 flex w-full flex-col items-center justify-center rounded-[30px] border border-[#BEBEBE] pt-10 pb-20'>
        <Image src={servicesImg} width={361} height={341} className='my-16' />
        <div className='flex flex-col items-center justify-center gap-1.5'>
          <h3 className='text-heading text-lg font-bold'>Add your Service</h3>
          <p className='text-paragraph mb-4 capitalize'>
            Start by stocking your store with products your customers will love
          </p>
          <Link href={'/dashboard/products/services/add-services'}>
            <Button className={'w-[196px]'}>Add Services</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

const sortOptions = [
  { id: 'product-title', label: 'Product title' },
  { id: 'created', label: 'Created' },
  { id: 'updated', label: 'Updated' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'product-type', label: 'Product type' },
  { id: 'publishing-error', label: 'Publishing error' },
  { id: 'vendor', label: 'Vendor' },
];
