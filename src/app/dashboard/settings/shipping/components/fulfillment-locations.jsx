'use client';
import { PencilIcon, MoreHorizontal, PlusCircle, Info, Globe2 } from 'lucide-react';
import { Modal, ModalFooter, ModalHeader, ModalBody } from '@/components/ui/modal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import AddRateModal, { AddRate, ShippingRateModal } from './add-rate-modal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export default function FulfillmentPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [isManageRateOpen, setIsManageRateOpen] = useState(false);
  const [isRateEditOpen, setIsRateEditOpen] = useState(false);
  const [isZoneEditOpen, setIsZoneEditOpen] = useState(false);

  return (
    <>
      <div className='border-b border-gray-200 bg-gray-50 p-4 dark:bg-gray-700'>
        <h2 className='text-lg font-medium'>Fulfillment locations</h2>
      </div>

      <div className='border-b border-gray-200 p-4'>
        <div className='flex items-center justify-between'>
          <div>
            <h3 className='font-medium'>Lusaka Province</h3>
            <p className='text-paragraph text-gray-500'>Lusaka Province, 10101 Lusaka, Zambia</p>
          </div>
          <button className='text-gray-400 hover:text-gray-600'>
            <PencilIcon size={18} onClick={() => setIsManageRateOpen(true)} />
          </button>
        </div>
      </div>

      <div className='border-b border-gray-200 p-4'>
        <div className='flex items-center justify-between'>
          <div>
            <h3 className='font-medium'>Ndola Store</h3>
            <p className='text-paragraph text-gray-500'>Northrise, 10101 Ndola, Zambia</p>
          </div>
          <button className='text-gray-400 hover:text-gray-600'>
            <PencilIcon size={18} onClick={() => setIsManageRateOpen(true)} />
          </button>
        </div>
      </div>

      <div className='flex items-center justify-between border-b border-gray-200 bg-gray-50 p-4 text-lg font-medium dark:bg-gray-700'>
        <h2 className=''>Shipping zones</h2>
        <button className='text-primary text-sm font-medium'>Add shipping zone</button>
      </div>

      <div className='border-b border-gray-200 p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='h-6 w-8 overflow-hidden rounded'>
              <div className='relative h-full w-full'>
                <div className='absolute inset-0 h-full w-2/3 bg-green-600'></div>
                <div className='absolute inset-0 ml-[66%] h-full w-1/3 bg-red-600'></div>
                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='h-4 w-4 -rotate-45 transform bg-black'></div>
                </div>
              </div>
            </div>
            <span className='font-medium'>Domestic • Zambia</span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='ghost' size='sm' className='h-8 w-8 p-0'>
                <MoreHorizontal className='h-4 w-4' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem onClick={() => setIsRateEditOpen(true)}>Edit Rate</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsZoneEditOpen(true)}>
                Edit Shipping zone
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className='border-b border-gray-200 p-4'>
        <div className='flex items-center justify-between'>
          <span className='font-medium'>Standard</span>
          <div className='flex items-center gap-3'>
            <span className='rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800'>
              Free
            </span>
            <button className='text-gray-400 hover:text-gray-600'>
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className='border-b border-gray-200 p-4'>
        <button
          className='hover: flex items-center gap-2 text-gray-500'
          onClick={() => setIsOpen(true)}
        >
          <PlusCircle size={18} />
          <span className='font-medium'>Add rate</span>
        </button>
      </div>

      <div className='border-b border-gray-200 p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <Globe2 />
            <span className='font-medium'>
              International • United Arab Emirates, Austria, Australia, 25 more
            </span>
          </div>
          <button className='text-gray-400 hover:text-gray-600'>
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      <div className='bg-primary/5 border-b border-gray-200 p-4'>
        <div className='flex items-start gap-3'>
          <Info className='text-primary mt-0.5 flex-shrink-0' size={18} />
          <p className='text-paragraph text-primary'>
            Customers in International won't be able to check out because all countries/regions are
            in an inactive market. To activate,{' '}
            <a href='#' className='underline'>
              go to Markets
            </a>
            .
          </p>
        </div>
      </div>

      <div className='border-b border-gray-200 p-4'>
        <div className='flex items-center justify-between'>
          <span className='font-medium'>Standard</span>
          <div className='flex items-center gap-3'>
            <span className='bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium'>
              ZK 550.00
            </span>
            <button className='text-gray-400 hover:text-gray-600'>
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className='p-4'>
        <button
          className='hover: flex items-center gap-2 text-gray-500'
          onClick={() => setIsOpen(true)}
        >
          <PlusCircle size={18} />
          <span className='font-medium'>Add rate</span>
        </button>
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
          <AddRateModal location='Lusaka Province' />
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

      <Modal
        isOpen={isRateEditOpen}
        onClose={() => setIsRateEditOpen(false)}
        contentClassName={'max-w-3xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit rate'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <AddRate location='Lusaka Province' />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsRateEditOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsRateEditOpen(false)}>Done</Button>
          </div>
        </ModalFooter>
      </Modal>
      <Modal
        isOpen={isZoneEditOpen}
        onClose={() => setIsZoneEditOpen(false)}
        contentClassName={'max-w-3xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit shipping zone'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <ShippingRateModal location='Lusaka Province' />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsZoneEditOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsZoneEditOpen(false)}>Done</Button>
          </div>
        </ModalFooter>
      </Modal>
      <Modal
        isOpen={isManageRateOpen}
        onClose={() => setIsManageRateOpen(false)}
        contentClassName={'max-w-3xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Manage rates for Lusaka Province'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <div className='px-6'>
            <RadioGroup defaultValue='order' className='mt-2 space-y-1'>
              <div className='space-y-1.5'>
                <p className='font-semibold'>Use the same rates as</p>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='lusaka' id='lusaka' />
                  <Label htmlFor='lusaka'>Lusaka Province</Label>
                </div>
                <p className='text-paragraph'>1 zone</p>
              </div>
              <div className='space-y-1.5'>
                <p className='font-semibold'>Create new rates</p>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='new' id='new' />
                  <Label htmlFor='new'>new rate for Lusaka Province</Label>
                </div>
              </div>
              <div className='space-y-1.5'>
                <p className='font-semibold'>Remove rates</p>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='new' id='new' />
                  <Label htmlFor='new'>This location will no longer ship the products in this profile</Label>
                </div>
              </div>
            </RadioGroup>
          </div>
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsManageRateOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsManageRateOpen(false)}>Done</Button>
          </div>
        </ModalFooter>
      </Modal>
    </>
  );
}
