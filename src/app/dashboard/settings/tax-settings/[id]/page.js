'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { useState } from 'react';
import { Modal, ModalFooter, ModalHeader, ModalBody } from '@/components/ui/modal';
import AddOverride from '../../markets/components/add-override';

export default function page() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <BasicDashboardHeader title='Tax settings' backBtn />
      <div>
        {/* Header */}
        <div className='mb-6 flex items-center gap-3'>
          <h1 className='text-xl font-semibold '>Zambia</h1>
        </div>

        {/* Base taxes */}
        <div className='card-box mb-6'>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-lg font-medium '>Base taxes</h2>
            <Button variant='outline' size='sm'>
              Reset to default tax rates
            </Button>
          </div>

          {/* Table header */}
          <div className='mb-4 grid grid-cols-2 gap-4 border-b border-gray-200 py-3'>
            <div className='font-medium '>Regions</div>
            <div></div>
          </div>

          {/* Zambia row */}
          <div className='grid grid-cols-2 items-center gap-4 py-3'>
            <div className=''>Zambia</div>
            <div className='flex items-center gap-2'>
              <Input type='number' defaultValue='16' className='w-20 text-center' />
              <span className='text-gray-600'>%</span>
            </div>
          </div>
        </div>

        {/* Tax rates and exemptions */}
        <div className='mb-6'>
          <h2 className='mb-4 text-lg font-medium '>Tax rates and exemptions</h2>

          <div className='card-box'>
            <h3 className='mb-4 font-medium '>Tax overrides</h3>

            <Button variant='outline' size='sm' className='border-input !h-11 w-full' onClick={() => setIsOpen(true)}>
              <Plus className='mr-1 h-4 w-4' />
              Add override
            </Button>
          </div>
        </div>

        {/* Learn more */}
        <div className='text-center'>
          <span className='text-paragraph'>
            Learn more about{' '}
            <Link href='#' className='text-primary hover:underline'>
              sales tax
            </Link>
          </span>
        </div>
      </div>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        contentClassName={'max-w-3xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add tax override for Zambia'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <AddOverride />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Add override</Button>
          </div>
        </ModalFooter>
      </Modal>
    </>
  );
}
