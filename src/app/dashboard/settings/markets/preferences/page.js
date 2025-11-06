import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Switch } from '@/components/ui/switch';
import { ChevronRight, Info } from 'lucide-react';

export default function page() {
  return (
    <>
      <BasicDashboardHeader title={'Preferences'} backBtn />
      <div className='space-y-6'>
        {/* Automatic redirection */}
        <div className='card-box border-border/50 space-y-6 border'>
          <h2 className='text-heading text-lg font-medium'>Automatic redirection</h2>

          <div className='flex items-center justify-between'>
            <div>
              <h3 className='text-heading font-medium'>Country/region redirection</h3>
              <p className='text-paragraph text-sm'>
                <button className='text-primary underline'>Place visitors</button> in the right
                storefront for their country/region
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className='flex items-center justify-between'>
            <div>
              <h3 className='text-heading font-medium'>Language redirection</h3>
              <p className='text-paragraph text-sm'>
                <button className='text-primary underline'>Switch language</button> to match the
                visitor's browser when translations are available
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>

        {/* Pricing */}
        <div className='card-box border-border/50 space-y-6 border'>
          <h2 className='text-heading text-lg font-medium'>Pricing</h2>

          <div className='flex items-center justify-between rounded-lg border p-4'>
            <div>
              <h3 className='text-heading font-medium'>Local currencies</h3>
              <p className='text-paragraph text-sm'>Let customers pay in their local currency</p>
            </div>
            <ChevronRight className='h-5 w-5 text-gray-400' />
          </div>

          <div className='bg-primary/5 border-primary rounded-lg border p-4'>
            <div className='flex items-start gap-2'>
              <Info className='text-primary mt-0.5 h-4 w-4' />
              <div>
                <p className='text-primary text-sm'>
                  Your payment provider does not support this feature.{' '}
                  <button className='underline'>Learn more.</button>
                </p>
              </div>
            </div>
          </div>

          <div className='flex items-center justify-between'>
            <div>
              <h3 className='text-heading font-medium'>Price rounding</h3>
              <p className='text-paragraph text-sm'>
                <button className='text-primary underline'>Round prices</button> up after currency
                conversion
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className='flex items-center justify-between'>
            <div>
              <h3 className='text-heading font-medium'>Compare-at price hiding</h3>
              <p className='text-paragraph text-sm'>
                Hide compare-at prices for{' '}
                <button className='text-primary underline'>
                  European Economic Area (EEA) customers
                </button>
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </div>
    </>
  );
}
