'use client';

import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, User } from 'lucide-react';
import { NotificationItem } from '../../components/notification-item';
export default function page({ onBack }) {
  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title={'Notifications'} backBtn />
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <h1 className='text-xl font-semibold'>Staff notifications</h1>
        </div>
      </div>

      <div className='card-box divide-y rounded-lg !p-6'>
        <NotificationItem title='New order' description='Sent when a customer places an order' />
        <NotificationItem
          title='New return request'
          description='Sent when a customer requests a return on an order'
        />
        <NotificationItem
          title='Sales attribution edited'
          description='Sent to order notification subscribers when the attributed staff on an order is edited.'
        />
        <NotificationItem
          title='New draft order'
          description='Sent when a customer submits a draft order. Only sent to store owner'
          hasToggle
          defaultToggled
        />
      </div>

      {/* Recipients Section */}
      <div className='space-y-4'>
        <h2 className='text-heading text-lg font-medium'>Recipients</h2>

        <div className='card-box rounded-lg !p-6'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='flex h-8 w-8 items-center justify-center rounded-full bg-gray-200'>
                <User className='h-4 w-4 text-gray-600' />
              </div>
              <div>
                <p className='font-medium text-gray-900'>
                  Davy Nanduba • accounts@roadsmartsolutions.com
                </p>
                <p className='text-paragraph text-sm'>All orders</p>
              </div>
            </div>
            <div className='flex items-center gap-2'>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant='ghost' size='sm' className='h-8 w-8 p-0'>
                    <MoreHorizontal className='h-4 w-4' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem>Turn Off</DropdownMenuItem>
                  <DropdownMenuItem>Send test</DropdownMenuItem>
                  <DropdownMenuItem>
                    <span className='text-primary'>Remove</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        <Button variant='outline' className='w-fit'>
          <User className='mr-2 h-4 w-4' />
          Add recipient
        </Button>
      </div>
    </div>
  );
}
