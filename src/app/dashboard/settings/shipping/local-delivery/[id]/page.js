'use client';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, MapPinned, PlusCircle, MoreHorizontal } from 'lucide-react';
import { Modal, ModalFooter, ModalHeader, ModalBody } from '@/components/ui/modal';
import AddZoneModal from '../../components/add-zone-modal';
import { useState } from 'react';
import Link from 'next/link';

export default function page() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <BasicDashboardHeader title='Local delivery' backBtn />
      <div className='card-box mb-6'>
        <h2 className='mb-4 text-base font-medium'>Location status</h2>

        <div className='mb-4 rounded-md border border-gray-200 p-4'>
          <div className='flex gap-3'>
            <MapPinned className='text-gray-400' size={20} />
            <div>
              <h3 className='font-medium'>Lusaka Province</h3>
              <p className='text-paragraph text-gray-500'>Lusaka Province, 10101 Lusaka, Zambia</p>
            </div>
          </div>
        </div>

        <div className='mb-4 flex items-center gap-2'>
          <Checkbox />
          <label htmlFor='offers-delivery' className=''>
            This location offers local delivery
          </label>
        </div>

        <p className='text-paragraph mb-2 text-gray-500'>
          Delivery prices for this location are in Zambian kwachas (ZMW).
          <Link href='#' className='ml-1 text-primary hover:underline'>
            Change Currency
          </Link>
        </p>
      </div>

      <div className='card-box mb-6'>
        <h2 className='mb-4 text-base font-medium'>Delivery zones</h2>

        {/* Delivery Radius Option */}
        <div className='mb-4'>
          <RadioGroup defaultValue='radius' name='delivery-zone-type'>
            <div>
              <div className='mb-1 flex items-center gap-2'>
                <RadioGroupItem value='delivery-postal' id='delivery' />
                <label htmlFor='delivery-postal'>Use postal codes</label>
              </div>
              <p className='text-paragraph ml-6 text-gray-500'>
                Choose specific areas that you deliver to
              </p>
            </div>
            <div className='mt-2'>
              <div className='mb-1 flex items-center gap-2'>
                <RadioGroupItem value='delivery-radius' id='delivery' />
                <label htmlFor='delivery-radius'>Set a delivery radius</label>
              </div>
              <p className='text-paragraph ml-6 text-gray-500'>
                Set a distance around your location that you deliver to
              </p>
            </div>
          </RadioGroup>
        </div>

        {/* Neighboring States Checkbox */}
        <div className='mb-4 ml-6'>
          <div className='flex items-center gap-2'>
            <Checkbox id='neighboring-states' />
            <label htmlFor='neighboring-states'>Include neighboring states or regions</label>
          </div>
        </div>

        {/* Measure Radius Unit */}
        <div className='mb-4'>
          <p className='text-paragraph mb-2'>Measure radius in</p>
          <RadioGroup defaultValue='km' name='radius-unit' className='flex items-center gap-4'>
            <div className='flex items-center gap-2'>
              <RadioGroupItem value='km' id='km' />
              <label htmlFor='km'>km</label>
            </div>
            <div className='flex items-center gap-2'>
              <RadioGroupItem value='mi' id='mi' />
              <label htmlFor='mi'>mi</label>
            </div>
          </RadioGroup>
        </div>

        <div className='mb-4 border-b border-gray-200 pb-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='font-medium'>Local Delivery</p>
              <p className='text-paragraph text-gray-500'>Up to 10km • No delivery information</p>
            </div>
            <div className='flex items-center gap-3'>
              <span className='text-paragraph text-gray-500'>No minimum order</span>
              <span className='rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800'>
                Free
              </span>
              <button className='text-gray-400 hover:text-gray-600'>
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
        </div>

        <Button variant='outline' onClick={() => setIsOpen(true)}>
          <PlusCircle size={18} />
          <span>Add zone</span>
        </Button>
      </div>

      <div className='card-box'>
        <h2 className='mb-2 text-base font-medium'>Manage local deliveries</h2>
        <p className='text-paragraph mb-4 text-gray-500'>
          Get an optimized route or plan the order of delivery stops yourself. With local delivery
          apps, you and your staff can view routes, contact customers, update delivery statuses, and
          more.
        </p>

        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <svg
              width='20'
              height='20'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z'
                stroke='#6B7280'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M12 16V12'
                stroke='#6B7280'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M12 8H12.01'
                stroke='#6B7280'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
            <span className='font-medium'>Recommended local delivery apps</span>
          </div>
          <Button variant='outline'>View apps</Button>
        </div>
      </div>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        contentClassName={'max-w-3xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add rate for Lusaka Province'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <AddZoneModal />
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
    </>
  );
}
