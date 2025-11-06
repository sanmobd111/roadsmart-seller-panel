'use client';

import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { BarChart3, ChevronRight, Globe } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { BasicDashboardHeader } from '../../components/dashboard-header';
import { AddMarketModal } from '../components/add-market-modal';

export default function page() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='relative'>
      <BasicDashboardHeader title='Markets' />
      <div className='space-y-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <h2 className='text-heading text-xl font-semibold'>Markets</h2>
          </div>
          <div className='flex gap-2'>
            <Link href='/dashboard/settings/markets/preferences'>
              <Button variant='outline'>Preferences</Button>
            </Link>
            <Button onClick={() => setIsOpen(true)}>Add market</Button>
          </div>
        </div>

        {/* Overview Section */}
        <div className='card-box rounded-lg p-6'>
          <div className='mb-4 flex items-center justify-between'>
            <div>
              <h2 className='text-heading text-lg font-medium'>Overview</h2>
              <p className='text-paragraph text-sm'>Last 30 days</p>
            </div>
            <Button variant='ghost' size='sm'>
              <BarChart3 className='h-4 w-4' />
            </Button>
          </div>

          {/* Active Markets */}
          <div className='space-y-4'>
            <h3 className='text-heading font-medium'>Active (1 of 3)</h3>

            <Link href='/dashboard/settings/markets/zambia'>
              <div className='flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800'>
                <div className='flex items-center gap-3'>
                  <div className='h-8 w-8 overflow-hidden rounded'>
                    <div className='bg-primary flex h-full w-full items-center justify-center'>
                      <span className='text-xs font-bold text-white'>ZM</span>
                    </div>
                  </div>
                  <div>
                    <div className='flex items-center gap-2'>
                      <span className='text-paragraph font-medium'>Zambia</span>
                      <span className='bg-primary/5 text-primary rounded px-2 py-1 text-xs'>
                        Primary
                      </span>
                    </div>
                  </div>
                </div>
                <div className='flex items-center gap-8'>
                  <div className='text-center'>
                    <div className='text-paragraph font-medium'>
                      100% <span className='text-paragraph text-sm'>0%</span>
                    </div>
                    <div className='text-paragraph text-sm'>Share of total sales</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-paragraph font-medium'>
                      ZK 13.92K <span className='text-paragraph text-sm'>0%</span>
                    </div>
                    <div className='text-paragraph text-sm'>Sales</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-paragraph font-medium'>
                      0% <span className='text-paragraph text-sm'>0%</span>
                    </div>
                    <div className='text-paragraph text-sm'>Conversion rate</div>
                  </div>
                  <ChevronRight className='h-5 w-5 text-gray-400' />
                </div>
              </div>
            </Link>

            {/* Inactive Markets */}
            <h3 className='text-paragraph mt-6 font-medium'>Inactive</h3>

            <div className='flex items-center justify-between rounded-lg border p-4'>
              <div className='flex items-center gap-3'>
                <div className='flex h-8 w-8 items-center justify-center overflow-hidden rounded bg-gray-200'>
                  <Globe className='h-4 w-4 text-gray-600' />
                </div>
                <div>
                  <span className='text-paragraph font-medium'>International</span>
                </div>
              </div>
              <div className='flex items-center gap-8'>
                <div className='text-center'>
                  <div className='text-paragraph font-medium'>
                    0% <span className='text-paragraph text-sm'>0%</span>
                  </div>
                  <div className='text-paragraph text-sm'>Share of total sales</div>
                </div>
                <div className='text-center'>
                  <div className='text-paragraph font-medium'>
                    ZK 0.00 <span className='text-paragraph text-sm'>0%</span>
                  </div>
                  <div className='text-paragraph text-sm'>Sales</div>
                </div>
                <div className='text-center'>
                  <div className='text-paragraph font-medium'>
                    0% <span className='text-paragraph text-sm'>0%</span>
                  </div>
                  <div className='text-paragraph text-sm'>Conversion rate</div>
                </div>
                <ChevronRight className='h-5 w-5 text-gray-400' />
              </div>
            </div>
          </div>

          <p className='text-primary mt-4 text-sm'>
            208 countries/regions are not in any of your markets.
          </p>
        </div>

        {/* Recommendations */}
        <div className='card-box rounded-lg p-6'>
          <div>
            <h2 className='text-heading text-lg font-medium'>Recommendations</h2>
            <p className='text-paragraph text-sm'>Based on similar stores</p>
          </div>

          <div className='mt-4 space-y-4'>
            <div className='flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800'>
              <div>
                <h3 className='text-heading font-medium'>
                  Start selling abroad by activating your International market
                </h3>
                <p className='text-paragraph text-sm'>
                  22% of worldwide online sales are cross-border.
                </p>
              </div>
              <ChevronRight className='h-5 w-5 text-gray-400' />
            </div>

            <div className='flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800'>
              <div>
                <h3 className='text-heading font-medium'>Start collecting taxes and duties</h3>
                <p className='text-paragraph text-sm'>
                  Make sure you're accounting for taxes and duties in all the places you sell.
                </p>
              </div>
              <ChevronRight className='h-5 w-5 text-gray-400' />
            </div>

            <div className='flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800'>
              <div>
                <h3 className='text-heading font-medium'>Add a cookie banner</h3>
                <p className='text-paragraph text-sm'>
                  Local privacy laws may require a cookie banner.
                </p>
              </div>
              <ChevronRight className='h-5 w-5 text-gray-400' />
            </div>
          </div>
        </div>
      </div>

      {/* Add Market Modal */}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        contentClassName={'max-w-4xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Privacy Policy'
          className='border-border/50 dark:bg-heading border-b px-10 text-xl font-semibold'
        />
        <ModalBody className='px-4'>
          <AddMarketModal />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Add Market</Button>
          </div>
        </ModalFooter>
      </Modal>
    </div>
  );
}
