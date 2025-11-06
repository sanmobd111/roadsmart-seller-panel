'use client';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';

export default function LanguagesDomainsPage({ marketName }) {
  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title='Markets' backBtn />
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <div>
            <h1 className='text-xl font-semibold '>Languages and domains</h1>
            <p className='text-paragraph text-sm'>{marketName}</p>
          </div>
        </div>
        <Button variant='outline'>Manage domains</Button>
      </div>

      {/* Domain Section */}
      <div className='card-box rounded-lg p-6'>
        <div className='mb-4 flex items-center gap-3'>
          <Globe className='h-5 w-5 text-gray-600' />
          <span className='font-medium '>1ezbyi-bp.myshopify.com</span>
          <span className='rounded bg-primary/5 px-2 py-1 text-xs text-primary'>
            Primary domain
          </span>
        </div>

        <div className='grid grid-cols-2 gap-8'>
          <div>
            <h3 className='mb-2 font-medium '>Language</h3>
            <div className='flex items-center gap-2'>
              <span className=''>English</span>
              <span className='rounded bg-gray-100 px-2 py-1 text-xs text-gray-600'>Default</span>
            </div>
          </div>
          <div>
            <h3 className='mb-2 font-medium '>URL</h3>
            <span className=''>1ezbyi-bp.myshopify.com</span>
          </div>
        </div>
      </div>

      {/* Shopify Translate & Adapt */}
      <div className='card-box rounded-lg p-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-primary'>
              <Globe className='h-6 w-6 text-white' />
            </div>
            <div>
              <h3 className='font-medium '>Shopify Translate & Adapt</h3>
              <div className='mt-1 flex items-center gap-2'>
                <span className='text-sm '>4.5</span>
                <div className='flex'>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className='text-yellow-400'>
                      ★
                    </span>
                  ))}
                </div>
                <span className='text-paragraph text-sm'>Free</span>
              </div>
              <p className='text-paragraph mt-1 text-sm'>
                Translate your store and cater to global audiences
              </p>
            </div>
          </div>
          <Button variant='outline'>Install</Button>
        </div>
      </div>

      <p className='text-paragraph text-sm'>
        Manage the languages you offer to your customers in{' '}
        <button className='text-primary underline'>store languages</button>.
      </p>
    </div>
  );
}
