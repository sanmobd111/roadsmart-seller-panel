'use client';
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
import { Checkbox } from '@/components/ui/checkbox';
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
import { cn } from '@/lib/utils';
import { ChevronsUpDown, Search } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

export function RequestEditForm() {
  const [addCustomItemModal, setAddCustomItemModal] = React.useState(false);
  const [addVehicleModal, setAddVehicleModal] = React.useState(false);
  return (
    <div className='w-full'>
      {/* request edit form  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11 overflow-auto'>
          {/* add items  */}
          <div className='space-y-3'>
            <div className='flex items-center justify-between gap-5'>
              <h6 className='text-heading text-lg font-bold'>Add Item</h6>
              <p
                className='text-primary cursor-pointer text-sm'
                onClick={() => setAddCustomItemModal(true)}
              >
                Add custom items
              </p>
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
                      Discount
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-28 !text-xs font-normal'>
                      Tax
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Amount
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
                            <p className='text-paragraph text-sm font-medium'>
                              Bosch Front Brake Discs
                            </p>
                            <p className='text-small text-xs'>Mercedes Benz C200 ALX1800</p>
                          </div>
                        </div>
                        <div className='my-2 flex items-center gap-3'>
                          <p
                            className='text-primary cursor-pointer text-sm font-medium'
                            onClick={() => setAddVehicleModal(true)}
                          >
                            Change vehicle
                          </p>
                          <p className='text-small text-sm font-medium'>Remove vehicle</p>
                        </div>
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='1' />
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
                        <span className='!text-sm whitespace-nowrap'>Zk 3,750</span>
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
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 37,455.00</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Add Shipping fee</p>
                <p className='text-small justify-self-center text-sm'>No shipping fee</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 0.00</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Taxes</p>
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
                <p className='text-small text-sm'>Paid by customer</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 0.00</p>
              </div>
              <div className='mb-4 flex items-center gap-2'>
                <Checkbox id='paydue' />
                <Label htmlFor='paydue' className='!text-small !text-sm'>
                  Payment due later
                </Label>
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

              <div className='flex items-center gap-2'>
                <Checkbox id='sendEstimate' defaultChecked />
                <Label htmlFor='sendEstimate' className='!text-small !text-sm'>
                  Send estimate to customer
                </Label>
              </div>

              <Button className={'mt-2 w-full'}>Update Request</Button>
            </div>
          </div>
        </div>
      </div>
      {/* add custom item modal  */}
      <Modal
        isOpen={addCustomItemModal}
        onClose={() => setAddCustomItemModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add custom item'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='grid grid-cols-1 gap-4 lg:grid-cols-3'>
            <div className='relative w-full'>
              <Label htmlFor='item-name' className={'mb-3 !text-sm'}>
                Item Name
              </Label>
              <Input
                defaultValue='Rear Brake Discs'
                className={'!h-11 w-full pl-10 font-semibold'}
              />
              <span className='absolute top-[37px] left-2.5'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M2.90625 6.82031L11.0004 11.5045L19.0396 6.84781'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M11 19.8103V11.4961'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M9.10307 2.27318L4.20807 4.98652C3.09891 5.60068 2.19141 7.14068 2.19141 8.40568V13.5849C2.19141 14.8499 3.09891 16.3899 4.20807 17.004L9.10307 19.7265C10.1481 20.304 11.8622 20.304 12.9072 19.7265L17.8022 17.004C18.9114 16.3899 19.8189 14.8499 19.8189 13.5849V8.40568C19.8189 7.14068 18.9114 5.60068 17.8022 4.98652L12.9072 2.26402C11.8531 1.68652 10.1481 1.68652 9.10307 2.27318Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Price' className={'mb-3 !text-sm'}>
                Price
              </Label>
              <Input defaultValue='ZK 1,500.00' className={'!h-11 w-full pl-10 font-semibold'} />
              <span className='absolute top-[37px] left-2.5'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M7.94922 13.1341C7.94922 14.3166 8.85672 15.2699 9.98422 15.2699H12.2851C13.2659 15.2699 14.0634 14.4357 14.0634 13.4091C14.0634 12.2907 13.5776 11.8966 12.8534 11.6399L9.15922 10.3566C8.43505 10.0999 7.94922 9.70573 7.94922 8.5874C7.94922 7.56073 8.74672 6.72656 9.72755 6.72656H12.0284C13.1559 6.72656 14.0634 7.6799 14.0634 8.8624'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M11 5.5V16.5'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.9987 20.1693C16.0613 20.1693 20.1654 16.0652 20.1654 11.0026C20.1654 5.93999 16.0613 1.83594 10.9987 1.83594C5.93609 1.83594 1.83203 5.93999 1.83203 11.0026C1.83203 16.0652 5.93609 20.1693 10.9987 20.1693Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Quantity' className={'mb-3 !text-sm'}>
                Quantity
              </Label>
              <Input defaultValue='2' className={'!h-11 w-full pl-10 font-semibold'} />
              <span className='absolute top-[37px] left-2.5'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M19.8539 9.56997L18.9555 13.4016C18.1855 16.7108 16.6639 18.0491 13.8039 17.7741C13.3455 17.7375 12.8505 17.655 12.3189 17.5266L10.7789 17.16C6.95636 16.2525 5.77386 14.3641 6.6722 10.5325L7.57053 6.69163C7.75386 5.91247 7.97386 5.23413 8.24886 4.67497C9.32136 2.45663 11.1455 1.8608 14.2072 2.58497L15.738 2.94247C19.5789 3.8408 20.7522 5.7383 19.8539 9.56997Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M13.8048 17.771C13.2365 18.156 12.5215 18.4769 11.6507 18.761L10.2023 19.2377C6.56316 20.411 4.64732 19.4302 3.46482 15.791L2.29149 12.1702C1.11816 8.53104 2.08982 6.60604 5.72899 5.43271L7.17732 4.95604C7.55316 4.83687 7.91066 4.73604 8.24982 4.67188C7.97482 5.23104 7.75482 5.90938 7.57149 6.68854L6.67316 10.5294C5.77482 14.361 6.95733 16.2494 10.7798 17.1569L12.3198 17.5235C12.8515 17.6519 13.3465 17.7344 13.8048 17.771Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <div className='flex flex-wrap gap-6 md:gap-16'>
            <div className='mb-4 flex items-center gap-2'>
              <Checkbox id='taxable' />
              <Label htmlFor='taxable' className='!text-small !text-sm'>
                Item is a taxable
              </Label>
            </div>
            <div className='mb-4 flex items-center gap-2'>
              <Checkbox defaultChecked id='physicalProduct' />
              <Label htmlFor='physicalProduct' className='!text-small !text-sm'>
                Item is physical product
              </Label>
            </div>
          </div>
          <div className='relative w-full'>
            <Label htmlFor='Item Weight (Optional)' className={'mb-3 !text-sm'}>
              Item Weight (Optional)
            </Label>
            <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
              <div className='relative w-full'>
                <Input defaultValue='2' className={'!h-11 w-full pl-10 font-semibold'} />
                <span className='absolute top-[11px] left-2.5'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='22'
                    height='22'
                    viewBox='0 0 22 22'
                    fill='none'
                  >
                    <path
                      d='M9.16667 20.1693H12.8333C17.4167 20.1693 19.25 18.3359 19.25 13.7526V8.2526C19.25 3.66927 17.4167 1.83594 12.8333 1.83594H9.16667C4.58333 1.83594 2.75 3.66927 2.75 8.2526V13.7526C2.75 18.3359 4.58333 20.1693 9.16667 20.1693Z'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M15.8125 7.59828C13.0717 5.15995 8.92833 5.15995 6.1875 7.59828L8.18583 10.8066C9.79 9.37661 12.21 9.37661 13.8142 10.8066L15.8125 7.59828Z'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </div>
              <Select defaultValue='kg'>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='opacity-50' />}
                  className={'relative !h-11 w-full pl-10 font-semibold'}
                >
                  <SelectValue placeholder='weight unit' />
                  <span className='absolute top-[13px] left-2.5'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='22'
                      height='22'
                      viewBox='0 0 22 22'
                      fill='none'
                    >
                      <path
                        d='M9.16667 20.1693H12.8333C17.4167 20.1693 19.25 18.3359 19.25 13.7526V8.2526C19.25 3.66927 17.4167 1.83594 12.8333 1.83594H9.16667C4.58333 1.83594 2.75 3.66927 2.75 8.2526V13.7526C2.75 18.3359 4.58333 20.1693 9.16667 20.1693Z'
                        stroke='#D93243'
                        strokeWidth='1.5'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M15.8125 7.59828C13.0717 5.15995 8.92833 5.15995 6.1875 7.59828L8.18583 10.8066C9.79 9.37661 12.21 9.37661 13.8142 10.8066L15.8125 7.59828Z'
                        stroke='#D93243'
                        strokeWidth='1.5'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                  </span>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='kg'>kg</SelectItem>
                  <SelectItem value='g'>g</SelectItem>
                  <SelectItem value='lbs'>lbs</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <small className='text-small mt-2 inline-block text-xs'>
              Used to calculate shipping rates accurately
            </small>
            <div className='my-4 flex items-center gap-2'>
              <Checkbox defaultChecked id='vehicleProduct' />
              <Label htmlFor='vehicleProduct' className='!text-small !text-sm'>
                Item is for vehicle
              </Label>
            </div>
            {/* divider  */}
            <span className='mb-4 block h-px w-full bg-gray-300 dark:bg-gray-800'></span>
            <div className='relative shadow-[0px_2px_20px_0px_#1c1c1c0a]'>
              <Input placeholder='Search license plate...' className={'!h-11 rounded-lg pl-10'} />
              <span className='text-primary absolute top-2.5 left-4'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M10.0898 18.332C14.6462 18.332 18.3398 14.6384 18.3398 10.082C18.3398 5.52568 14.6462 1.83203 10.0898 1.83203C5.53349 1.83203 1.83984 5.52568 1.83984 10.082C1.83984 14.6384 5.53349 18.332 10.0898 18.332Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M17.3498 18.9661C17.8356 20.4327 18.9448 20.5794 19.7973 19.2961C20.5765 18.1227 20.0631 17.1602 18.6515 17.1602C17.6065 17.1511 17.0198 17.9669 17.3498 18.9661Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <div className='my-5 flex items-center justify-center gap-4'>
            <Button variant={'outline'} className={'sm:w-40'}>
              Cancel
            </Button>
            <Button className={'sm:w-40'}>Add Item</Button>
          </div>
        </ModalBody>
      </Modal>
      {/* add/change vehicle item modal  */}
      <Modal
        isOpen={addVehicleModal}
        onClose={() => setAddVehicleModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Vehicle'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='relative'>
            <Input placeholder='search' className={'rounded-lg pl-16'} />
            <Search size={18} className='text-primary absolute top-2.5 left-6' />
          </div>
          <div>
            {[{}, {}, {}].map((vehicle, index) => (
              <div
                key={index}
                className={cn(
                  'flex flex-wrap items-center justify-between gap-5 py-2',
                  index === 0 ? '' : 'border-t',
                )}
              >
                <div className='flex items-center gap-4'>
                  <Image
                    src={carImage}
                    width={300}
                    height={200}
                    className='bg-primary/5 w-20 rounded-lg p-2'
                  />
                  <div className='flex min-w-40 flex-col items-start'>
                    <p className='text-heading text-start font-semibold'>Bosch Front Brake Discs</p>
                  </div>
                </div>
                <p className='text-paragraph font-medium whitespace-nowrap'>ALC 2323</p>
              </div>
            ))}
          </div>
          <Button className={'sm:w-44'}>Add Vehicle</Button>
        </ModalBody>
        <ModalFooter className={'mt-5 justify-start px-10'}></ModalFooter>
      </Modal>
    </div>
  );
}
