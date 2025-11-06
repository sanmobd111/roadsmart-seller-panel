import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  AlertCircle,
  ChevronRight,
  FileText,
  Globe2,
  Info,
  MapPinned,
  MoreHorizontal,
  Package,
  PlusCircle,
  TruckElectric,
} from 'lucide-react';
import Link from 'next/link';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export default function page() {
  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title='Shipping' />
      <div className='card-box p-6'>
        <div className='mb-2 flex items-center gap-2'>
          <h2 className='text-lg font-medium'>Shipping</h2>
          <Info className='h-4 w-4 text-gray-400' />
        </div>
        <p className='text-paragraph mb-6 text-sm'>Manage where you ship and how much you charge</p>

        <div className='rounded-lg border'>
          <div className='flex flex-wrap items-center justify-between gap-3 border-b p-4'>
            <div className='flex-1'>
              <h3 className='font-medium'>General shipping rates</h3>
              <div className='text-paragraph mt-1 flex items-center text-sm'>
                <Package className='mr-1 h-4 w-4' />
                <span>All products</span>
              </div>
            </div>
            <div className='flex flex-1 items-center justify-between gap-3'>
              <div>
                <div>
                  <h3 className='font-medium'>Rates for</h3>
                </div>
                <div className='mr-4 flex items-center gap-3'>
                  <div className='flex items-center gap-2'>
                    <MapPinned className='!h-3.5 !w-3.5' />
                    <span className='text-paragraph text-sm'>2 locations</span>
                  </div>
                  <ChevronRight className='h-4 w-4 text-gray-400' />
                  <div className='flex items-center gap-2'>
                    <Globe2 className='!h-3.5 !w-3.5' />
                    <span className='text-paragraph mr-2 text-sm'>2 zones</span>
                  </div>
                </div>
              </div>{' '}
              <ChevronRight className='h-5 w-5 text-gray-400' />
            </div>
          </div>

          <div className='p-4'>
            <Link
              href='/dashboard/settings/shipping/general-profile'
              className='text-primary text-sm hover:underline'
            >
              Create a custom profile
            </Link>
            <span className='text-paragraph text-sm'>
              {' '}
              to set different rates or restrict destinations for specific products
            </span>
          </div>
        </div>

        <div className='mt-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='font-medium'>Split shipping</p>
              <p className='text-paragraph mt-1 text-sm'>
                Show products from different profiles or locations as separate shipments in
                checkout.
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className='mt-2'>
            <Link href='#' className='text-primary text-sm hover:underline'>
              Manage
            </Link>
          </div>
        </div>
      </div>
      <div className='card-box p-6'>
        <div className='flex items-center justify-between'>
          <div>
            <div className='mb-2 flex items-center gap-2'>
              <h2 className='text-lg font-medium'>Shipping labels</h2>
              <Info className='h-4 w-4 text-gray-400' />
            </div>
            <p className='text-paragraph text-sm'>
              Buy labels with the lowest rates. Add the carriers you prefer to ship with.
            </p>
          </div>
          <Button variant='outline'>Calculate rates</Button>
        </div>
      </div>
      <div className='card-box p-6'>
        <div className='mb-2 flex items-center gap-2'>
          <h2 className='text-lg font-medium'>Expected delivery dates</h2>
          <Info className='h-4 w-4 text-gray-400' />
        </div>

        <div className='mt-4 rounded-lg border'>
          <div className='flex items-center justify-between border-b p-4'>
            <div>
              <h3 className='font-medium'>Shop Promise</h3>
              <p className='text-paragraph mt-1 text-sm'>
                Show automated delivery dates for eligible orders and increase conversion
              </p>
            </div>
            <div className='flex items-center'>
              <span className='mr-2 rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-700'>
                Off
              </span>
              <ChevronRight className='h-5 w-5 text-gray-400' />
            </div>
          </div>

          <div className='flex items-center justify-between p-4'>
            <div>
              <h3 className='font-medium'>Manual delivery dates</h3>
              <p className='text-paragraph mt-1 text-sm'>
                Show delivery dates for orders without the Shop Promise badge and guarantee
              </p>
            </div>
            <div className='flex items-center'>
              <span className='mr-2 rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-700'>
                Off
              </span>
              <ChevronRight className='h-5 w-5 text-gray-400' />
            </div>
          </div>
        </div>
      </div>
      <div className='card-box p-6'>
        <div className='mb-2 flex items-center gap-2'>
          <h2 className='text-lg font-medium'>Order routing</h2>
          <Info className='h-4 w-4 text-gray-400' />
        </div>
        <p className='text-paragraph mb-4 text-sm'>
          Manage how locations are assigned to new orders
        </p>

        <Link
          href='/dashboard/settings/shipping/order-routing'
          className='flex items-center justify-between rounded-lg border p-4 hover:bg-gray-50 dark:hover:bg-gray-800'
        >
          <span className='font-medium'>3 routing rules active</span>
          <ChevronRight className='h-5 w-5 text-gray-400' />
        </Link>
      </div>
      <div className='card-box p-6'>
        <div className='flex items-center justify-between'>
          <div>
            <div className='mb-2 flex items-center gap-2'>
              <h2 className='text-lg font-medium'>Local delivery</h2>
              <Info className='h-4 w-4 text-gray-400' />
            </div>
            <p className='text-paragraph text-sm'>
              Deliver orders to customers directly from your locations
            </p>
          </div>
          <Link href='/dashboard/settings/shipping/local-delivery'>
            <Button variant='outline'>Set up</Button>
          </Link>
        </div>
      </div>
      <div className='card-box p-6'>
        <div className='flex items-center justify-between'>
          <div>
            <div className='mb-2 flex items-center gap-2'>
              <h2 className='text-lg font-medium'>Pickup in store</h2>
              <Info className='h-4 w-4 text-gray-400' />
            </div>
            <p className='text-paragraph text-sm'>
              Let customers pick up their orders at your locations
            </p>
          </div>
          <Link href='/dashboard/settings/shipping/pickup-in-store'>
            <Button variant='outline'>Set up</Button>
          </Link>
        </div>
      </div>
      <div className='card-box p-6'>
        <h2 className='mb-2 text-lg font-medium'>Delivery customizations</h2>
        <p className='text-paragraph mb-4 text-sm'>
          Customizations control how delivery options appear to buyers at checkout. You can hide,
          reorder, and rename delivery options.
        </p>

        <Button variant='outline' className='flex w-full items-center justify-center'>
          <PlusCircle className='mr-2 h-4 w-4' />
          Add delivery customization
        </Button>
      </div>
      <div className='card-box p-6'>
        <div className='mb-4 flex items-center gap-2'>
          <h2 className='text-lg font-medium'>Saved packages</h2>
          <Info className='h-4 w-4 text-gray-400' />
        </div>

        <div className='mb-4 rounded-lg border'>
          <div className='flex items-center justify-between p-4'>
            <div className='flex items-center'>
              <Package className='mr-3 h-5 w-5 text-gray-400' />
              <div>
                <p className='font-medium'>Sample box</p>
                <p className='text-paragraph text-sm'>22 × 13.7 × 4.2 cm, 0 kg</p>
              </div>
            </div>
            <div className='flex items-center'>
              <span className='text-paragraph mr-2 rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800'>
                Default package
              </span>
              <button>
                <MoreHorizontal className='h-5 w-5 text-gray-400' />
              </button>
            </div>
          </div>

          <div className='bg-primary/5 flex items-start border-t p-4'>
            <AlertCircle className='text-primary mt-0.5 mr-2 h-5 w-5 flex-shrink-0' />
            <p className='text-paragraph text-primary text-sm'>
              Used to calculate shipping rates at checkout and pre-selected when buying labels
            </p>
          </div>
        </div>

        <Button variant='outline' className='flex w-full items-center justify-center'>
          <PlusCircle className='mr-2 h-4 w-4' />
          Add package
        </Button>
      </div>
      <div className='card-box p-6'>
        <h2 className='mb-2 text-lg font-medium'>
          Enable third-party calculated rates at checkout
        </h2>
        <p className='text-paragraph mb-4 text-sm'>
          Connect your existing shipping carrier account to use your own rates
        </p>

        <div className='flex items-center justify-between'>
          <div className='flex gap-2'>
            <Button variant='outline' size='sm'>
              Upgrade your plan
            </Button>
            <Button variant='outline' size='sm'>
              Learn more
            </Button>
          </div>
          <div className='relative h-16 w-24'>
            <TruckElectric className='text-primary h-8 w-8' />
          </div>
        </div>
      </div>
      <div className='card-box p-6'>
        <h2 className='mb-4 text-lg font-medium'>Packing slips</h2>

        <Link href='/dashboard/settings/shipping/packing-slip-template'>
          <button className='flex w-full items-center justify-between rounded-lg border p-4 hover:bg-gray-50 dark:hover:bg-gray-700'>
            <div className='flex items-center'>
              <FileText className='mr-3 h-5 w-5 text-gray-400' />
              <span className='font-medium'>Packing slip template</span>
            </div>
            <ChevronRight className='h-5 w-5 text-gray-400' />
          </button>
        </Link>
      </div>
      <div className='card-box p-6'>
        <div className='mb-2 flex items-center gap-2'>
          <h2 className='text-lg font-medium'>Custom order fulfillment</h2>
          <Info className='h-4 w-4 text-gray-400' />
        </div>
        <p className='text-paragraph mb-4 text-sm'>
          Add an email for a custom fulfillment service that fulfills orders for you
        </p>

        <Button variant='outline' className='flex w-full items-center justify-center'>
          <PlusCircle className='mr-2 h-4 w-4' />
          Add fulfillment service
        </Button>
      </div>
    </div>
  );
}
