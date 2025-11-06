'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  Search,
  ChevronRight,
  House,
  MapPinned,
  Package2,
  ShoppingBag,
  TruckElectric,
} from 'lucide-react';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Modal, ModalFooter, ModalHeader, ModalBody } from '@/components/ui/modal';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function LocationDetailsPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  return (
    <>
      <BasicDashboardHeader title='Locations' backBtn />
      <div className=''>
        {/* Header */}
        <div className='mb-6 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <h1 className='text-xl font-semibold'>Denmark Site</h1>
          </div>
          <Link href='/dashboard/settings/locations/denmark-site/inventory'>
            <Button variant='outline'>View inventory</Button>
          </Link>
        </div>

        {/* Location details */}
        <div className='card-box mb-6'>
          <h2 className='mb-4 text-lg font-medium'>Location details</h2>

          <div className=''>
            <div
              className='flex cursor-pointer items-center justify-between border-b border-gray-200 py-3 hover:bg-gray-50 dark:hover:bg-gray-700'
              onClick={() => setIsOpen(true)}
            >
              <div className='flex items-center gap-3'>
                <House />
                <div>
                  <h4 className='font-medium'>Name</h4>
                  <p className='text-paragraph'>Denmark Site</p>
                </div>
              </div>
              <ChevronRight className='h-4 w-4 text-gray-400' />
            </div>

            <div
              className='flex items-center justify-between rounded-md px-2 py-3 hover:bg-gray-50 dark:hover:bg-gray-700'
              onClick={() => setAddressModalOpen(true)}
            >
              <div className='flex items-center gap-3'>
                <MapPinned />
                <div>
                  <h4 className='font-medium'>Address</h4>
                  <p className='text-paragraph'>23 Paseli Road, 10101 Lusaka, Zambia</p>
                  <p className='text-paragraph'>+260095312771</p>
                </div>
              </div>
              <ChevronRight className='h-4 w-4 text-gray-400' />
            </div>
          </div>
        </div>

        {/* Operating Hours */}
        <div className='card-box mb-6'>
          <div className='mb-4 flex items-center justify-between'>
            <div>
              <h2 className='text-lg font-medium'>Operating Hours</h2>
              <p className='text-paragraph'>
                Integrate brand assets across sales channels, themes, and apps
              </p>
            </div>
            <Link href='/dashboard/settings/locations/denmark-site/operating-hours'>
              <Button variant='outline'>Manage</Button>
            </Link>
          </div>
        </div>

        {/* Fulfillment */}
        <div className='card-box mb-6'>
          <div className='mb-4 flex items-center justify-between'>
            <div>
              <h2 className='text-lg font-medium'>Fulfillment</h2>
              <p className='text-paragraph'>
                Use inventory at this location to fulfill online orders
              </p>
            </div>
            <div className='flex items-center'>
              <input
                type='checkbox'
                className='h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600'
                defaultChecked
              />
            </div>
          </div>

          <div className='space-y-4'>
            <div className='flex items-center justify-between py-3'>
              <div className='flex items-center gap-3'>
                <TruckElectric />
                <span className='font-medium'>Shipping</span>
              </div>
              <div className='flex items-center gap-2'>
                <Badge variant='outline'>Off</Badge>
                <ChevronRight className='h-4 w-4 text-gray-400' />
              </div>
            </div>

            <div className='flex items-center justify-between py-3'>
              <div className='flex items-center gap-3'>
                <Package2 />
                <span className='font-medium'>Local delivery</span>
              </div>
              <div className='flex items-center gap-2'>
                <Badge variant='outline'>Off</Badge>
                <ChevronRight className='h-4 w-4 text-gray-400' />
              </div>
            </div>

            <div className='flex items-center justify-between py-3'>
              <div className='flex items-center gap-3'>
                <House />
                <span className='font-medium'>Pickup in store</span>
              </div>
              <div className='flex items-center gap-2'>
                <Badge variant='outline'>Off</Badge>
                <ChevronRight className='h-4 w-4 text-gray-400' />
              </div>
            </div>
          </div>
        </div>

        {/* Point of Sale */}
        <div className='card-box mb-6'>
          <h2 className='mb-2 text-lg font-medium'>Point of Sale</h2>
          <p className='text-paragraph mb-4'>
            Start selling in person at this location with your POS Lite subscription
          </p>

          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <ShoppingBag className='text-primary' />
              <div>
                <h4 className='font-medium'>Point of Sale</h4>
                <p className='text-paragraph'>Installed</p>
              </div>
            </div>
            <Button variant='outline'>Open</Button>
          </div>
        </div>

        {/* Action buttons */}
        <div className='flex justify-between'>
          <Button variant='outline'>Deactivate location</Button>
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
                <label className='mb-1 block text-sm font-medium'>Country/region</label>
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
                <label className='mb-1 block text-sm font-medium'>Address</label>
                <div className='relative'>
                  <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
                  <Input className='pl-10' placeholder='Enter address' />
                </div>
              </div>

              {/* Apartment, suite, etc */}
              <div>
                <label className='mb-1 block text-sm font-medium'>Apartment, suite, etc</label>
                <Input />
              </div>

              {/* Postal code and City */}
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label className='mb-1 block text-sm font-medium'>Postal code</label>
                  <Input />
                </div>
                <div>
                  <label className='mb-1 block text-sm font-medium'>City</label>
                  <Input />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className='mb-1 block text-sm font-medium'>Phone</label>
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
