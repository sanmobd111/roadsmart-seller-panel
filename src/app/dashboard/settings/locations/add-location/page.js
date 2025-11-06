'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, House, MapPinned } from 'lucide-react';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Modal, ModalFooter, ModalHeader, ModalBody } from '@/components/ui/modal';
import { useState } from 'react';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function page() {
  const [isOpen, setIsOpen] = useState(false);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  return (
    <>
      <BasicDashboardHeader title='Add location' backBtn />
      <div className=''>
        {/* Location details */}
        <div className='card-box mb-6'>
          <h2 className='mb-4 text-lg font-medium '>Location details</h2>

          <div className='border-input space-y-4 rounded-xl border p-6'>
            <div className='flex items-center justify-between border-b border-gray-200 pb-4'>
              <div className='flex items-center gap-3'>
                <House />
                <span className='font-medium '>Name</span>
              </div>
              <Button variant='outline' size='sm' onClick={() => setIsOpen(true)}>
                Add
              </Button>
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <MapPinned />
                <span className='font-medium '>Address</span>
              </div>
              <Button variant='outline' size='sm' onClick={() => setAddressModalOpen(true)}>
                Add
              </Button>
            </div>
          </div>
        </div>

        {/* Fulfillment */}
        <div className='card-box mb-6'>
          <div className='flex items-center justify-between'>
            <div>
              <h2 className='text-lg font-medium '>Fulfillment</h2>
              <p className='text-paragraph'>
                Use inventory at this location to fulfill online orders
              </p>
            </div>
            <div className='flex items-center'>
              <Checkbox />
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className='flex justify-end gap-3'>
          <Button variant='outline'>Activate location</Button>
          <Button>Save</Button>
        </div>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        contentClassName={'max-w-3xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Location name'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <p>
            Give this location a short, identifiable name. If this location offers local pickup,
            this name will be visible to you customers at checkout and in notifications
          </p>
          <div className='mt-4 space-y-2'>
            <Label htmlFor='name'>Location name</Label>
            <Input placeholder='Paris Warehouse' className='w-full' id='name' name='name' />
          </div>
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Save</Button>
          </div>
        </ModalFooter>
      </Modal>
      <Modal
        isOpen={addressModalOpen}
        onClose={() => setAddressModalOpen(false)}
        contentClassName={'max-w-3xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Location name'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <div className='card-box'>
            <div className='space-y-4'>
              {/* Country/region */}
              <div>
                <label className='mb-1 block text-sm font-medium '>
                  Country/region
                </label>
                <Select defaultValue='zambia'>
                  <SelectTrigger className='border-border w-full'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='zambia'>Zambia</SelectItem>
                    <SelectItem value='other'>Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Address */}
              <div>
                <label className='mb-1 block text-sm font-medium '>Address</label>
                <div className='relative'>
                  <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
                  <Input className='pl-10' placeholder='Enter address' />
                </div>
              </div>

              {/* Apartment, suite, etc */}
              <div>
                <label className='mb-1 block text-sm font-medium '>
                  Apartment, suite, etc
                </label>
                <Input />
              </div>

              {/* Postal code and City */}
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='mb-1 block text-sm font-medium '>
                    Postal code
                  </label>
                  <Input />
                </div>
                <div>
                  <label className='mb-1 block text-sm font-medium '>City</label>
                  <Input />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className='mb-1 block text-sm font-medium '>Phone</label>
                <div className='flex gap-2'>
                  <div>
                    <Select defaultValue='zambia'>
                      <SelectTrigger className='border-border'>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='zambia'>+260</SelectItem>
                        <SelectItem value='other'>Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Input className='flex-1' placeholder='Phone number' />
                </div>
              </div>
            </div>

            <div className='mt-6 flex justify-end gap-3'>
              <Link href='/location/denmark-site'>
                <Button variant='outline'>Cancel</Button>
              </Link>
              <Button>Save</Button>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setAddressModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setAddressModalOpen(false)}>Save</Button>
          </div>
        </ModalFooter>
      </Modal>
    </>
  );
}
