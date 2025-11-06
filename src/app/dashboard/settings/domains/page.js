import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Globe } from 'lucide-react';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export default function page() {
  return (
    <>
      <BasicDashboardHeader title={'Domains'} />
      <>
        {/* Buy or connect domain */}
        <div className='card-box mb-6'>
          <div className='flex items-start justify-between'>
            <div className='flex-1'>
              <h2 className='mb-2 text-lg font-medium '>Buy or connect a domain</h2>
              <p className='text-paragraph mb-4 max-w-2xl'>
                Secure the perfect domain for your store that customers can trust and find easily.
                Buy a new domain from Shopify, or connect a domain you already purchased from a
                third-party like Google Domains or GoDaddy.
              </p>

              <div className='flex gap-3'>
                <Button>Buy new domain</Button>
                <Button variant='outline'>Connect existing domain</Button>
              </div>
            </div>

            <div className='ml-6'>
              <div className='flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100'>
                <Globe className='h-8 w-8 text-gray-600' />
              </div>
            </div>
          </div>
        </div>

        {/* Search domains */}
        <div className='card-box'>
          <div className='relative mb-6'>
            <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
            <Input placeholder='Search domains' className='pl-10' />
          </div>

          {/* Domain list */}
          <div className='space-y-4'>
            <div className='flex items-center justify-between border-b border-gray-200 py-4'>
              <div className='flex items-center gap-3'>
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-gray-200'>
                  <Globe className='h-4 w-4 text-gray-600' />
                </div>
                <div>
                  <h4 className='font-medium '>1ezbyi-bp.myshopify.com</h4>
                  <p className='text-paragraph'>Primary for Online Store</p>
                </div>
              </div>
              <div className='text-right'>
                <span className='text-paragraph'>Online Store</span>
              </div>
            </div>

            <div className='py-2'>
              <Button variant='link' className='p-0 text-primary'>
                Change to a new myshopify.com domain
              </Button>
            </div>
          </div>
        </div>
      </>
    </>
  );
}
