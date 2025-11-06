'use client';

import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect } from 'react';

export function SettingsPaymentMethodAddContent() {
  const [method, setMethod] = React.useState('');
  const [searchBy, setSearchBy] = React.useState('payment_method');
  const [showPaymentMethods, setShowPaymentMethods] = React.useState(false);
  const [filterPaymentMethods, setFilterPaymentMethods] = React.useState(paymentMethods);

  const handleSearch = (e) => {
    const searchValue = e.target.value.toLowerCase();
    setMethod(searchValue);
    let paymentMethodsInside;
    if (searchBy === 'payment_method') paymentMethodsInside = paymentMethods;
    if (searchBy === 'payment_provider') paymentMethodsInside = paymentProviders;
    const filteredMethods = paymentMethodsInside.filter((methodItem) =>
      methodItem.label.toLowerCase().includes(searchValue),
    );
    setFilterPaymentMethods(filteredMethods);
  };

  useEffect(() => {
    if (searchBy === 'payment_method') {
      setFilterPaymentMethods(paymentMethods);
    } else if (searchBy === 'payment_provider') {
      setFilterPaymentMethods(paymentProviders);
    }
  }, [searchBy]);

  return (
    <div className='w-full space-y-8 xl:w-[768px]'>
      <div className='card-box rounded-2xl p-4 px-5'>
        <div className='mb-3 flex flex-wrap items-center gap-2'>
          <Badge
            variant={'ghost'}
            onClick={() => setSearchBy('payment_method')}
            className={`cursor-pointer border-0 ${searchBy === 'payment_method' ? 'bg-gray-100 dark:bg-gray-800' : ''}`}
          >
            Search by payment method
          </Badge>
          <Badge
            variant={'ghost'}
            onClick={() => setSearchBy('payment_provider')}
            className={`cursor-pointer border-0 ${searchBy === 'payment_provider' ? 'bg-gray-100 dark:bg-gray-800' : ''}`}
          >
            Search by provider
          </Badge>
        </div>
        <div className='relative'>
          <Input
            type='search'
            className='pl-10'
            onFocus={() => setShowPaymentMethods(true)}
            // onBlur={() => setShowPaymentMethods(false)}
            placeholder='Search payment methods...'
            value={method}
            onChange={(e) => handleSearch(e)}
          />
          <Search size={18} className='text-paragraph absolute top-1/2 left-3 -translate-y-1/2' />
          {/* payment methods popup  */}
          {showPaymentMethods && (
            <div className='border-border/40 payment-method-box absolute top-12 max-h-96 w-full overflow-y-auto border bg-white py-2 dark:bg-gray-800'>
              {filterPaymentMethods.map((methodItem) => (
                <div
                  key={methodItem.value}
                  className={cn(
                    'mb-2 hover:bg-gray-100 dark:hover:bg-gray-700',
                    searchBy === 'payment_method'
                      ? 'flex items-center justify-between p-1 pr-4 pl-10'
                      : 'p-3',
                  )}
                  onClick={() => {
                    setMethod(methodItem.label);
                    setShowPaymentMethods(false);
                  }}
                >
                  <div
                    className={cn(
                      searchBy === 'payment_method'
                        ? 'flex'
                        : 'flex w-full flex-row-reverse justify-between',
                      'items-center gap-3',
                    )}
                  >
                    {searchBy === 'payment_method' && (
                      <Image
                        src={methodItem.icon}
                        alt={methodItem.label}
                        width={48}
                        height={48}
                        className='w-8'
                      />
                    )}
                    {searchBy === 'payment_provider' && (
                      <Image
                        src={methodItem.icon}
                        alt={methodItem.label}
                        width={300}
                        height={100}
                        className='w-44'
                      />
                    )}
                    <span className='text-paragraph text-sm'>{methodItem.label}</span>
                  </div>
                  {searchBy === 'payment_method' && (
                    <div className='text-paragraph text-xs'>Others</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const paymentProviders = [
  {
    label: 'Flutterwave - Africa Payments',
    value: 'flutterwave',
    icon: 'https://i.ibb.co/YF9WTyq3/dsf.png',
  },
];

const paymentMethods = [
  {
    label: 'Debit Card',
    value: 'debit_card',
    icon: 'https://img.icons8.com/color/48/bank-card-back-side.png',
  },
  {
    label: 'PayPal',
    value: 'paypal',
    icon: 'https://img.icons8.com/color/48/paypal.png',
  },
  {
    label: 'Apple Pay',
    value: 'apple_pay',
    icon: 'https://img.icons8.com/ios-filled/50/mac-os.png',
  },
  {
    label: 'Google Pay',
    value: 'google_pay',
    icon: 'https://img.icons8.com/color/48/google-pay.png',
  },
  {
    label: 'Amazon Pay',
    value: 'amazon_pay',
    icon: 'https://img.icons8.com/color/48/amazon.png',
  },

  {
    label: 'Cryptocurrency',
    value: 'cryptocurrency',
    icon: 'https://img.icons8.com/color/48/bitcoin--v1.png',
  },
];
