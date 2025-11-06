import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { ArrowLeft, MapPin, MapPinned } from 'lucide-react';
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
      <BasicDashboardHeader title='Local delivery' backBtn />
      <div className='card-box'>
        <h2 className='mb-4 text-base font-medium'>Your locations</h2>

        <div className='border-input rounded-xl border p-2'>
          {locations.map((location, index) => (
            <Link
              href={`/dashboard/settings/shipping/local-delivery/${location.name.toLowerCase().replace(/\s+/g, '-')}`}
              key={index}
            >
              <div key={index} className='flex flex-wrap items-center justify-between p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg'>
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
    </>
  );
}
