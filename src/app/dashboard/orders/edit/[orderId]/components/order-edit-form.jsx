'use client';
import carImage from '@/assets/images/carImage.svg';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableFooter,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker } from '@/components/ui/date-inputs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  BadgeDollarSign,
  BadgePercent,
  ChevronsUpDown,
  Lock,
  Search,
  TriangleAlert,
} from 'lucide-react';
import Image from 'next/image';
import React from 'react';

export function OrderEditForm() {
  const [addCustomItemModal, setAddCustomItemModal] = React.useState(false);
  const [addVehicleModal, setAddVehicleModal] = React.useState(false);
  const [addProductModal, setAddProductModal] = React.useState(false);
  const [shippingFeeModal, setAddShippingFeeModal] = React.useState(false);
  const [applyDiscountModal, setApplyDiscountModal] = React.useState(false);
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [addPaymentTermModal, setAddPaymentTermModal] = React.useState(false);
  const [editPaymentTermModal, setEditPaymentTermModal] = React.useState(false);

  return (
    <div className='w-full'>
      {/* request edit form  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11 overflow-auto'>
          {/* Unfulfilled  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between overflow-hidden'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Unfulfilled</h6>
              <div className='flex items-center gap-8'>
                <p
                  className='text-primary cursor-pointer text-sm whitespace-nowrap'
                  onClick={() => setAddProductModal(true)}
                >
                  Add Product
                </p>
                <p
                  className='text-primary cursor-pointer text-sm whitespace-nowrap'
                  onClick={() => setAddCustomItemModal(true)}
                >
                  Add Custom Item
                </p>
              </div>
            </div>
            {/* table content  */}
            <div className='w-full'>
              <div className='overflow-x-auto'>
                <DataTable className='overflow-hidden rounded-lg md:rounded-xl'>
                  <DataTableContent>
                    <DataTableHeader>
                      <DataTableRow isHeader className={'border-b dark:bg-gray-900'}>
                        <DataTableHead className='text-small min-w-72 bg-transparent !text-xs font-normal whitespace-nowrap'>
                          Item description
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-24 bg-transparent !text-xs font-normal'>
                          Quantity
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-24 bg-transparent !text-xs font-normal'>
                          Rate
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-24 bg-transparent !text-xs font-normal'>
                          Discount
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-28 bg-transparent !text-xs font-normal'>
                          Tax
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-24 bg-transparent !text-xs font-normal'>
                          Amount
                        </DataTableHead>
                      </DataTableRow>
                    </DataTableHeader>
                    <DataTableBody>
                      {[{}, {}].map((report, index) => (
                        <DataTableRow key={report.id + index} className='border-b'>
                          <DataTableCell className='min-w-72'>
                            {index !== 1 ? (
                              <div>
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
                              </div>
                            ) : (
                              <div>
                                <div className='flex items-center gap-3'>
                                  <Image
                                    src={carImage}
                                    width={28}
                                    height={20}
                                    alt='car image'
                                    className='bg-primary/10 min-w-14 rounded-lg p-2'
                                  />
                                  <div>
                                    <p className='text-paragraph flex items-center gap-1.5 text-sm font-medium whitespace-nowrap'>
                                      <span>Bosch Front Brake Discs</span>
                                      <Popover>
                                        <PopoverTrigger>
                                          <BadgePercent
                                            size={20}
                                            className='text-paragraph cursor-pointer'
                                          />
                                        </PopoverTrigger>
                                        <PopoverContent
                                          align='start'
                                          className={'space-y-4 rounded-xl border-0'}
                                        >
                                          <div className='w-full'>
                                            <Label
                                              htmlFor='discountType'
                                              className={'text-small mb-2 !text-sm'}
                                            >
                                              Discount Type
                                            </Label>
                                            <Select>
                                              <SelectTrigger
                                                customArrow={
                                                  <ChevronsUpDown className='opacity-50' />
                                                }
                                                className={'text-heading w-full'}
                                              >
                                                <SelectValue placeholder='Select type' />
                                              </SelectTrigger>
                                              <SelectContent>
                                                <SelectItem value='percentage'>
                                                  Percentage
                                                </SelectItem>
                                                <SelectItem value='fixed'> Fixed</SelectItem>
                                                <SelectItem value='no-claim'> No Claim</SelectItem>
                                              </SelectContent>
                                            </Select>
                                          </div>
                                          <div className='relative w-full'>
                                            <Label
                                              htmlFor='value'
                                              className={'text-small mb-2 !text-sm'}
                                            >
                                              Value (per unit)
                                            </Label>
                                            <Input
                                              id='value'
                                              className={'text-heading pr-11 pl-6'}
                                              placeholder='0.00'
                                            />
                                            <span className='text-small absolute bottom-[7.7px] left-2 text-sm'>
                                              $
                                            </span>
                                            <span className='text-small absolute right-[7px] bottom-2 text-sm'>
                                              USD
                                            </span>
                                          </div>
                                          <div className='w-full'>
                                            <Label
                                              htmlFor='reason-for-discount'
                                              className={'text-small mb-2 !text-sm'}
                                            >
                                              Reason for discount
                                            </Label>
                                            <Input
                                              id='reason-for-discount'
                                              className={'text-heading'}
                                            />
                                            <p className='text-small mt-1 text-xs'>
                                              Visible to customer
                                            </p>
                                          </div>
                                          <Button
                                            className={'w-full disabled:bg-neutral-500'}
                                            size={'sm'}
                                            disabled
                                          >
                                            Done
                                          </Button>
                                        </PopoverContent>
                                      </Popover>
                                    </p>
                                    <p className='flex items-center gap-1.5 py-px font-semibold'>
                                      <Lock size={16} className='text-paragraph' />
                                      <span className='text-xs text-blue-500'>$425.00</span>
                                      <span className='text-paragraph text-xs line-through'>
                                        $500.00
                                      </span>
                                    </p>
                                    <p className='flex items-center gap-1.5 py-px font-semibold'>
                                      <BadgePercent size={16} className='text-paragraph' />
                                      <span className='text-paragraph text-xs whitespace-nowrap'>
                                        No Claim Discount (-$75.00)
                                      </span>
                                    </p>
                                  </div>
                                </div>
                                <div className='my-2 flex items-center gap-3'>
                                  <p
                                    className='text-primary cursor-pointer text-sm font-medium'
                                    onClick={() => setAddVehicleModal(true)}
                                  >
                                    Add vehicle
                                  </p>
                                </div>
                              </div>
                            )}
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
            </div>
          </div>
          {/* fulfilled  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between overflow-hidden'>
            {/* head  */}
            <div className='flex flex-wrap items-center justify-between gap-4'>
              <h6 className='text-heading text-lg font-bold'>Fulfilled</h6>
            </div>
            {/* table content  */}
            <div className='w-full'>
              <div className='overflow-x-auto'>
                <DataTable className='overflow-hidden rounded-lg md:rounded-xl'>
                  <DataTableContent>
                    <DataTableHeader>
                      <DataTableRow isHeader className={'border-b dark:bg-gray-900'}>
                        <DataTableHead className='text-small min-w-72 bg-transparent !text-xs font-normal whitespace-nowrap'>
                          Item description
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-24 bg-transparent !text-xs font-normal'>
                          Quantity
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-24 bg-transparent !text-xs font-normal'>
                          Rate
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-24 bg-transparent !text-xs font-normal'>
                          Discount
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-28 bg-transparent !text-xs font-normal'>
                          Tax
                        </DataTableHead>
                        <DataTableHead className='text-small min-w-24 bg-transparent !text-xs font-normal'>
                          Amount
                        </DataTableHead>
                      </DataTableRow>
                    </DataTableHeader>
                    <DataTableBody>
                      {[{}].map((report, index) => (
                        <DataTableRow key={report.id + index} className='border-b'>
                          <DataTableCell className='min-w-72'>
                            <div>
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
                                <p className='text-small text-sm font-medium'>Add vehicle</p>
                              </div>
                            </div>
                          </DataTableCell>
                          <DataTableCell className={'min-w-24'}>
                            <Input defaultValue='1' disabled />
                          </DataTableCell>
                          <DataTableCell className={'min-w-24'}>
                            <Input defaultValue='3455' disabled />
                          </DataTableCell>
                          <DataTableCell className='min-w-24'>
                            <span className='flex items-center gap-1'>
                              <Input defaultValue='0' disabled />
                              <span>%</span>
                            </span>
                          </DataTableCell>
                          <DataTableCell className={'min-w-28'}>
                            <Input defaultValue='Vat 16%' disabled />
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
            </div>
          </div>
          {/* Payment pending  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Payment</h6>
              <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                <PopoverTrigger>
                  <span className='cursor-pointer'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='24'
                      height='24'
                      viewBox='0 0 24 24'
                      fill='none'
                    >
                      <path
                        d='M5 10C3.9 10 3 10.9 3 12C3 13.1 3.9 14 5 14C6.1 14 7 13.1 7 12C7 10.9 6.1 10 5 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M19 10C17.9 10 17 10.9 17 12C17 13.1 17.9 14 19 14C20.1 14 21 13.1 21 12C21 10.9 20.1 10 19 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                    </svg>
                  </span>
                </PopoverTrigger>
                <PopoverContent align='end' className={'w-fit rounded-2xl border-0 px-6'}>
                  <div className='flex flex-col gap-4'>
                    <div
                      onClick={() => {
                        setPopoverOpen(false);
                        setAddPaymentTermModal(true);
                      }}
                      className='flex cursor-pointer items-center gap-4 select-none'
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='44'
                        height='44'
                        viewBox='0 0 44 44'
                        fill='none'
                      >
                        <rect width='44' height='44' rx='10' fill='#FCF2F2' />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M11 14.0492C11.1811 13.6865 11.4762 13.5753 11.8744 13.5782C13.8936 13.5919 15.9134 13.5845 17.9326 13.5845C17.9899 13.5845 18.0472 13.5828 18.1045 13.5851C18.4827 13.6 18.7692 13.883 18.7663 14.2377C18.7635 14.5964 18.4804 14.8743 18.0959 14.8749C16.5918 14.8783 15.0883 14.8766 13.5842 14.8766C13.163 14.8766 12.7419 14.8766 12.3064 14.8766C12.3064 19.6267 12.3064 24.3567 12.3064 29.1206C12.3866 29.1206 12.4697 29.1206 12.5528 29.1206C14.3864 29.1206 16.2194 29.1194 18.0529 29.1211C18.5515 29.1217 18.8672 29.5091 18.7354 29.9485C18.6489 30.2368 18.4019 30.4098 18.0627 30.4115C17.461 30.4144 16.8594 30.4121 16.2578 30.4121C14.7966 30.4121 13.3361 30.4023 11.875 30.4184C11.4762 30.423 11.1822 30.3084 11 29.9474C11 24.6484 11 19.3488 11 14.0492Z'
                          fill='#CA2026'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M33.0015 29.9066C32.8582 30.2859 32.5803 30.4205 32.1809 30.4188C30.105 30.4091 28.0291 30.4154 25.9531 30.4137C25.4569 30.4131 25.1372 30.024 25.2644 29.5857C25.348 29.2963 25.5915 29.1244 25.933 29.1233C26.8567 29.121 27.7798 29.1227 28.7035 29.1227C29.6197 29.1227 30.5359 29.1227 31.4521 29.1227C31.5295 29.1227 31.6068 29.1227 31.6962 29.1227C31.6962 24.3715 31.6962 19.6431 31.6962 14.8787C31.616 14.8787 31.5335 14.8787 31.451 14.8787C29.6397 14.8787 27.8291 14.8793 26.0179 14.877C25.8981 14.877 25.7709 14.8736 25.6592 14.8358C25.3836 14.7424 25.2088 14.4559 25.2374 14.1814C25.2684 13.8846 25.485 13.6497 25.7835 13.5987C25.8672 13.5843 25.9542 13.5872 26.0402 13.5872C28.0875 13.5866 30.1348 13.5918 32.1821 13.582C32.5809 13.5803 32.8594 13.7144 33.0015 14.0943C33.0015 19.3647 33.0015 24.6356 33.0015 29.9066Z'
                          fill='#CA2026'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M21.8278 33C21.4691 32.8315 21.3471 32.5542 21.3477 32.1566C21.3568 25.3855 21.3568 18.6151 21.3477 11.844C21.3471 11.4458 21.4686 11.1685 21.8278 11C21.9424 11 22.057 11 22.1716 11C22.5332 11.1673 22.6524 11.4475 22.6518 11.844C22.6432 18.6076 22.6432 25.3712 22.6524 32.1348C22.6529 32.5376 22.5429 32.8287 22.1722 33C22.057 33 21.9424 33 21.8278 33Z'
                          fill='#CA2026'
                        />
                      </svg>
                      <span className='text-paragraph text-sm'>Add Payment Term</span>
                    </div>
                    <div
                      onClick={() => {
                        setPopoverOpen(false);
                        setEditPaymentTermModal(true);
                      }}
                      className='flex cursor-pointer items-center gap-4 select-none'
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='44'
                        height='44'
                        viewBox='0 0 44 44'
                        fill='none'
                      >
                        <rect width='44' height='44' rx='10' fill='#FCF2F2' />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M11 14.0492C11.1811 13.6865 11.4762 13.5753 11.8744 13.5782C13.8936 13.5919 15.9134 13.5845 17.9326 13.5845C17.9899 13.5845 18.0472 13.5828 18.1045 13.5851C18.4827 13.6 18.7692 13.883 18.7663 14.2377C18.7635 14.5964 18.4804 14.8743 18.0959 14.8749C16.5918 14.8783 15.0883 14.8766 13.5842 14.8766C13.163 14.8766 12.7419 14.8766 12.3064 14.8766C12.3064 19.6267 12.3064 24.3567 12.3064 29.1206C12.3866 29.1206 12.4697 29.1206 12.5528 29.1206C14.3864 29.1206 16.2194 29.1194 18.0529 29.1211C18.5515 29.1217 18.8672 29.5091 18.7354 29.9485C18.6489 30.2368 18.4019 30.4098 18.0627 30.4115C17.461 30.4144 16.8594 30.4121 16.2578 30.4121C14.7966 30.4121 13.3361 30.4023 11.875 30.4184C11.4762 30.423 11.1822 30.3084 11 29.9474C11 24.6484 11 19.3488 11 14.0492Z'
                          fill='#CA2026'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M33.0015 29.9066C32.8582 30.2859 32.5803 30.4205 32.1809 30.4188C30.105 30.4091 28.0291 30.4154 25.9531 30.4137C25.4569 30.4131 25.1372 30.024 25.2644 29.5857C25.348 29.2963 25.5915 29.1244 25.933 29.1233C26.8567 29.121 27.7798 29.1227 28.7035 29.1227C29.6197 29.1227 30.5359 29.1227 31.4521 29.1227C31.5295 29.1227 31.6068 29.1227 31.6962 29.1227C31.6962 24.3715 31.6962 19.6431 31.6962 14.8787C31.616 14.8787 31.5335 14.8787 31.451 14.8787C29.6397 14.8787 27.8291 14.8793 26.0179 14.877C25.8981 14.877 25.7709 14.8736 25.6592 14.8358C25.3836 14.7424 25.2088 14.4559 25.2374 14.1814C25.2684 13.8846 25.485 13.6497 25.7835 13.5987C25.8672 13.5843 25.9542 13.5872 26.0402 13.5872C28.0875 13.5866 30.1348 13.5918 32.1821 13.582C32.5809 13.5803 32.8594 13.7144 33.0015 14.0943C33.0015 19.3647 33.0015 24.6356 33.0015 29.9066Z'
                          fill='#CA2026'
                        />
                        <path
                          fillRule='evenodd'
                          clipRule='evenodd'
                          d='M21.8278 33C21.4691 32.8315 21.3471 32.5542 21.3477 32.1566C21.3568 25.3855 21.3568 18.6151 21.3477 11.844C21.3471 11.4458 21.4686 11.1685 21.8278 11C21.9424 11 22.057 11 22.1716 11C22.5332 11.1673 22.6524 11.4475 22.6518 11.844C22.6432 18.6076 22.6432 25.3712 22.6524 32.1348C22.6529 32.5376 22.5429 32.8287 22.1722 33C22.057 33 21.9424 33 21.8278 33Z'
                          fill='#CA2026'
                        />
                      </svg>
                      <span className='text-paragraph text-sm'>Edit Payment Term</span>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            {/* content  */}
            <div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Subtotal</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 37,455.00</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p
                  className='text-primary cursor-pointer text-sm'
                  onClick={() => setAddShippingFeeModal(true)}
                >
                  Add Shipping fee
                </p>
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
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Balance</p>
                <p className='text-small justify-self-center text-sm'>Due May 5, 2025</p>
                <p></p>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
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
                  Taxes may be estimates until the order is updated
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
          {/* Summary */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Summary</h6>
            </div>
            {/* content  */}
            <div className='space-y-4'>
              <div className='flex items-center gap-4 text-sm'>
                <span className='text-small w-1/2'>Address</span>
                <span className='text-paragraph w-1/2 font-medium'>
                  Fulfilling from P. O Box 30537
                </span>
              </div>
              <div className='flex items-center gap-4 text-sm'>
                <span className='text-small w-1/2'>Items</span>
                <span className='text-paragraph w-1/2 font-medium'>2 of 2 Items</span>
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

              <Button className={'mt-2 w-full'}>Update Order</Button>
            </div>
          </div>
          <Button onClick={() => setApplyDiscountModal(true)}>Apply Discount</Button>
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
          <div className='grid grid-cols-1 gap-4 lg:grid-cols-15'>
            <div className='relative w-full lg:col-span-4'>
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
            <div className='relative w-full lg:col-span-3'>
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
            <div className='relative w-full lg:col-span-2'>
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
            <div className='relative w-full lg:col-span-3'>
              <Label htmlFor='Tax' className={'mb-3 !text-sm'}>
                Tax
              </Label>
              <Input
                id='Tax'
                defaultValue='ZK 1,500.00'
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
            <div className='relative w-full lg:col-span-3'>
              <Label htmlFor='Discount' className={'mb-3 !text-sm'}>
                Discount
              </Label>
              <Input
                id='Discount'
                defaultValue='ZK 1,500.00'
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
          <p className='text-small mb-10 text-sm'>
            Enter the vehicle registration for the vehicle, then 'Look up' the vehicle details.
          </p>
          <div className='relative w-full lg:w-1/2'>
            <Label htmlFor='vehicle-registration' className={'mb-2.5 !text-sm'}>
              Vehicle Registration
            </Label>
            <Input
              id='vehicle-registration'
              placeholder='Enter vehicle registration'
              className={'!h-[45px] w-full pr-10 font-semibold'}
            />
            <span className='absolute top-1/2 right-2.5 translate-y-px'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 20 20'
                fill='none'
              >
                <path
                  d='M9.99935 1.66406C5.40768 1.66406 1.66602 5.40573 1.66602 9.9974C1.66602 14.5891 5.40768 18.3307 9.99935 18.3307C14.591 18.3307 18.3327 14.5891 18.3327 9.9974C18.3327 5.40573 14.591 1.66406 9.99935 1.66406ZM13.9827 8.08073L9.25768 12.8057C9.14102 12.9224 8.98268 12.9891 8.81602 12.9891C8.64935 12.9891 8.49102 12.9224 8.37435 12.8057L6.01602 10.4474C5.77435 10.2057 5.77435 9.80573 6.01602 9.56406C6.25768 9.3224 6.65768 9.3224 6.89935 9.56406L8.81602 11.4807L13.0993 7.1974C13.341 6.95573 13.741 6.95573 13.9827 7.1974C14.2243 7.43906 14.2243 7.83073 13.9827 8.08073Z'
                  fill='#6CCC34'
                />
              </svg>
            </span>
          </div>
          <Button className={'sm:w-40'}>Add</Button>
        </ModalBody>
        <ModalFooter className={'mt-5 justify-start px-10'}></ModalFooter>
      </Modal>
      {/* add product modal  */}
      <Modal
        isOpen={addProductModal}
        onClose={() => setAddProductModal(false)}
        contentClassName={'w-full lg:!max-w-[991px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Products'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex flex-wrap items-center gap-5'>
            <div className='relative flex-1'>
              <Input placeholder='search product' className={'pl-7'} />
              <Search
                size={13}
                className='absolute top-[19px] left-2.5 -translate-y-1/2 opacity-50'
              />
            </div>
            <div className='relative'>
              <Input placeholder='filter' className={'pl-10'} />
              <span className='absolute top-[18px] left-[5px] -translate-y-1/2'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='28'
                  height='28'
                  viewBox='0 0 28 28'
                  fill='none'
                >
                  <rect width='28' height='28' rx='7.33' fill='#FCF2F2' />
                  <path
                    d='M19.1647 11.5434H16.0647C15.848 11.5434 15.6758 11.3712 15.6758 11.1545C15.6758 10.9378 15.848 10.7656 16.0647 10.7656H19.1647C19.3813 10.7656 19.5536 10.9378 19.5536 11.1545C19.5536 11.3712 19.3813 11.5434 19.1647 11.5434Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M10.897 11.5434H8.8303C8.61363 11.5434 8.44141 11.3712 8.44141 11.1545C8.44141 10.9378 8.61363 10.7656 8.8303 10.7656H10.897C11.1136 10.7656 11.2859 10.9378 11.2859 11.1545C11.2859 11.3712 11.1081 11.5434 10.897 11.5434Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M12.964 13.3498C14.1759 13.3498 15.1584 12.3673 15.1584 11.1554C15.1584 9.94342 14.1759 8.96094 12.964 8.96094C11.752 8.96094 10.7695 9.94342 10.7695 11.1554C10.7695 12.3673 11.752 13.3498 12.964 13.3498Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M19.1665 17.227H17.0998C16.8832 17.227 16.7109 17.0548 16.7109 16.8381C16.7109 16.6214 16.8832 16.4492 17.0998 16.4492H19.1665C19.3832 16.4492 19.5554 16.6214 19.5554 16.8381C19.5554 17.0548 19.3832 17.227 19.1665 17.227Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M11.9303 17.227H8.8303C8.61363 17.227 8.44141 17.0548 8.44141 16.8381C8.44141 16.6214 8.61363 16.4492 8.8303 16.4492H11.9303C12.147 16.4492 12.3192 16.6214 12.3192 16.8381C12.3192 17.0548 12.1414 17.227 11.9303 17.227Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M15.0304 19.0373C16.2423 19.0373 17.2248 18.0548 17.2248 16.8429C17.2248 15.6309 16.2423 14.6484 15.0304 14.6484C13.8184 14.6484 12.8359 15.6309 12.8359 16.8429C12.8359 18.0548 13.8184 19.0373 15.0304 19.0373Z'
                    fill='#CA2026'
                  />
                </svg>
              </span>
            </div>
          </div>
          <DataTable className='!rounded !shadow-none'>
            <DataTableContent>
              <DataTableHeader>
                <DataTableRow isHeader className='border-border/50 border-b'>
                  <DataTableHead className='bg-transparent'></DataTableHead>
                  <DataTableHead className='bg-transparent !font-normal'>Products</DataTableHead>
                  <DataTableHead className='bg-transparent !font-normal whitespace-nowrap'>
                    Products Code
                  </DataTableHead>
                  <DataTableHead className='bg-transparent !font-normal whitespace-nowrap'>
                    Available at destination
                  </DataTableHead>
                  <DataTableHead className='bg-transparent !font-normal whitespace-nowrap'>
                    Total available
                  </DataTableHead>
                </DataTableRow>
              </DataTableHeader>
              <DataTableBody>
                {[{}, {}].map((product, index) => (
                  <DataTableRow key={index} className='hover:bg-primary/2'>
                    <DataTableCell>
                      <Checkbox />
                    </DataTableCell>
                    <DataTableCell>
                      <div className='flex items-center gap-3'>
                        <Image
                          src={carImage}
                          alt='product'
                          className='min-w-10 object-cover'
                          width={50}
                          height={50}
                        />
                        <div>
                          <h6 className='text-paragraph mb-1.5 text-sm font-medium whitespace-nowrap'>
                            Product Name
                          </h6>
                          <p className='flex items-center gap-1'>
                            <TriangleAlert size={12} className='text-primary' />
                            <span className='text-small text-xs !font-normal'>
                              Inventory not tracked
                            </span>
                          </p>
                        </div>
                      </div>
                    </DataTableCell>
                    <DataTableCell className='!font-normal'>90901-4569</DataTableCell>
                    <DataTableCell className='text-center'>-2</DataTableCell>
                    <DataTableCell className='text-center'>2</DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTableContent>
            <DataTableFooter className='mt-8 flex flex-wrap items-center gap-8'>
              <div className='flex flex-wrap items-center gap-3'>
                <Button size={'sm'} className={'min-w-32'}>
                  Add
                </Button>
                <Button variant={'outline'} size={'sm'} className={'min-w-32'}>
                  Cancel
                </Button>
              </div>
              <div>
                <Button variant={'ghost'} className={'bg-primary/3 hover:bg-primary/5'}>
                  0 Variant Selected{' '}
                </Button>
              </div>
            </DataTableFooter>
          </DataTable>
        </ModalBody>
      </Modal>
      {/* shipping fee modal */}
      <Modal
        isOpen={shippingFeeModal}
        onClose={() => setAddShippingFeeModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Shipping Fee'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='mt-3 mb-8 flex flex-col gap-4 lg:flex-row'>
            <div className='relative w-full'>
              <Label htmlFor='title' className={'text-small mb-2 !text-sm'}>
                Title
              </Label>
              <Input
                id='title'
                className={'text-heading h-[45px] pl-12'}
                defaultValue='type here'
              />
              <span className='absolute bottom-[11.5px] left-[14px]'>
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
            <div className='relative w-full'>
              <Label htmlFor='price' className={'text-small mb-2 !text-sm'}>
                Price
              </Label>
              <Input id='price' className={'text-heading h-[45px] pl-12'} defaultValue='Zk 0.00' />
              <span className='absolute bottom-[11.5px] left-[14px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='21'
                  viewBox='0 0 21 21'
                  fill='none'
                >
                  <path
                    d='M7.11523 12.2981C7.11523 13.4806 8.02273 14.434 9.15023 14.434H11.4511C12.4319 14.434 13.2294 13.5998 13.2294 12.5731C13.2294 11.4548 12.7436 11.0606 12.0194 10.804L8.32523 9.52063C7.60107 9.26396 7.11523 8.86979 7.11523 7.75146C7.11523 6.72479 7.91273 5.89062 8.89357 5.89062H11.1944C12.3219 5.89062 13.2294 6.84396 13.2294 8.02646'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.166 4.66406V15.6641'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.1667 19.3333C15.2293 19.3333 19.3333 15.2293 19.3333 10.1667C19.3333 5.10406 15.2293 1 10.1667 1C5.10406 1 1 5.10406 1 10.1667C1 15.2293 5.10406 19.3333 10.1667 19.3333Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Done</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* apply discount modal */}
      <Modal
        isOpen={applyDiscountModal}
        onClose={() => setApplyDiscountModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Apply Discount'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-10'>
          <div className='mt-3 flex flex-col gap-4 lg:flex-row'>
            <div className='relative w-full'>
              <Label htmlFor='discountType' className={'text-small mb-2 !text-sm'}>
                Discount Type
              </Label>
              <Select>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='opacity-50' />}
                  className={'text-heading w-full pl-8.5'}
                >
                  <SelectValue placeholder='Select type' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='percentage'>Percentage</SelectItem>
                  <SelectItem value='fixed'> Fixed</SelectItem>
                  <SelectItem value='no-claim'> No Claim</SelectItem>
                </SelectContent>
              </Select>
              <BadgePercent size={20} className='text-primary absolute bottom-2 left-2.5' />
            </div>
            <div className='relative w-full'>
              <Label htmlFor='value' className={'text-small mb-2 !text-sm'}>
                Discount Value
              </Label>
              <Input id='value' className={'text-heading pr-11 pl-8.5'} placeholder='0.00' />
              <BadgeDollarSign
                size={20}
                className='text-primary absolute bottom-[7.7px] left-2 text-sm'
              />
              <span className='text-small absolute right-[7px] bottom-2 text-sm'>ZMW</span>
            </div>
          </div>
          <p className='text-small mt-2 mb-8 text-xs'>
            Used to calculate shipping rates accurately
          </p>
          <div className='relative mb-8 w-full'>
            <Label htmlFor='reason-for-discount' className={'text-small mb-2 !text-sm'}>
              Reason for discount
            </Label>
            <Input
              id='reason-for-discount'
              className={'text-heading !h-[45px] pl-9'}
              placeholder='type here'
            />
            <span className='absolute bottom-8 left-2.5'>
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
            <p className='text-small mt-1 text-xs'>Your customers can see this reason</p>
          </div>

          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Apply</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* add payment term modal  */}
      <Modal
        isOpen={addPaymentTermModal}
        onClose={() => setAddPaymentTermModal(false)}
        contentClassName={'max-w-full lg:max-w-[991px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Payment Term'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='mt-3 mb-8 flex flex-col gap-4 lg:flex-row'>
            <div className='w-full'>
              <Label htmlFor='Payment terms' className={'text-small mb-2 !text-sm'}>
                Payment terms
              </Label>
              <Select id='Payment terms' className={'text-heading h-[45px]'}>
                <SelectTrigger className={'!h-11 w-full pl-10'}>
                  <SelectValue placeholder='Select payment term' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='Due on fulfillment'>Due on fulfillment</SelectItem>
                  <SelectItem value='Within 7 days'>Within 7 days</SelectItem>
                  <SelectItem value='Within 15 days'>Within 15 days</SelectItem>
                  <SelectItem value='Within 30 days'>Within 30 days</SelectItem>
                  <SelectItem value='Within 45 days'>Within 45 days</SelectItem>
                  <SelectItem value='Within 60 days'>Within 60 days</SelectItem>
                  <SelectItem value='Fixed Date'>Fixed Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Issue Date' className={'text-small mb-2 !text-sm'}>
                Issue Date
              </Label>
              <DatePicker
                id='Issue Date'
                buttonClassName={'w-full text-heading h-[45px] !pl-11'}
                defaultValue='Zk 0.00'
              />
              <span className='absolute bottom-[11.5px] left-[14px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='21'
                  viewBox='0 0 21 21'
                  fill='none'
                >
                  <path
                    d='M7.11523 12.2981C7.11523 13.4806 8.02273 14.434 9.15023 14.434H11.4511C12.4319 14.434 13.2294 13.5998 13.2294 12.5731C13.2294 11.4548 12.7436 11.0606 12.0194 10.804L8.32523 9.52063C7.60107 9.26396 7.11523 8.86979 7.11523 7.75146C7.11523 6.72479 7.91273 5.89062 8.89357 5.89062H11.1944C12.3219 5.89062 13.2294 6.84396 13.2294 8.02646'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.166 4.66406V15.6641'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.1667 19.3333C15.2293 19.3333 19.3333 15.2293 19.3333 10.1667C19.3333 5.10406 15.2293 1 10.1667 1C5.10406 1 1 5.10406 1 10.1667C1 15.2293 5.10406 19.3333 10.1667 19.3333Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <p className='text-paragraph mt-6'>Payment due on May25, 2025 (Net7)</p>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Save</Button>
            <Button
              className={'sm:w-40'}
              variant={'outline'}
              onClick={() => setAddPaymentTermModal(false)}
            >
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* edit payment term modal  */}
      <Modal
        isOpen={editPaymentTermModal}
        onClose={() => setEditPaymentTermModal(false)}
        contentClassName={'max-w-full lg:max-w-[991px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Payment Term'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='mt-3 mb-8 flex flex-col gap-4 lg:flex-row'>
            <div className='w-full'>
              <Label htmlFor='Payment terms' className={'text-small mb-2 !text-sm'}>
                Payment terms
              </Label>
              <Select id='Payment terms' className={'text-heading h-[45px]'}>
                <SelectTrigger className={'!h-11 w-full pl-10'}>
                  <SelectValue placeholder='Select payment term' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='Due on fulfillment'>Due on fulfillment</SelectItem>
                  <SelectItem value='Within 7 days'>Within 7 days</SelectItem>
                  <SelectItem value='Within 15 days'>Within 15 days</SelectItem>
                  <SelectItem value='Within 30 days'>Within 30 days</SelectItem>
                  <SelectItem value='Within 45 days'>Within 45 days</SelectItem>
                  <SelectItem value='Within 60 days'>Within 60 days</SelectItem>
                  <SelectItem value='Fixed Date'>Fixed Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Issue Date' className={'text-small mb-2 !text-sm'}>
                Issue Date
              </Label>
              <DatePicker
                id='Issue Date'
                buttonClassName={'w-full text-heading h-[45px] !pl-11'}
                defaultValue='Zk 0.00'
              />
              <span className='absolute bottom-[11.5px] left-[14px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='21'
                  viewBox='0 0 21 21'
                  fill='none'
                >
                  <path
                    d='M7.11523 12.2981C7.11523 13.4806 8.02273 14.434 9.15023 14.434H11.4511C12.4319 14.434 13.2294 13.5998 13.2294 12.5731C13.2294 11.4548 12.7436 11.0606 12.0194 10.804L8.32523 9.52063C7.60107 9.26396 7.11523 8.86979 7.11523 7.75146C7.11523 6.72479 7.91273 5.89062 8.89357 5.89062H11.1944C12.3219 5.89062 13.2294 6.84396 13.2294 8.02646'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.166 4.66406V15.6641'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.1667 19.3333C15.2293 19.3333 19.3333 15.2293 19.3333 10.1667C19.3333 5.10406 15.2293 1 10.1667 1C5.10406 1 1 5.10406 1 10.1667C1 15.2293 5.10406 19.3333 10.1667 19.3333Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <p className='text-paragraph mt-6'>Payment due on May25, 2025 (Net7)</p>
          <div className='flex flex-wrap justify-between gap-3'>
            <div className='flex flex-wrap gap-3'>
              <Button className={'sm:w-40'}>Save</Button>
              <Button
                className={'sm:w-40'}
                variant={'outline'}
                onClick={() => setEditPaymentTermModal(false)}
              >
                Cancel
              </Button>
            </div>
            <Button className={'sm:w-40'}>Remove terms</Button>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}
