import { X } from 'lucide-react';
import Link from 'next/link';

export default function AddZoneModal() {
  return (
    <div className='card-box'>
      <div className='mb-4'>
        <label htmlFor='zone-name' className='text-paragraph mb-1 block text-gray-600'>
          Zone name
        </label>
        <div className='relative'>
          <input
            type='text'
            id='zone-name'
            className='w-full rounded-md border border-gray-300 px-3 py-2'
            value='Local Delivery'
          />
          <span className='text-paragraph absolute top-2 right-3 text-gray-400'>14/50</span>
        </div>
      </div>

      <div className='mb-4'>
        <label htmlFor='delivery-radius' className='text-paragraph mb-1 block text-gray-600'>
          Delivery radius up to
        </label>
        <div className='flex'>
          <input
            type='text'
            id='delivery-radius'
            className='w-full rounded-l-md border border-gray-300 px-3 py-2'
            value='10'
          />
          <span className='rounded-r-md border border-l-0 border-gray-300 bg-gray-50 dark:bg-gray-700 px-3 py-2 text-paragraph'>
            km
          </span>
        </div>
      </div>

      <div className='mb-4 grid grid-cols-2 gap-4'>
        <div>
          <label htmlFor='min-order-price' className='text-paragraph mb-1 block text-gray-600'>
            Minimum order price
          </label>
          <div className='flex'>
            <span className='rounded-l-md border border-r-0 border-gray-300 bg-gray-50 dark:bg-gray-700 px-3 py-2 text-paragraph'>
              ZK
            </span>
            <input
              type='text'
              id='min-order-price'
              className='w-full rounded-r-md border border-gray-300 px-3 py-2'
              value='0.00'
            />
          </div>
        </div>
        <div>
          <label htmlFor='delivery-price' className='text-paragraph mb-1 block text-gray-600'>
            Delivery price
          </label>
          <div className='flex'>
            <span className='rounded-l-md border border-r-0 border-gray-300 bg-gray-50 dark:bg-gray-700 px-3 py-2 text-paragraph'>
              ZK
            </span>
            <input
              type='text'
              id='delivery-price'
              className='w-full rounded-r-md border border-gray-300 px-3 py-2'
              value='Conditional'
              disabled
            />
            <span className='ml-2 flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800'>
              Free
            </span>
          </div>
        </div>
      </div>

      <div className='mb-4'>
        <button className='text-paragraph text-primaryhover:underline'>
          Remove conditional pricing
        </button>
      </div>

      <div className='mb-4 grid grid-cols-2 gap-4'>
        <div>
          <label htmlFor='orders-from' className='text-paragraph mb-1 block text-gray-600'>
            Orders from ZK 0.00 up to
          </label>
          <div className='flex'>
            <span className='rounded-l-md border border-r-0 border-gray-300 bg-gray-50 dark:bg-gray-700 px-3 py-2 text-paragraph'>
              ZK
            </span>
            <input
              type='text'
              id='orders-from'
              className='w-full rounded-r-md border border-gray-300 px-3 py-2'
              value='No limit'
            />
          </div>
        </div>
        <div>
          <label htmlFor='delivery-price-2' className='text-paragraph mb-1 block text-gray-600'>
            Delivery price
          </label>
          <div className='flex'>
            <span className='rounded-l-md border border-r-0 border-gray-300 bg-gray-50 dark:bg-gray-700 px-3 py-2 text-paragraph'>
              ZK
            </span>
            <input
              type='text'
              id='delivery-price-2'
              className='w-full rounded-r-md border border-gray-300 px-3 py-2'
              value='0.00'
            />
            <span className='ml-2 flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800'>
              Free
            </span>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor='delivery-info' className='text-paragraph mb-1 block text-gray-600'>
          Delivery information
        </label>
        <div className='relative'>
          <textarea
            id='delivery-info'
            className='h-24 w-full rounded-md border border-gray-300 px-3 py-2'
          ></textarea>
          <span className='text-paragraph absolute right-3 bottom-2 text-gray-400'>0/255</span>
        </div>
        <p className='text-paragraph mt-1 text-paragraph'>
          This message will appear at checkout and in the{' '}
          <Link href='#' className='text-primary hover:underline'>
            order confirmation notification
          </Link>
        </p>
      </div>
    </div>
  );
}
