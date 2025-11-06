import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Checkbox } from '@/components/ui/checkbox';
import { Select2Item, Select2 } from '@/components/ui/select2';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, MapPin, ChevronDown, Dot } from 'lucide-react';
import Link from 'next/link';

const options = [
  {
    id: 1,
    label: 'Usually ready in 1 hour',
  },
  {
    id: 2,
    label: 'Usually ready in 2 hour',
  },
  {
    id: 3,
    label: 'Usually ready in 4 hour',
  },
  {
    id: 4,
    label: 'Usually ready in 24 hour',
  },
  {
    id: 5,
    label: 'Usually ready in 2-4 days',
  },
  {
    id: 5,
    label: 'Usually ready in 5+ days',
  },
];

export default function InStorePickupSettings() {
  return (
    <>
      <BasicDashboardHeader title='In-store pickup for Lusaka Province' backBtn />
      <div className='card-box mb-6'>
        <div className='mb-4 flex items-center justify-between'>
          <div>
            <h2 className='text-heading mb-1 font-medium'>Location status</h2>
            <p className='text-paragraph text-paragraph'>
              Let customers pick up orders directly at this location
            </p>
          </div>
          <Switch />
        </div>

        <div className='mb-4 rounded-md border border-gray-200 p-4'>
          <div className='flex gap-3'>
            <MapPin className='text-paragraph' size={20} />
            <div>
              <h3 className='font-medium'>Lusaka Province</h3>
              <p className='text-paragraph text-paragraph'>Lusaka Province, 10101 Lusaka, Zambia</p>
            </div>
          </div>
        </div>
      </div>

      <div className='card-box mb-6'>
        <h2 className='text-heading mb-2 font-semibold'>Expected pickup date</h2>
        <p className='text-paragraph text-paragraph mb-4'>
          Choose order processing time shown to customers at storefront and checkout
        </p>

        <Select2 value='Usually ready in 1 hour'>
          {options?.map((item) => (
            <Select2Item key={item?.id} value={item?.label}>
              {item?.label}
            </Select2Item>
          ))}
        </Select2>
      </div>

      <div className='card-box mb-6'>
        <h2 className='text-heading mb-2 font-semibold'>Store transfers</h2>
        <p className='text-paragraph text-paragraph mb-4'>
          Transfer inventory from the selected locations to Lusaka Province when it's out of stock
        </p>

        <div className='mb-4 flex items-center gap-2'>
          <Checkbox />
          <label htmlFor='showing-location' className='text-paragraph text-heading'>
            Showing 1 location
          </label>
        </div>

        <div className='mb-4 rounded-md border border-gray-200 p-4'>
          <div className='flex items-center gap-3'>
            <Checkbox />
            <div>
              <h3 className='font-medium'>Ndola Store</h3>
              <p className='text-paragraph text-paragraph'>Northrise, 10101 Ndola, Zambia</p>
            </div>
          </div>
        </div>

        <p className='text-paragraph text-paragraph mb-4'>
          The closest location with stock will be chosen
        </p>

        <div className='mb-4 flex items-center gap-2'>
          <Checkbox />
          <label htmlFor='different-processing' className='text-heading'>
            Set a different processing time at checkout when a store transfer is needed
          </label>
        </div>

        <Select2 value='Usually ready in 1 hour'>
          {options?.map((item) => (
            <Select2Item key={item?.id} value={item?.label}>
              {item?.label}
            </Select2Item>
          ))}
        </Select2>
      </div>

      <div className='card-box mb-6'>
        <h2 className='text-heading mb-2 font-semibold'>Ready for pickup notification</h2>
        <p className='text-paragraph text-paragraph mb-4'>
          This message will be sent when the order is marked as ready for pickup
        </p>

        <div className='relative mb-4'>
          <textarea
            className='h-24 w-full rounded-md border border-gray-300 px-3 py-2'
            defaultValue='Bring your confirmation email when you come to collect your order.'
          ></textarea>
          <span className='text-paragraph text-paragraph absolute right-3 bottom-2'>66/255</span>
        </div>
      </div>

      <div className='card-box mb-6'>
        <h2 className='text-heading mb-4 text-base font-semibold'>Checkout preview</h2>

        <div className='rounded-md bg-gray-50 dark:bg-gray-700 p-4'>
          <div className='flex items-center justify-between rounded-md border border-gray-200 p-3'>
            <div className='flex items-center gap-3'>
              <div className='flex h-6 w-6 items-center justify-center rounded-full bg-gray-800 text-xs text-white'>
                <Dot />
              </div>
              <div>
                <h3 className='font-medium'>Lusaka Province</h3>
                <p className='text-paragraph text-paragraph'>
                  Lusaka Province, 10101 Lusaka, Zambia
                </p>
              </div>
            </div>
            <div className='text-right'>
              <p className='font-medium text-green-600'>FREE</p>
              <p className='text-paragraph text-paragraph'>Usually ready in 24 hours</p>
            </div>
          </div>
        </div>

        <p className='text-paragraph text-paragraph mt-4'>
          Location name and address shown at checkout are set in{' '}
          <a href='#' className='text-primary'>
            location settings
          </a>
        </p>
      </div>

      <div className='text-center'>
        <Link href='#' className='text-paragraph text-primary hover:underline'>
          Learn more about <span className='text-primary'>in-store pickup</span>
        </Link>
      </div>
    </>
  );
}
