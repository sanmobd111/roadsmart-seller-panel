'use client';

import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker } from '@/components/ui/date-inputs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronsUpDown, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export function CreateDeliveryForm() {
  const [editTrackingModal, setEditTrackingModal] = React.useState(false);
  const [editDeliveryModal, setEditDeliveryModal] = React.useState(false);
  return (
    <div>
      <div className='flex flex-wrap items-center justify-between gap-5 rounded-lg border p-2 px-4'>
        <div>
          <h2 className='text-heading text-lg font-bold'>LCUZMCAS11</h2>
          <p className='text-small'>June 10, 2024 at 10:45 am form draft requests</p>
        </div>

        <div className='flex flex-wrap items-center gap-4'>
          <span
            className='text-small cursor-pointer whitespace-nowrap'
            onClick={() => setEditTrackingModal(true)}
          >
            Edit Tracking
          </span>
          <Link href={'/slip-printing'} className='text-small cursor-pointer whitespace-nowrap'>
            Print Packing Ship
          </Link>
        </div>
      </div>
      {/* job details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* Fulfilled  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Fulfilled #1004</h6>
              <p className='text-small text-sm'>P. O Box 30537</p>
            </div>
            {/* content  */}
            <div>
              <h6 className='text-heading bg-primary/10 mb-5 rounded-xl px-8 py-5 font-bold'>
                Billy Smith
              </h6>
              {[{}, {}].map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-wrap items-center justify-between gap-5 ${index === 0 ? 'border-t' : 'border-y'} py-5`}
                >
                  <div className='flex items-center gap-5'>
                    <Image
                      src={carImage}
                      alt='car image'
                      width={100}
                      height={70}
                      className='bg-primary/10 h-16 w-20 rounded-xl p-2'
                    />
                    <h1 className='text-heading text-md max-w-96 truncate font-semibold'>
                      2024 Toyota Hilux
                    </h1>
                  </div>
                  <div className='text-heading text-md font-semibold whitespace-nowrap'>0 Kg</div>
                  <div className='text-heading text-md flex h-fit w-32 items-center justify-between rounded-md border px-3 py-1 font-semibold'>
                    <span>1</span> of <span>1</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Delivery Information */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Delivery Information</h6>
              <span
                onClick={() => setEditDeliveryModal(true)}
                className='text-primary cursor-pointer'
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <div>
              <div className='grid grid-cols-1 gap-8 sm:grid-cols-2'>
                <div className='w-full sm:col-span-2 sm:w-1/2'>
                  <Label htmlFor='Delivery-Type' className={'mb-3 !text-sm'}>
                    Delivery Type
                  </Label>
                  <Input
                    id='Delivery-Type'
                    defaultValue='Pick Up'
                    className={'h-11 pl-5 font-bold'}
                  />
                </div>
                <div className='w-full'>
                  <Label htmlFor='title' className={'mb-3 !text-sm'}>
                    Title
                  </Label>
                  <Input
                    id='title'
                    defaultValue='Vehicle Pick up'
                    className={'h-11 pl-5 font-bold'}
                  />
                </div>
                <div className='w-full'>
                  <Label htmlFor='Delivery-Status' className={'mb-3 !text-sm'}>
                    Delivery Status
                  </Label>
                  <Select defaultValue='Vehicle-Pick-up'>
                    <SelectTrigger className={'!h-11 w-full pl-5 font-bold'}>
                      <SelectValue placeholder='Select Delivery Status' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Vehicle-Pick-up'>Vehicle Pick up</SelectItem>
                      <SelectItem value='Vehicle-Drop-off'>Vehicle Drop off</SelectItem>
                      <SelectItem value='Vehicle-Inspection'>Vehicle Inspection</SelectItem>
                      <SelectItem value='Vehicle-Delivery'>Vehicle Delivery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className='flex gap-2 self-center sm:col-span-2'>
                  <Checkbox id='check-delivery' defaultChecked />
                  <Label htmlFor='check-delivery' className={'text-small'}>
                    Vehicle delivery
                  </Label>
                </div>

                <div className='w-full'>
                  <Label htmlFor='Vehicle' className={'mb-3 !text-sm'}>
                    Vehicle
                  </Label>
                  <Input
                    id='Vehicle'
                    defaultValue='Search reg. no'
                    className={'h-11 pl-5 font-bold'}
                  />
                </div>
                <div className='w-full'>
                  <Label htmlFor='Delivery Method' className={'mb-3 !text-sm'}>
                    Delivery Method
                  </Label>
                  <Input
                    id='Delivery Method'
                    defaultValue='Pick Up'
                    className={'h-11 pl-5 font-bold'}
                  />
                </div>
                <div className='w-full'>
                  <Label htmlFor='Address' className={'mb-3 !text-sm'}>
                    Address
                  </Label>
                  <Input
                    id='Address'
                    defaultValue='23 Holmes Avenue , Perlex Rd'
                    className={'h-11 pl-5 font-bold'}
                  />
                </div>
                <div className='w-full'>
                  <Label htmlFor='Delivery Date' className={'mb-3 !text-sm'}>
                    Delivery Date
                  </Label>
                  <DatePicker
                    id='Delivery Date'
                    defaultValue='Pick Up'
                    buttonClassName={'h-11 pl-5 w-full font-bold'}
                    initialDate={new Date()}
                  />
                </div>
                <div className='w-full'>
                  <Label htmlFor='Contact Person' className={'mb-3 !text-sm'}>
                    Contact Person
                  </Label>
                  <Input
                    id='Contact Person'
                    defaultValue='Pick Up'
                    className={'h-11 pl-5 font-bold'}
                  />
                </div>
                <div className='w-full'>
                  <Label htmlFor='Delivery By' className={'mb-3 !text-sm'}>
                    Delivery By
                  </Label>
                  <Select defaultValue='Hoilgo-Matthews'>
                    <SelectTrigger className={'!h-11 w-full pl-5 font-bold'}>
                      <SelectValue placeholder='Select Delivery By' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Hoilgo-Matthews'>Hoilgo Matthews</SelectItem>
                      <SelectItem value='Micheal-Jackson'>Micheal Jackson</SelectItem>
                      <SelectItem value='John-Doe'>John Doe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='flex gap-2 self-center sm:col-span-2'>
                  <Checkbox id='Add-Inspection-Report' defaultChecked />
                  <Label htmlFor='Add-Inspection-Report' className={'text-small'}>
                    Add Inspection Report
                  </Label>
                </div>
                <div className='w-full'>
                  <Label htmlFor='Inspection' className={'mb-3 !text-sm'}>
                    Inspection
                  </Label>
                  <Select>
                    <SelectTrigger className={'!h-11 w-full pl-5 font-bold'}>
                      <SelectValue placeholder='Search' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Inspection-1'>Inspection 1</SelectItem>
                      <SelectItem value='Inspection-2'>Inspection 2</SelectItem>
                      <SelectItem value='Inspection-3'>Inspection 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
          {/* Attachments  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Attachments </h6>
              <PlusCircle className='text-primary' />
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>No bookings</p>
            </div>
          </div>
          {/* Notify Customer  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Notify Customer</h6>
            </div>
            {/* content  */}
            <div className='mb-6 flex gap-2'>
              <Checkbox id='checkbox' defaultChecked />
              <Label htmlFor='checkbox' className={'text-small'}>
                Send delivery details to your customer now
              </Label>
            </div>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* Summary  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Summary</h6>
            </div>
            {/* content  */}
            <div className='space-y-5'>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-16'>Address</span>
                <span className='flex-1 text-end font-semibold'>
                  Fulfilling from P. O Box 30537
                </span>
              </p>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-16'>Items</span>
                <span className='flex-1 text-end font-semibold'>2 of 2 Items</span>
              </p>
              <Button className={'mt-5 w-full py-5'}>Save</Button>
            </div>
          </div>
        </div>
      </div>
      {/* Modals */}
      <Modal
        isOpen={editTrackingModal}
        onClose={() => setEditTrackingModal(false)}
        contentClassName={'max-w-full lg:max-w-[1024px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Tracking'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-10'>
          <div className='grid grid-cols-1 gap-8 sm:grid-cols-2'>
            <div className='w-full'>
              <Label htmlFor='trackingNumber' className={'mb-3 !text-sm'}>
                Tracking Number
              </Label>
              <Input
                id='trackingNumber'
                defaultValue='Type here'
                className={'h-11 pl-5 font-bold'}
              />
            </div>
            <div className='w-full'>
              <div className='flex items-end justify-between gap-2'>
                <div className='flex-1'>
                  <Label htmlFor='Shipping-Carrier' className={'mb-3 !text-sm'}>
                    Shipping Carrier
                  </Label>
                  <Select>
                    <SelectTrigger
                      customArrow={<ChevronsUpDown />}
                      className={'!h-11 w-full pl-5 font-bold'}
                    >
                      <SelectValue placeholder='Select shipping carrier' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='dhl'>DHL</SelectItem>
                      <SelectItem value='fedex'>FedEx</SelectItem>
                      <SelectItem value='ups'>UPS</SelectItem>
                      <SelectItem value='usps'>USPS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <span className='-mb-[3px] inline-block'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='52'
                    height='52'
                    viewBox='0 0 52 52'
                    fill='none'
                  >
                    <path
                      d='M24 0.5C36.9787 0.5 47.5 11.0213 47.5 24C47.5 36.9787 36.9787 47.5 24 47.5C11.0213 47.5 0.5 36.9787 0.5 24C0.5 11.0213 11.0213 0.5 24 0.5Z'
                      fill='#FCF2F2'
                      stroke='#F7D2D6'
                    />
                    <path
                      d='M31.5 18.9831C28.725 18.7081 25.9333 18.5664 23.15 18.5664C21.5 18.5664 19.85 18.6497 18.2 18.8164L16.5 18.9831'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M21.0781 18.143L21.2615 17.0513C21.3948 16.2596 21.4948 15.668 22.9031 15.668H25.0865C26.4948 15.668 26.6031 16.293 26.7281 17.0596L26.9115 18.143'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M29.7057 21.6172L29.1641 30.0089C29.0724 31.3172 28.9974 32.3339 26.6724 32.3339H21.3224C18.9974 32.3339 18.9224 31.3172 18.8307 30.0089L18.2891 21.6172'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M22.6094 27.75H25.3844'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M21.9219 24.418H26.0885'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          <p className='text-primary my-3'>+ Add Another Tracking Number</p>
        </ModalBody>
        <ModalFooter className={'justify-start'}>
          <Button className='sm:w-32'>Save</Button>
          <Button
            variant='outline'
            className={'sm:w-32'}
            onClick={() => setEditTrackingModal(false)}
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      <Modal
        isOpen={editDeliveryModal}
        onClose={() => setEditDeliveryModal(false)}
        contentClassName={'max-w-full lg:max-w-[1024px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Delivery'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-10'>
          <div>
            <div className='grid grid-cols-1 gap-8 sm:grid-cols-2'>
              <div className='w-full'>
                <Label htmlFor='title' className={'mb-3 !text-sm'}>
                  Title
                </Label>
                <Input
                  id='title'
                  defaultValue='Vehicle Pick up'
                  className={'h-11 pl-5 font-bold'}
                />
              </div>
              <div className='w-full'>
                <Label htmlFor='Delivery-Status' className={'mb-3 !text-sm'}>
                  Delivery Status
                </Label>
                <Select defaultValue='Vehicle-Pick-up'>
                  <SelectTrigger className={'!h-11 w-full pl-5 font-bold'}>
                    <SelectValue placeholder='Select Delivery Status' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Vehicle-Pick-up'>Vehicle Pick up</SelectItem>
                    <SelectItem value='Vehicle-Drop-off'>Vehicle Drop off</SelectItem>
                    <SelectItem value='Vehicle-Inspection'>Vehicle Inspection</SelectItem>
                    <SelectItem value='Vehicle-Delivery'>Vehicle Delivery</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className='w-full'>
                <Label htmlFor='Vehicle' className={'mb-3 !text-sm'}>
                  Vehicle
                </Label>
                <Input
                  id='Vehicle'
                  defaultValue='Search reg. no'
                  className={'h-11 pl-5 font-bold'}
                />
              </div>
              <div className='w-full'>
                <Label htmlFor='Delivery Method' className={'mb-3 !text-sm'}>
                  Delivery Method
                </Label>
                <Input
                  id='Delivery Method'
                  defaultValue='Pick Up'
                  className={'h-11 pl-5 font-bold'}
                />
              </div>
              <div className='w-full'>
                <Label htmlFor='Address' className={'mb-3 !text-sm'}>
                  Address
                </Label>
                <Input
                  id='Address'
                  defaultValue='23 Holmes Avenue , Perlex Rd'
                  className={'h-11 pl-5 font-bold'}
                />
              </div>
              <div className='w-full'>
                <Label htmlFor='Delivery Date' className={'mb-3 !text-sm'}>
                  Delivery Date
                </Label>
                <DatePicker
                  id='Delivery Date'
                  defaultValue='Pick Up'
                  buttonClassName={'h-11 pl-5 w-full font-bold'}
                  initialDate={new Date()}
                />
              </div>
              <div className='w-full'>
                <Label htmlFor='Contact Person' className={'mb-3 !text-sm'}>
                  Contact Person
                </Label>
                <Input
                  id='Contact Person'
                  defaultValue='Pick Up'
                  className={'h-11 pl-5 font-bold'}
                />
              </div>
              <div className='w-full'>
                <Label htmlFor='Delivery By' className={'mb-3 !text-sm'}>
                  Delivery By
                </Label>
                <Select defaultValue='Hoilgo-Matthews'>
                  <SelectTrigger className={'!h-11 w-full pl-5 font-bold'}>
                    <SelectValue placeholder='Select Delivery By' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Hoilgo-Matthews'>Hoilgo Matthews</SelectItem>
                    <SelectItem value='Micheal-Jackson'>Micheal Jackson</SelectItem>
                    <SelectItem value='John-Doe'>John Doe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter className={'justify-start'}>
          <Button className='sm:w-32'>Save</Button>
          <Button
            variant='outline'
            className={'sm:w-32'}
            onClick={() => setEditTrackingModal(false)}
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
