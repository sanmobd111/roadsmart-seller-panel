import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowUpDown, Filter, MapPinned, Search, ShoppingBag, TruckElectric } from 'lucide-react';
import Link from 'next/link';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export default function page() {
  return (
    <>
      <BasicDashboardHeader title={'Locations'} />
      <div className=''>
        {/* All locations section */}
        <div className='card-box mb-6'>
          <div className='mb-4 flex items-center justify-between'>
            <div>
              <h2 className='text-lg font-medium'>All locations</h2>
              <p className='text-paragraph'>
                Using 2 of 10 active locations available on your plan
              </p>
            </div>
            <div className='flex items-center gap-3'>
              <Link href='/dashboard/settings/locations/service-area'>
                <Button>Service Area</Button>
              </Link>
              <Link href='/dashboard/settings/locations/add-location'>
                <Button>Add location</Button>
              </Link>
            </div>
          </div>

          {/* Filter tabs */}
          <div className='mb-4 flex items-center justify-between gap-4'>
            <div className='flex items-center gap-4'>
              <button className='border-border/50 rounded-md border bg-white px-3 py-1 text-sm font-medium dark:bg-gray-800'>
                All
              </button>
              <button className='text-paragraph px-3 py-1 text-sm font-medium'>Active</button>
              <button className='text-paragraph px-3 py-1 text-sm font-medium'>Inactive</button>
            </div>
            {/* Search and filter controls */}
            <div className='mb-4 flex items-center justify-between'>
              <div className='flex gap-2'>
                <Search className='h-4 w-4 cursor-pointer text-gray-400' />
                <Filter className='h-4 w-4 cursor-pointer text-gray-400' />
                <ArrowUpDown className='h-4 w-4 cursor-pointer text-gray-400' />
              </div>
            </div>
          </div>

          {/* Location list */}
          <div className='space-y-4'>
            <div className='flex items-center justify-between border-b border-gray-200 py-3'>
              <div>
                <h3 className='font-medium'>Location</h3>
              </div>
              <div>
                <h3 className='font-medium'>Status</h3>
              </div>
            </div>

            <Link href='/dashboard/settings/locations/lusaka-province' className='block'>
              <div className='flex items-center justify-between rounded-md px-2 py-3 hover:bg-gray-50 dark:hover:bg-gray-800'>
                <div>
                  <h4 className='font-medium'>Lusaka Province</h4>
                  <p className='text-paragraph'>Lusaka Province, Lusaka, Zambia</p>
                </div>
                <Badge className='bg-green-100 text-green-800'>Active</Badge>
              </div>
            </Link>

            <Link href='/location/ndola-store' className='block'>
              <div className='flex items-center justify-between rounded-md px-2 py-3 hover:bg-gray-50 dark:hover:bg-gray-800'>
                <div>
                  <h4 className='font-medium'>Ndola Store</h4>
                  <p className='text-paragraph'>Northrise, Ndola, Zambia</p>
                </div>
                <Badge className='bg-green-100 text-green-800'>Active</Badge>
              </div>
            </Link>
          </div>
        </div>

        {/* Default location section */}
        <div className='card-box mb-6'>
          <h2 className='mb-2 text-lg font-medium'>Default location</h2>
          <p className='text-paragraph mb-4'>
            This location is used by Shopify and apps when no other location is specified
          </p>

          <div className='flex items-center justify-between rounded-lg border p-3'>
            <div className='flex items-center gap-3'>
              <MapPinned />
              <div>
                <h4 className='font-medium'>Lusaka Province</h4>
                <p className='text-paragraph'>Lusaka Province, 10101 Lusaka, Zambia</p>
              </div>
            </div>
            <Select>
              <SelectTrigger className='border-border w-fit rounded-lg border font-medium'>
                <SelectValue placeholder='Change' />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Default Location</SelectLabel>
                  <SelectItem value='Levy'>Levy Mall Centre</SelectItem>
                  <SelectItem value='banana'>Tyre King Chifinga Road</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Point of Sale subscriptions */}
        <div className='card-box mb-6'>
          <div className='mb-2 flex items-center gap-2'>
            <h2 className='text-lg font-medium'>Point of Sale subscriptions</h2>
            <div className='flex h-4 w-4 items-center justify-center rounded-full bg-gray-300'>
              <span className='text-xs text-gray-600'>?</span>
            </div>
          </div>
          <p className='text-paragraph mb-4'>
            Start selling in person from any location with the POS subscription included in your
            Shopify plan
          </p>

          <div className='flex items-center justify-between rounded-lg border p-3'>
            <div className='flex items-center gap-3'>
              <ShoppingBag className='text-primary' />
              <div>
                <h4 className='font-medium'>Point of Sale</h4>
                <p className='text-paragraph'>Installed</p>
              </div>
            </div>
            <Button variant='outline'>Open</Button>
          </div>
        </div>

        {/* Custom fulfillment locations */}
        <div className='card-box'>
          <h2 className='mb-2 text-lg font-medium'>Custom fulfillment locations</h2>
          <p className='text-paragraph mb-4'>
            3rd-party services that manage inventory and fulfill orders.
          </p>

          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <TruckElectric />
              <span className='font-medium'>roadsmart</span>
            </div>
            <Badge variant='outline'>Custom</Badge>
          </div>
        </div>
      </div>
    </>
  );
}
