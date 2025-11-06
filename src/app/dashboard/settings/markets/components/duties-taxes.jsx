'use client';

import Link from 'next/link';
import { ArrowLeft, Edit, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { useState } from 'react';
import { DutiesTaxesModal } from './duties-taxes-modal';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';

export default function DutiesTaxes({ marketName }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className='relative'>
      <BasicDashboardHeader title="Markets" backBtn />
      <div className='space-y-6'>
        <div className='flex items-center gap-3'>
          <div>
            <h1 className='text-xl font-semibold '>Duties and taxes</h1>
            <p className='text-paragraph text-sm'>{marketName}</p>
          </div>
        </div>

        {/* Storefront and checkout pricing */}
        <div className='card-box rounded-lg p-6'>
          <h2 className='mb-4 text-lg font-medium '>
            Storefront and checkout pricing
          </h2>

          <div className='flex items-center justify-between rounded-lg border p-4 cursor-pointer' onClick={() => setIsOpen(true)}>
            <span className=''>Add taxes</span>
            <Button variant='ghost' size='sm'>
              <Edit className='h-4 w-4' />
            </Button>
          </div>
        </div>

        {/* Collect duties and import taxes */}
        <div className='card-box space-y-4 rounded-lg p-6'>
          <div className='flex items-center gap-2'>
            <h2 className='text-lg font-medium '>Collect duties and import taxes</h2>
            <Info className='h-4 w-4 text-gray-400' />
          </div>

          <div className='rounded-lg p-4'>
            <div className='text-paragraph mb-2 flex items-center gap-2 text-sm border-b border-input pb-1.5'>
              <Checkbox />
              <span>0 selected</span>
            </div>

            <div className='flex items-center gap-3'>
              <Checkbox />
              <div className='h-4 w-6 overflow-hidden rounded'>
                <div className='h-full w-full bg-green-600'></div>
              </div>
              <span className=''>{marketName}</span>
            </div>
          </div>
        </div>
      </div>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        contentClassName={'max-w-2xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Privacy Policy'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <DutiesTaxesModal />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Done</Button>
          </div>
        </ModalFooter>
      </Modal>
    </div>
  );
}
