'use client';

import { useState } from 'react';
import { ArrowLeft, User, Users, Package, Code, ChevronRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { CollapsibleSection } from '@/components/ui/collapsible-box';
import Link from 'next/link';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export default function NotificationsPage() {

  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title={'Notifications'} />

      {/* Sender Email Section */}
      <div className='card-box space-y-4 rounded-lg'>
        <div>
          <h2 className='text-lg font-medium text-gray-900'>Sender email</h2>
          <p className='text-paragraph mt-1 text-sm'>
            The email your store uses to send emails to your customers
          </p>
        </div>

        <div className='relative'>
          <Input value='accounts@roadsmartsolutions.com' readOnly className='pr-20' />
          <span className='text-paragraph absolute top-1/2 right-3 -translate-y-1/2 text-sm'>
            Unverified
          </span>
        </div>

        <p className='text-paragraph text-sm'>
          Confirm you have access to this email.{' '}
          <button className='text-primary underline'>Resend verification</button>
        </p>

        <p className='text-paragraph text-sm'>
          Because your email domain hasn't been authenticated, recipients will see your email as
          store+91547402546@shopifyemail.com. For better brand recognition,{' '}
          <button className='text-primary underline'>authenticate your domain</button> and ensure
          your domain has a <button className='text-primary underline'>DMARC record</button>.
        </p>
      </div>

      {/* Notification Categories */}
      <div className='card-box space-y-4 !p-4'>
        <Link href='/dashboard/settings/notifications/customer-notifications'>
          <CollapsibleSection
            border={false}
            title='Customer notifications'
            description='Notify customers about order and account events'
            icon={<User className='h-5 w-5' />}
          ></CollapsibleSection>
        </Link>
        <Link href='/dashboard/settings/notifications/staff-notifications'>
          <CollapsibleSection
            border={false}
            title='Staff notifications'
            description='Notify staff members about new order events'
            icon={<Users className='h-5 w-5' />}
          ></CollapsibleSection>
        </Link>
        <Link href='/dashboard/settings/notifications'>
          <CollapsibleSection
            border={false}
            title='Fulfillment request notification'
            description='Notify your fulfillment service provider when you mark an order as fulfilled'
            icon={<Package className='h-5 w-5' />}
          ></CollapsibleSection>
        </Link>
        <Link href='/dashboard/settings/notifications'>
          <CollapsibleSection
            border={false}
            title='Webhooks'
            description='Send XML or JSON notifications about store events to a URL'
            icon={<Code className='h-5 w-5' />}
          ></CollapsibleSection>
        </Link>
      </div>
    </div>
  );
}




