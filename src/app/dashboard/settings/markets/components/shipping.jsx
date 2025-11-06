'use client';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Button } from '@/components/ui/button';

export default function ShippingPage({ marketName }) {
  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title='Markets' backBtn />
      <div className='flex items-center gap-3'>
        <h2 className='text-heading text-xl font-semibold'>Shipping</h2>
      </div>

      {/* Market Header */}
      <div className='card-box rounded-lg p-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='h-8 w-8 overflow-hidden rounded'>
              <div className='flex h-full w-full items-center justify-center bg-green-600'>
                <span className='text-xs font-bold text-white'>ZM</span>
              </div>
            </div>
            <span className='text-paragraph font-medium'>{marketName}</span>
          </div>
          <span className='text-paragraph text-sm'>3 rates</span>
        </div>
        <div className='border-input mt-4 border-t pt-4'>
          <div className='flex items-center justify-between'>
            <h2 className='text-paragraph font-medium'>General Profile</h2>
            <Button variant='link' className='text-primary p-0'>
              Manage in shipping
            </Button>
          </div>

          {/* Shipping from Lusaka Province */}
          <div className='mt-4 space-y-4 rounded-lg border p-6'>
            <div>
              <h3 className='text-paragraph mb-2 font-medium'>Shipping from</h3>
              <p className='text-paragraph text-sm'>Lusaka Province</p>
            </div>

            <div className='space-y-4'>
              <div className='flex items-center justify-between py-3'>
                <div>
                  <h4 className='text-paragraph font-medium'>Next day shipping</h4>
                  <p className='text-paragraph text-sm'>ZK 100.00 - ZK 1,000.00</p>
                </div>
                <span className='text-paragraph font-medium'>ZK 500.00 ZMW</span>
              </div>

              <div className='flex items-center justify-between py-3'>
                <div>
                  <h4 className='text-paragraph font-medium'>Same day Shipping</h4>
                </div>
                <span className='text-paragraph font-medium'>Free</span>
              </div>
            </div>
          </div>

          {/* Shipping from Ndola Store */}
          <div className='mt-6 space-y-4 rounded-lg border p-6'>
            <div>
              <h3 className='text-paragraph mb-2 font-medium'>Shipping from</h3>
              <p className='text-paragraph text-sm'>Ndola Store</p>
            </div>

            <div className='flex items-center justify-between py-3'>
              <div>
                <h4 className='text-paragraph font-medium'>Ndola Horizon</h4>
              </div>
              <span className='text-paragraph font-medium'>ZK 25.00 ZMW</span>
            </div>
          </div>
        </div>
      </div>

      {/* General Profile */}
    </div>
  );
}
