import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Info, MapPinned } from 'lucide-react';
import Link from 'next/link';
const locations = [
  {
    name: 'Lusaka Province',
    address: 'Lusaka Province, 10101 Lusaka, Zambia',
    deliveryAvailable: false,
  },
  {
    name: 'Ndola Store',
    address: 'Northrise, 10101 Ndola, Zambia',
    deliveryAvailable: false,
  },
];
export default function page() {
  return (
    <>
      <BasicDashboardHeader title='Pickup in-store' backBtn />

      <div className='card-box mb-6'>
        <h2 className='mb-4 text-base font-medium text-gray-700'>Your locations</h2>

        <div className='mb-4 flex items-start gap-2 rounded-md bg-blue-50 p-3 dark:bg-gray-800'>
          <Info className='text-primary mt-0.5' size={18} />
          <p className='text-paragraph'>
            You can now offer pickup even when items are not available at the pickup location.
            Select a location to set up store transfers or{' '}
            <Link href='#' className='text-primary underline'>
              learn more
            </Link>
            .
          </p>
        </div>

        <div className='border-input rounded-xl border p-2'>
          {locations.map((location, index) => (
            <Link
              href={`/dashboard/settings/shipping/pickup-in-store/${location.name.toLowerCase().replace(/\s+/g, '-')}`}
              key={index}
            >
              <div
                key={index}
                className='flex flex-wrap items-center justify-between rounded-lg p-3 hover:bg-gray-100 dark:hover:bg-gray-700'
              >
                <div className='flex items-center gap-3'>
                  <MapPinned className='text-gray-400' size={20} />
                  <div>
                    <h3 className='font-medium'>{location.name}</h3>
                    <p className='text-paragraph text-gray-500'>{location.address}</p>
                  </div>
                </div>
                <span className='text-paragraph rounded bg-gray-100 px-3 py-1 text-gray-500 dark:bg-gray-700'>
                  {location.deliveryAvailable ? 'Offers delivery' : "Doesn't offer delivery"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className='text-center'>
        <a href='#' className='text-paragraph text-primary hover:text-blue-700'>
          Learn more about in-store pickup
        </a>
      </div>
    </>
  );
}
