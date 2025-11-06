import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, Grid, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';

export default function Page() {
  return (
    <>
      <BasicDashboardHeader title='Locations' backBtn />
      {/* Header */}
      <div className='card-box'>
        <div className='border-b border-gray-200'>
          <div className='mb-2 flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <h1 className='text-lg font-medium'>Inventory: Denmark Site</h1>
            </div>
            <div className='flex gap-3'>
              <Button variant='outline' size='sm'>
                Export
              </Button>
              <Button variant='outline' size='sm'>
                Import
              </Button>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className='border-b border-gray-200 px-6 py-3'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <Button variant='ghost' size='sm' className='bg-gray-100'>
                All
              </Button>
              <Button variant='ghost' size='sm' className='text-gray-500'>
                +
              </Button>
            </div>
            <div className='flex items-center gap-3'>
              <Button variant='ghost' size='icon'>
                <Search className='h-4 w-4 text-gray-500' />
              </Button>
              <Button variant='ghost' size='icon'>
                <SlidersHorizontal className='h-4 w-4 text-gray-500' />
              </Button>
              <Button variant='ghost' size='icon'>
                <Grid className='h-4 w-4 text-gray-500' />
              </Button>
              <Button variant='ghost' size='icon'>
                <RefreshCw className='h-4 w-4 text-gray-500' />
              </Button>
            </div>
          </div>
        </div>

        {/* Empty state */}
        <div className='mx-auto max-w-4xl px-6 py-16'>
          <div className='flex flex-col items-center justify-center text-center'>
            <div className='mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-200'>
              <Search className='h-12 w-12 text-gray-400' />
            </div>
            <h2 className='mb-2 text-xl font-medium'>No inventory found</h2>
            <p className='text-paragraph mb-4'>
              Try changing the filters or search term, or choose a different location.
            </p>
            <Button variant='outline' size='sm'>
              Clear search and filters
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className='border-t border-gray-200 px-6 py-4 text-center'>
          <p className='text-paragraph'>
            Learn more about{' '}
            <Link href='#' className='text-primary hover:underline'>
              managing inventory
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
