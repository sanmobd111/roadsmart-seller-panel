'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings, Menu } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

const items = [
  {
    title: 'General',
    url: '/dashboard/settings',
  },
  {
    title: 'Users',
    url: '/dashboard/settings/users',
  },
  {
    title: 'Payments',
    url: '/dashboard/settings/payments',
  },
  {
    title: 'Checkout',
    url: '/dashboard/settings/checkout',
  },
  {
    title: 'Customer Accounts',
    url: '/dashboard/settings/customer-accounts',
  },
  {
    title: 'Shipping and Delivery',
    url: '/dashboard/settings/shipping',
  },
  {
    title: 'Tax Settings',
    url: '/dashboard/settings/tax-settings',
  },
  {
    title: 'Locations',
    url: '/dashboard/settings/locations',
  },
  {
    title: 'Markets',
    url: '/dashboard/settings/markets',
  },
  {
    title: 'Domains',
    url: '/dashboard/settings/domains',
  },
  {
    title: 'Notifications',
    url: '/dashboard/settings/notifications',
  },
  {
    title: 'Languages',
    url: '/dashboard/settings/languages',
  },
  {
    title: 'Policies',
    url: '/dashboard/settings/privacy-policies',
  },
  {
    title: 'Customer Privacy',
    url: '/dashboard/settings/customer-privacy',
  },
];

function SettingsSidebar() {
  const pathname = usePathname();

  return (
    <div className='card-box !py-7 mt-14 w-60 !rounded-3xl !px-5 2xl:mt-[84px]'>
      <div className='mb-6 flex items-center gap-2'>
        <Settings className='h-5 w-5' />
        <span className='font-semibold'>Settings</span>
      </div>
      <nav className='space-y-1'>
        {items.map((item) => {
          const isActive = pathname === item.url;
          return (
            <Link
              key={item.title}
              href={item.url}
              className={cn(
                'block rounded-md px-2 py-2 text-sm transition-colors hover:bg-gray-100 dark:hover:bg-gray-800',
                isActive && 'bg-gray-100 font-medium dark:bg-gray-800',
              )}
            >
              {item.title}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function MobileSettingsSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          variant='outline'
          size='icon'
          className='card-box text-heading border-input !rounded-lg border !p-1 md:!p-1.5 xl:hidden bg-white z-10'
        >
          <Menu className='h-4 w-4 md:h-5 md:w-5' />
        </button>
      </PopoverTrigger>
      <PopoverContent className='border-input w-64 p-0' align='start'>
        <div className='p-4'>
          <div className='mb-4 flex items-center gap-2'>
            <Settings className='h-5 w-5' />
            <span className='font-semibold'>Settings</span>
          </div>
          <nav className='space-y-1'>
            <div className='max-h-80 overflow-y-auto'>
              {items.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <Link
                    key={item.title}
                    href={item.url}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block rounded-md px-2 py-2 text-sm transition-colors hover:bg-gray-100 dark:hover:bg-gray-800',
                      isActive && 'bg-gray-100 font-medium dark:bg-gray-800',
                    )}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function SettingsLayout({ children }) {
  return (
    <div className='relative'>
      {/* Header */}
      <div className='absolute top-18 md:-left-12 md:mb-6 flex items-center justify-between'>
        <MobileSettingsSidebar />
      </div>

      {/* Main Content Area */}
      <div className='flex min-h-[600px] gap-6'>
        {/* xl:max-h-[calc(100vh-20px)] xl:overflow-hidden */}
        {/* Desktop Sidebar */}
        <div className='hidden xl:block'>
          <SettingsSidebar />
        </div>

        {/* Content */}
        <div className='min-w-0 flex-1'>
          {/* xl:max-h-screen xl:overflow-auto */}
          {children}
        </div>
      </div>
    </div>
  );
}
