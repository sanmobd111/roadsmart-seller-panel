import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';

export default function page() {
  return (
    <>
      <BasicDashboardHeader title='Packing slip template' backBtn />
      <div className='card-box'>
        <div className='mb-8 flex items-start justify-between'>
          <h1 className='text-2xl font-bold '>AZURE COMB</h1>
          <div className='text-right'>
            <p className='font-medium'>Order #1001</p>
            <p className='text-paragraph text-gray-500'>December 31, 2024</p>
          </div>
        </div>

        <div className='mb-6 grid grid-cols-2 gap-8'>
          <div>
            <h2 className='mb-2 text-xs font-bold text-gray-500 uppercase'>SHIP TO</h2>
            <p className='text-paragraph'>No shipping address</p>
          </div>
          <div>
            <h2 className='mb-2 text-xs font-bold text-gray-500 uppercase'>BILL TO</h2>
            <p className='text-paragraph'>No billing address</p>
          </div>
        </div>

        <hr className='my-6 border-t border-gray-300' />

        <div className='mb-4 flex items-center justify-between'>
          <h2 className='text-xs font-bold text-gray-500 uppercase'>ITEMS</h2>
          <h2 className='text-xs font-bold text-gray-500 uppercase'>QUANTITY</h2>
        </div>

        <div className='flex items-center justify-between py-4'>
          <p className='text-paragraph'>Break Shoes</p>
          <p className='text-paragraph'>1 of 1</p>
        </div>

        <div className='flex items-center justify-between py-4'>
          <p className='text-paragraph'>Brake Shoes</p>
          <p className='text-paragraph'>1 of 1</p>
        </div>

        <hr className='my-6 border-t border-gray-300' />

        <div className='mb-4 text-center'>
          <p className='text-paragraph'>Thank you for shopping with us!</p>
        </div>

        <div className='text-center'>
          <p className='mb-1 font-medium'>Azure Comb</p>
          <p className='text-paragraph mb-1 text-gray-500'>Lusaka Province, 10101 Lusaka, Zambia</p>
          <p className='text-paragraph mb-1 text-gray-500'>accounts@roadsmartsolutions.com</p>
          <p className='text-paragraph text-gray-500'>1ezbyi-bp.myshopify.com</p>
        </div>
      </div>
    </>
  );
}
