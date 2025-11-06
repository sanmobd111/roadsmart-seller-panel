'use client';
import Link from 'next/link';

import { Select2, Select2Item } from '@/components/ui/select2';
import { ArrowLeft, Eye, ChevronRight, Info, Bell, Flag } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import EditPrivacyPolicy from '../components/edit-privacy-policy';
import { useState } from 'react';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export default function CustomerPrivacyPage() {
  const [policyModalOpen, setPolicyModalOpen] = useState(false);
  return (
    <>
      <>
        {/* Header */}
        <BasicDashboardHeader title={'Customer Privacy'} />

        {/* Privacy Settings Section */}
        <div className='card-box mb-6 cursor-pointer rounded-lg '>
          <div className='border-border border-b p-5'>
            <h2 className='text-lg font-medium'>Privacy settings</h2>
          </div>
          <div className='divide-border divide-y'>
            <div
              className='flex items-center justify-between p-5'
              onClick={() => setPolicyModalOpen(true)}
            >
              <div className='flex items-start gap-4'>
                <div className='bg-primary/10 rounded-md p-2'>
                  <Eye className='h-5 w-5' />
                </div>
                <div>
                  <h3 className='font-medium'>Privacy policy</h3>
                  <p className='text-paragraph text-sm'>Published on your online store</p>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <span className='bg-primary/10 rounded-full px-2 py-1 text-xs font-medium'>
                  Automated
                </span>
                <ChevronRight className='text-paragraph h-5 w-5' />
              </div>
            </div>

            <div>
              <Link href='/dashboard/settings/customer-privacy/cookie-banner'>
                <div className='flex items-center justify-between p-5'>
                  <div className='flex items-start gap-4'>
                    <div className='bg-primary/10 rounded-md p-2'>
                      <Bell className='h-5 w-5' />
                    </div>
                    <div>
                      <h3 className='font-medium'>Cookie banner</h3>
                      <p className='text-paragraph text-sm'>
                        Not required for regions you're selling in
                      </p>
                    </div>
                  </div>
                  <div className='flex items-center gap-3'>
                    <span className='bg-primary/10 rounded-full px-2 py-1 text-xs font-medium'>
                      Automated
                    </span>
                    <ChevronRight className='text-paragraph h-5 w-5' />
                  </div>
                </div>
              </Link>
            </div>
            <div>
              <Link href='/dashboard/settings/customer-privacy/data-sales'>
                <div className='flex items-center justify-between p-5'>
                  <div className='flex items-start gap-4'>
                    <div className='bg-primary/10 rounded-md p-2'>
                      <Flag className='h-5 w-5' />
                    </div>
                    <div>
                      <h3 className='font-medium'>Data sales opt-out page</h3>
                      <p className='text-paragraph text-sm'>
                        Not required for regions you're selling in
                      </p>
                    </div>
                  </div>
                  <div className='flex items-center gap-3'>
                    <span className='bg-primary/10 rounded-full px-2 py-1 text-xs font-medium'>
                      Automated
                    </span>
                    <ChevronRight className='text-paragraph h-5 w-5' />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Marketing Settings Section */}
        <div className='card-box mb-6 rounded-lg'>
          <div className='border-border flex items-center justify-between border-b p-5'>
            <h2 className='text-lg font-medium'>Marketing settings</h2>
            <Info className='text-paragraph h-5 w-5' />
          </div>
          <div className='divide-border divide-y'>
            <div className='flex items-center justify-between p-5'>
              <div className='flex items-start gap-4'>
                <div className='bg-primary/10 rounded-md p-2'>
                  <Bell className='h-5 w-5' />
                </div>
                <div>
                  <h3 className='font-medium'>E-mail and SMS marketing in checkout</h3>
                  <p className='text-paragraph text-sm'>
                    Ask your customers for their marketing preferences
                  </p>
                </div>
              </div>
              <ChevronRight className='text-paragraph h-5 w-5' />
            </div>

            <div className='flex items-center justify-between p-5'>
              <div className='flex items-start gap-4'>
                <div className='bg-primary/10 rounded-md p-2'>
                  <Bell className='h-5 w-5' />
                </div>
                <div>
                  <h3 className='font-medium'>Double opt-in for marketing</h3>
                  <p className='text-paragraph text-sm'>
                    Ask your customers to confirm their contact details
                  </p>
                </div>
              </div>
              <ChevronRight className='text-paragraph h-5 w-5' />
            </div>
          </div>
        </div>

        {/* Data Storage Section */}
        <div className='card-box mb-6 rounded-lg'>
          <div className='border-border flex items-center justify-between border-b p-5'>
            <h2 className='text-lg font-medium'>Data storage hosting location</h2>
            <Info className='text-paragraph h-5 w-5' />
          </div>
          <div className='p-5'>
            <div className='flex items-center gap-3'>
              <div className='h-4 w-6 overflow-hidden rounded'>
                <div className='bg-primary/10 flex h-full w-full items-center justify-center'>
                  <span className='text-xs'>🇺🇸</span>
                </div>
              </div>
              <span className=''>United States</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='text-paragraph text-sm'>
          <p>
            Recommended privacy settings are for your convenience. Compliance with laws and
            regulations is your responsibility.{' '}
            <Link href='#' className='underline'>
              Learn more
            </Link>
          </p>
        </div>
      </>
      <Modal
        isOpen={policyModalOpen}
        onClose={() => setPolicyModalOpen(false)}
        contentClassName={'max-w-4xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Privacy Policy'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <EditPrivacyPolicy />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <button
              className='border-border rounded border px-4 py-2 text-sm'
              onClick={() => setPolicyModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className='bg-primary rounded px-4 py-2 text-sm text-white'
              onClick={() => setPolicyModalOpen(false)}
            >
              Save
            </button>
          </div>
        </ModalFooter>
      </Modal>
    </>
  );
}
