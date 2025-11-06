import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Button } from '@/components/ui/button';
import { Info } from 'lucide-react';
import FulfillmentLocations from '../components/fulfillment-locations';
import ProductsList from '../components/product-list';

export default function GeneralProfilePage() {
  return (
    <>
      <BasicDashboardHeader title='General profile' backBtn />

      <div className='space-y-6'>
        <div className='card-box p-6'>
          <ProductsList />
        </div>

        <div className='card-box p-6'>
          <FulfillmentLocations />
        </div>
        <div className='card-box p-6'>
          <div className=''>
            <div className='mb-2 flex items-start gap-2'>
              <h2 className='text-lg font-medium'>Start shipping to more places</h2>
              <Info className='text-gray-400' size={18} />
            </div>
            <p className='text-paragraph mb-4 text-gray-500'>
              Add countries/regions to a market to start selling and manage localized settings,
              including shipping zones
            </p>
            <Button variant={'outline'} className='px-4 py-2'>
              Go to Markets
            </Button>
            <p className='text-paragraph mt-6 border-t border-gray-200 pt-4 text-gray-500'>
              208 countries/regions not in a market
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
