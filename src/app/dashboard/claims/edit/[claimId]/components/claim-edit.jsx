'use client'
import carImage from '@/assets/images/carImage.svg';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
import { CircleDollarSign, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export function ClaimEditPage() {
  const [adjustmentModal, setAdjustmentModal] = useState(false);
  return (
    <div className='w-full'>
      {/* claim edit form  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11 overflow-auto'>
          {/* add items  */}
          <div className='space-y-3'>
            <div className='flex items-center justify-between gap-5'>
              <h6 className='text-heading text-lg font-bold'>Add Item</h6>
              <p className='text-small text-sm'>Add custom items</p>
            </div>
            <div className='relative'>
              <Input placeholder='search' className={'h-[51px] rounded-xl pl-10'} />
              <Button
                size={'icon'}
                className='bg-primary absolute top-[7px] right-[7px] rounded-xl px-6 text-white'
              >
                <Search size={32} />
              </Button>
            </div>
          </div>
          {/* table  */}
          <div className='overflow-x-auto'>
            <DataTable className='overflow-hidden rounded-lg md:rounded-xl'>
              <DataTableContent>
                <DataTableHeader>
                  <DataTableRow isHeader className={'border-b dark:bg-gray-900'}>
                    <DataTableHead className='text-small min-w-72 !text-xs font-normal whitespace-nowrap'>
                      Item description
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Quantity
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Rate
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Contribution
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Excess
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-28 !text-xs font-normal'>
                      Tax
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Vendor
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Total
                    </DataTableHead>
                  </DataTableRow>
                </DataTableHeader>
                <DataTableBody>
                  {[{}, {}].map((report, index) => (
                    <DataTableRow key={report.id + index} className='border-b'>
                      <DataTableCell className='min-w-72'>
                        <div className='flex items-center gap-3'>
                          <Image
                            src={carImage}
                            width={28}
                            height={20}
                            alt='car image'
                            className='bg-primary/10 min-w-14 rounded-lg p-2'
                          />
                          <div>
                            <p className='text-paragraph text-sm font-medium'>Car Repair</p>
                            <p className='text-small text-xs'>2018 Toyota Hilux ALC1805ZM</p>
                          </div>
                        </div>
                        <div className='my-2 flex items-center gap-3'>
                          <p className='text-primary text-sm font-medium'>Change vehicle</p>
                          <p className='text-small text-sm font-medium'>Remove vehicle</p>
                        </div>
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='1' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='3455' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='3455' />
                      </DataTableCell>
                      <DataTableCell className='min-w-24'>
                        <span className='flex items-center gap-1'>
                          <Input defaultValue='0' />
                          <span>%</span>
                        </span>
                      </DataTableCell>
                      <DataTableCell className={'min-w-28'}>
                        <Input defaultValue='Vat 16%' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='0' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='3455' />
                      </DataTableCell>
                    </DataTableRow>
                  ))}
                </DataTableBody>
              </DataTableContent>
            </DataTable>
          </div>

          {/* Payment pending  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Payment</h6>
            </div>
            {/* content  */}
            <div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Subtotal</p>
                <p className='text-small justify-self-center text-sm'>3 Items</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 37,455.00</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Excess</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Contribution</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <button className='text-sm text-primary mb-4' onClick={() => setAdjustmentModal(true)}>Add Adjustment</button>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Estimated Tax</p>
                <p className='text-small justify-self-center text-sm'>Vat 16%</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
              <div className='flex items-center justify-between gap-4'>
                <p className='text-heading font-bold'>Total (ZMW)</p>
                <p className='text-primary font-bold'>ZK 43449.80</p>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Payable by customer</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 500.00</p>
              </div>
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Paid by customer</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 0.00</p>
              </div>
              <div className='bg-primary/10 flex items-center justify-center gap-3 rounded-xl px-4 py-2'>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='21'
                    height='19'
                    viewBox='0 0 21 19'
                    fill='none'
                  >
                    <path
                      d='M10.168 6.875V11.4583'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M10.1662 18.2494H4.61116C1.43032 18.2494 0.101158 15.976 1.64116 13.1985L4.50116 8.04688L7.19616 3.20688C8.82782 0.264375 11.5045 0.264375 13.1362 3.20688L15.8312 8.05604L18.6912 13.2077C20.2312 15.9852 18.8928 18.2585 15.7212 18.2585H10.1662V18.2494Z'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M10.1602 14.207H10.1684'
                      stroke='#CA2026'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
                <span className='text-paragraph text-sm font-medium'>
                  Taxes may be estimates until the estimate is updated
                </span>
              </div>
            </div>
          </div>
          {/* Reason For Edit  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Reason For Edit</h6>
            </div>
            {/* content  */}
            <div className=''>
              <div className='relative'>
                <Label htmlFor='edit-reason' className='text-small !text-sm'>
                  Reason for edit
                </Label>
                <Input
                  id='edit-reason'
                  placeholder='Customer Changed or Canceled Request'
                  className={'font-sm my-2 border-[2px] pl-10 text-base'}
                />
                <span className='absolute top-[30px] left-2.5'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='21'
                    height='21'
                    viewBox='0 0 21 21'
                    fill='none'
                  >
                    <path
                      d='M19.3333 8.33333V12.9167C19.3333 17.5 17.5 19.3333 12.9167 19.3333H7.41667C2.83333 19.3333 1 17.5 1 12.9167V7.41667C1 2.83333 2.83333 1 7.41667 1H12'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M19.3333 8.33333H15.6667C12.9167 8.33333 12 7.41667 12 4.66667V1L19.3333 8.33333Z'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M5.58594 11.0859H11.0859'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M5.58594 14.75H9.2526'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </div>
              <p className='text-small !text-xs'>Only you and your staff can see this reason.</p>
            </div>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* Policy Details */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Summary</h6>
            </div>
            {/* content  */}
            <div className='space-y-4'>
              <div className='flex items-center gap-4 text-sm'>
                <span className='text-small w-1/2'>Updated total</span>
                <span className='text-paragraph w-1/2 font-medium'>ZMW 4,007.80</span>
              </div>
              <div className='flex items-center gap-4 text-sm'>
                <span className='text-small w-1/2'>Payable by customer</span>
                <span className='text-paragraph w-1/2 font-medium'>ZMW 0.00</span>
              </div>
              <div className='flex items-center gap-4 text-sm'>
                <span className='text-small w-1/2'>Paid by customer</span>
                <span className='text-paragraph w-1/2 font-medium'>ZMW 0.00</span>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
              <div className='flex items-center gap-4 text-sm'>
                <span className='text-small w-1/2 text-base font-medium'>Amount to collect</span>
                <span className='text-paragraph text-primary w-1/2 text-base font-medium'>
                  ZK 4007.80
                </span>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>

              <p className='text-small text-sm'>
                Your request will be updated when you send the estimate
              </p>

              <Link href={`/dashboard/orders/1004`}>
                <Button className={'mt-6 w-full'}>Update Claim</Button></Link>
            </div>
          </div>
        </div>
      </div>
      <Modal
        isOpen={adjustmentModal}
        onClose={() => setAdjustmentModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Adjustment'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='my-4 md:flex gap-4'>
            <div className='relative flex-1'>
              <Label htmlFor='Reason for Cancellation' className='text-small !text-sm'>
                Title
              </Label>
              <Input
                id='Reason for Cancellation'
                placeholder='Additional excess'
                className={'font-sm my-2 border pl-10 text-base'}
              />
              <span className='absolute top-[30px] left-2.5'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='21'
                  viewBox='0 0 21 21'
                  fill='none'
                >
                  <path
                    d='M19.3333 8.33333V12.9167C19.3333 17.5 17.5 19.3333 12.9167 19.3333H7.41667C2.83333 19.3333 1 17.5 1 12.9167V7.41667C1 2.83333 2.83333 1 7.41667 1H12'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M19.3333 8.33333H15.6667C12.9167 8.33333 12 7.41667 12 4.66667V1L19.3333 8.33333Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58594 11.0859H11.0859'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58594 14.75H9.2526'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative flex-1'>
              <Label htmlFor='Type Notes' className='text-small !text-sm'>
                Price
              </Label>
              <Input
                id='Type Notes'
                placeholder='ZK 800'
                className={'font-sm my-2 border pl-10 text-base w-full'}
              />
              <span className='absolute top-[30px] left-2.5 text-primary'>
                <CircleDollarSign className='w-5 h-5' />
              </span>
            </div>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'} onClick={() => setAdjustmentModal(false)}>Done</Button>
            <Button className={'sm:w-40'} variant={'outline'} onClick={() => setAdjustmentModal(false)}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}
