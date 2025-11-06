'use client';

import { useState } from 'react';
import { Info, ArrowLeftRight, PackageOpen, DollarSign, Link } from 'lucide-react';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export default function Page() {
  const [showLoginLinks, setShowLoginLinks] = useState(false);
  const [accountType, setAccountType] = useState('recommended');
  const [selfServeReturns, setSelfServeReturns] = useState(false);
  const [storeCredit, setStoreCredit] = useState(true);

  return (
    <>
      <BasicDashboardHeader title='Customer accounts' />

      {/* Login links section */}
      <div className='card-box mb-6'>
        <div className='mb-2 flex items-center'>
          <h2 className='text-lg font-medium'>Login links</h2>
          <Info className='ml-2 h-4 w-4 text-gray-400' />
        </div>

        <div className='flex items-center justify-between py-4'>
          <div>
            <div className='flex items-center'>
              <ArrowLeftRight className='mr-3 h-5 w-5 text-gray-500' />
              <span className='font-medium'>Show login links</span>
            </div>
            <p className='text-paragraph ml-8'>
              Show login links in the header of online store and at checkout
            </p>
          </div>
          <label className='relative inline-flex cursor-pointer items-center'>
            <input
              type='checkbox'
              className='peer sr-only'
              checked={showLoginLinks}
              onChange={() => setShowLoginLinks(!showLoginLinks)}
            />
            <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-primary peer-focus:outline-none after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
          </label>
        </div>

        {/* Account version selection */}
        <div className='mt-4'>
          <p className='mb-2'>Choose which version of customer accounts to link to</p>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div
              className={`cursor-pointer rounded-md border p-4 ${accountType === 'recommended' ? 'border-primary' : 'border-gray-200'}`}
              onClick={() => setAccountType('recommended')}
            >
              <div className='mb-2 flex items-center'>
                <div
                  className={`h-5 w-5 rounded-full border ${accountType === 'recommended' ? 'border-4 border-primary' : 'border border-gray-300'} mr-2`}
                ></div>
                <span className='font-medium'>Customer accounts</span>
                <span className='ml-2 rounded bg-primary/5 px-2 py-0.5 text-xs text-primary'>
                  Recommended
                </span>
              </div>
              <p className='text-paragraph ml-7'>
                Customers log in with a one-time code sent to their email (no passwords)
              </p>
            </div>

            <div
              className={`cursor-pointer rounded-md border p-4 ${accountType === 'legacy' ? 'border-primary' : 'border-gray-200'}`}
              onClick={() => setAccountType('legacy')}
            >
              <div className='mb-2 flex items-center'>
                <div
                  className={`h-5 w-5 rounded-full border ${accountType === 'legacy' ? 'border-4 border-primary' : 'border border-gray-300'} mr-2`}
                ></div>
                <span className='font-medium'>Legacy</span>
              </div>
              <p className='text-paragraph ml-7'>
                Customers create an account and log in with email and password
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer accounts configuration section */}
      <div className='card-box'>
        <div className='mb-4 flex items-center'>
          <h2 className='text-lg font-medium'>Customer accounts</h2>
          <Info className='ml-2 h-4 w-4 text-gray-400' />
        </div>

        <div className='mb-4 border-b pb-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center'>
              <div className='mr-3 flex h-5 w-5 items-center justify-center'>
                <svg
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M10.325 4.317C10.751 2.561 13.249 2.561 13.675 4.317C13.7389 4.5808 13.8642 4.82578 14.0407 5.032C14.2172 5.23822 14.4399 5.39985 14.6907 5.50375C14.9414 5.60764 15.2132 5.65085 15.4838 5.62987C15.7544 5.60889 16.0162 5.5243 16.248 5.383C17.791 4.443 19.558 6.209 18.618 7.753C18.4769 7.98466 18.3924 8.24634 18.3715 8.51677C18.3506 8.78721 18.3938 9.05877 18.4975 9.30938C18.6013 9.55999 18.7627 9.78258 18.9687 9.95905C19.1747 10.1355 19.4194 10.2609 19.683 10.325C21.439 10.751 21.439 13.249 19.683 13.675C19.4192 13.7389 19.1742 13.8642 18.968 14.0407C18.7618 14.2172 18.6001 14.4399 18.4963 14.6907C18.3924 14.9414 18.3491 15.2132 18.3701 15.4838C18.3911 15.7544 18.4757 16.0162 18.617 16.248C19.557 17.791 17.791 19.558 16.247 18.618C16.0153 18.4769 15.7537 18.3924 15.4832 18.3715C15.2128 18.3506 14.9412 18.3938 14.6906 18.4975C14.44 18.6013 14.2174 18.7627 14.0409 18.9687C13.8645 19.1747 13.7391 19.4194 13.675 19.683C13.249 21.439 10.751 21.439 10.325 19.683C10.2611 19.4192 10.1358 19.1742 9.95929 18.968C9.7828 18.7618 9.56011 18.6001 9.30935 18.4963C9.05859 18.3924 8.78683 18.3491 8.51621 18.3701C8.24559 18.3911 7.98375 18.4757 7.752 18.617C6.209 19.557 4.442 17.791 5.382 16.247C5.5231 16.0153 5.60755 15.7537 5.62848 15.4832C5.64942 15.2128 5.60624 14.9412 5.50247 14.6906C5.3987 14.44 5.23726 14.2174 5.03127 14.0409C4.82529 13.8645 4.58056 13.7391 4.317 13.675C2.561 13.249 2.561 10.751 4.317 10.325C4.5808 10.2611 4.82578 10.1358 5.032 9.95929C5.23822 9.7828 5.39985 9.56011 5.50375 9.30935C5.60764 9.05859 5.65085 8.78683 5.62987 8.51621C5.60889 8.24559 5.5243 7.98375 5.383 7.752C4.443 6.209 6.209 4.442 7.753 5.382C8.753 5.99 10.049 5.452 10.325 4.317Z'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </div>
              <div>
                <p className='font-medium'>Configurations</p>
                <p className='text-paragraph'>
                  Configure apps, branding, and features for checkout and customer accounts
                </p>
              </div>
            </div>
            <button className='rounded border border-gray-300 px-4 py-2 text-sm font-medium'>
              Customize
            </button>
          </div>
        </div>

        {/* Self-serve returns */}
        <div className='mb-4 border-b pb-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center'>
              <PackageOpen className='mr-3 h-5 w-5 text-gray-500' />
              <div>
                <p className='font-medium'>Self-serve returns</p>
                <p className='text-paragraph'>
                  Allow customers to request and manage returns. Customize what your customers can
                  return with{' '}
                  <a href='#' className='text-blue-600 hover:underline'>
                    return rules
                  </a>
                </p>
              </div>
            </div>
            <label className='relative inline-flex cursor-pointer items-center'>
              <input
                type='checkbox'
                className='peer sr-only'
                checked={selfServeReturns}
                onChange={() => setSelfServeReturns(!selfServeReturns)}
              />
              <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-primary peer-focus:outline-none after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
            </label>
          </div>
        </div>

        {/* Store credit */}
        <div className='mb-4 border-b pb-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center'>
              <DollarSign className='mr-3 h-5 w-5 text-gray-500' />
              <div>
                <p className='font-medium'>Store credit</p>
                <p className='text-paragraph'>Allow customers to see and spend store credit</p>
              </div>
            </div>
            <label className='relative inline-flex cursor-pointer items-center'>
              <input
                type='checkbox'
                className='peer sr-only'
                checked={storeCredit}
                onChange={() => setStoreCredit(!storeCredit)}
              />
              <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-primary peer-focus:outline-none after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
            </label>
          </div>
        </div>

        {/* URL */}
        <div>
          <div className='flex items-center justify-between'>
            <div className='flex items-center'>
              <Link className='mr-3 h-5 w-5 text-gray-500' />
              <div>
                <p className='font-medium'>URL</p>
                <p className='text-paragraph'>
                  Use this URL anywhere you'd like customers to access customer accounts
                </p>
              </div>
            </div>
            <button className='rounded border border-gray-300 px-4 py-2 text-sm font-medium'>
              Manage
            </button>
          </div>
          <div className='mt-2 rounded bg-gray-100 dark:bg-gray-700 p-3 text-sm text-paragraph'>
            https://shopify.com/9154740254/account
          </div>
        </div>
      </div>
    </>
  );
}
