import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ChevronRight, ChevronDown, FileSearch, Info } from 'lucide-react';
import { BasicDashboardHeader } from '../../components/dashboard-header';
import { Checkbox } from '@/components/ui/checkbox';

export default function TaxSettingsPage() {
  const regions = [
    { name: 'Australia', flag: '🇦🇺', collectingTax: '—', collectingDuties: '—' },
    { name: 'Canada', flag: '🇨🇦', collectingTax: '—', collectingDuties: '—' },
    { name: 'European Union', flag: '🇪🇺', collectingTax: '—', collectingDuties: '—' },
    { name: 'Hong Kong SAR', flag: '🇭🇰', collectingTax: '—', collectingDuties: '—' },
    { name: 'Israel', flag: '🇮🇱', collectingTax: '—', collectingDuties: '—' },
    { name: 'Japan', flag: '🇯🇵', collectingTax: '—', collectingDuties: '—' },
    { name: 'Malaysia', flag: '🇲🇾', collectingTax: '—', collectingDuties: '—' },
    { name: 'New Zealand', flag: '🇳🇿', collectingTax: '—', collectingDuties: '—' },
    { name: 'Norway', flag: '🇳🇴', collectingTax: '—', collectingDuties: '—' },
    { name: 'Singapore', flag: '🇸🇬', collectingTax: '—', collectingDuties: '—' },
  ];

  return (
    <>
      <BasicDashboardHeader title='Tax settings' />
      <div>
        {/* Regional settings */}
        <div className='card-box mb-6'>
          <div className='mb-2 flex items-center gap-2'>
            <h2 className='text-lg font-medium'>Regional settings</h2>
            <Info className='h-4 w-4 text-gray-400' />
          </div>

          <p className='text-paragraph mb-4'>
            Create shipping zones in the region(s) you want to collect tax in. Then, find the region
            in this list and select it to manage its tax settings. If you're unsure about where
            you're liable, check with a tax professional.
          </p>

          {/* Search */}
          <div className='relative mb-4'>
            <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
            <Input placeholder='Search' className='pl-10' />
          </div>

          {/* Table header */}
          <div className='mb-2 grid grid-cols-3 gap-4 border-b border-gray-200 py-3'>
            <div className='font-medium'>Region</div>
            <div className='font-medium'>Collecting tax</div>
            <div className='font-medium'>Collecting duties</div>
          </div>

          {/* Regions list */}
          <div className='space-y-1'>
            {regions.map((region, index) => (
              <Link
                key={index}
                href={`/dashboard/settings/tax-settings/${region.name.toLowerCase().replace(/\s+/g, '-')}`}
                className='block'
              >
                <div className='grid grid-cols-3 gap-4 rounded-md px-2 py-3 hover:bg-gray-50 dark:hover:bg-gray-700'>
                  <div className='flex items-center gap-3'>
                    <span className='text-lg'>{region.flag}</span>
                    <span className=''>{region.name}</span>
                  </div>
                  <div className='text-paragraph'>{region.collectingTax}</div>
                  <div className='text-paragraph'>{region.collectingDuties}</div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className='mt-4 flex justify-center'>
            <Button variant='ghost' size='sm'>
              <ChevronDown className='h-4 w-4' />
            </Button>
          </div>

          {/* Collected tax report */}
          <div className='mt-4 rounded-lg border border-gray-200'>
            <Link
              href='#'
              className='flex items-center justify-between rounded-md p-4 hover:bg-gray-50 dark:hover:bg-gray-700'
            >
              <div className='flex items-center gap-3'>
                <FileSearch />
                <span className=''>Collected tax report</span>
              </div>
              <ChevronRight className='h-4 w-4 text-gray-400' />
            </Link>
          </div>
        </div>

        {/* Global settings */}
        <div className='card-box'>
          <h2 className='mb-4 text-lg font-medium'>Global settings</h2>

          <div className='space-y-4'>
            <label className='flex items-start gap-3'>
              <Checkbox />
              <div>
                <div className=''>Include sales tax in product price and shipping rate</div>
                <div className='text-paragraph'>
                  Assumes a 10% tax rate, which is adjusted to local tax rates in markets with{' '}
                  <Link href='#' className='text-primary hover:underline'>
                    dynamic tax inclusion
                  </Link>
                </div>
              </div>
            </label>

            <label className='flex items-start gap-3'>
              <Checkbox />
              <div>
                <div className=''>Charge sales tax on shipping</div>
                <div className='text-paragraph'>
                  Automatically calculated for Canada, European Union, and United States
                </div>
              </div>
            </label>

            <label className='flex items-start gap-3'>
              <Checkbox />
              <div>
                <div className=''>Charge VAT on digital goods</div>
                <div className='text-paragraph'>
                  Creates a collection of digital goods that will be{' '}
                  <Link href='#' className='text-primary hover:underline'>
                    charged VAT
                  </Link>{' '}
                  at checkout (for European customers)
                </div>
              </div>
            </label>
          </div>

          <div className='mt-6 text-center'>
            <span className='text-paragraph'>
              Learn more about{' '}
              <Link href='#' className='text-primary hover:underline'>
                sales tax
              </Link>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
