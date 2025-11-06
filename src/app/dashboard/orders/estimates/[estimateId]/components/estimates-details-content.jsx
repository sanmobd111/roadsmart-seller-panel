'use client';
import carImage from '@/assets/images/carImage.svg';
import zambiaFlag from '@/assets/images/zambia.png';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker, TimePicker } from '@/components/ui/date-inputs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { Popover, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PopoverContent } from '@radix-ui/react-popover';
import { ChevronDown, ChevronsUpDown, Clock4, Home, Plus, PlusCircle, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { estimates } from '../../components/estimates-tables';
import { OtherModals } from './other-modals';

export function EstimatesDetailsContent() {
  const [phone, setPhone] = useState({ value: '', error: '' });
  const [noteModal, setNoteModal] = useState(false);
  const [contactEditModal, setContactEditModal] = useState(false);
  const [shippingAddressModal, setShippingAddressModal] = useState(false);
  const [pricingModal, setPricingModal] = useState(false);
  const [addTagModal, setAddTagModal] = useState(false);
  const [createOrder, setCreateOrder] = useState(false);
  const [createOrderModal, setCreateOrderModal] = useState(false);
  const [createJobModal, setCreateJobModal] = useState(false);
  const [createBookingModal, setCreateBookingModal] = useState(false);
  const [pickupOption, setPickupOption] = useState('pickup');
  const [dropOffOption, setDropOffOption] = useState('dropoff');
  const [bookingDetailsModal, setBookingDetailsModal] = useState(false);
  const [selectCustomer, setSelectCustomer] = useState(true);

  const { estimateId } = useParams();
  const estimate = estimates.find((estimate) => estimate.estimateId === estimateId);
  if (!estimate) {
    return <div>Estimate not found</div>;
  }

  return (
    <div className='w-full'>
      <div className='flex flex-wrap items-center justify-between gap-5 rounded-lg border p-2 px-4'>
        <div>
          <h2 className='text-heading flex flex-wrap items-center gap-2 text-lg font-bold'>
            #{estimate.estimateId}
          </h2>
          <p className='text-small'>
            November 25, 2024 at 8:59 from request #R1205{' '}
            <Link href={'#'} className='underline underline-offset-2'>
              view
            </Link>
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-8'>
          {estimate.status === 'Open' && (
            <span className='text-small whitespace-nowrap'>Duplicate</span>
          )}
          {estimate.status === 'Accepted' && (
            <span className='text-small whitespace-nowrap'>Cancel Esrtimate</span>
          )}
          <span className='text-small whitespace-nowrap'>Share</span>
        </div>
      </div>
      {/* estimate accepted  */}
      {estimate.status === 'Accepted' && createOrder && (
        <div className='my-4 flex items-center gap-4 rounded-lg bg-[#F0F8EC] px-4 py-2 dark:bg-[#30382c]'>
          <span>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='48'
              height='48'
              viewBox='0 0 48 48'
              fill='none'
            >
              <rect width='48' height='48' rx='6.85714' fill='#6CCC34' />
              <path
                d='M23.9999 35.658C30.4113 35.658 35.6571 30.4123 35.6571 24.0009C35.6571 17.5895 30.4113 12.3438 23.9999 12.3438C17.5885 12.3438 12.3428 17.5895 12.3428 24.0009C12.3428 30.4123 17.5885 35.658 23.9999 35.658Z'
                stroke='white'
                strokeWidth='1.8406'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M19.0723 24.0021L22.3712 27.3011L28.9808 20.7031'
                stroke='white'
                strokeWidth='1.8406'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </span>
          <div>
            <h2 className='text-heading font-bold'>Estimate Accepted </h2>
            <p className='text-small text-sm'>
              Estimate created on jun 10, 2025 | 10:45 Am. You can <b>view the request</b> or
              <b>view the order</b>
            </p>
          </div>
        </div>
      )}
      {/* claim edit form  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11 overflow-auto'>
          {/* items  */}
          <div className='space-y-3'>
            <div className='border-border/50 flex flex-wrap items-center justify-between gap-5 border-b-[2px] pb-1'>
              <h6 className='text-heading text-lg font-bold'>Items</h6>
              <div className='flex flex-wrap items-center gap-8'>
                <p className='text-small text-sm'>Reserve items</p>
                <p className='text-small text-sm'>Add custom items</p>
              </div>
            </div>
            <div className='relative'>
              <Input placeholder='search' className={'rounded-lg pl-16'} />
              <Search size={16} className='text-small absolute top-2.5 left-8' />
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
                      Total
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-fit !text-xs font-normal'>
                      Action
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
                      <DataTableCell className='min-w-24'>
                        <span className='flex items-center gap-1'>
                          <Input defaultValue='10' />
                          <span>%</span>
                        </span>
                      </DataTableCell>
                      <DataTableCell className={'min-w-28'}>
                        <Input defaultValue='Vat 16%' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='5400' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-fit'}>
                        <span className='cursor-pointer'>
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='22'
                            height='24'
                            viewBox='0 0 22 24'
                            fill='none'
                          >
                            <path
                              d='M20.8021 5.37818C17.1387 5.01514 13.4533 4.82812 9.77893 4.82812C7.6007 4.82812 5.42247 4.93814 3.24424 5.15816L1 5.37818'
                              stroke='#D93243'
                              strokeWidth='1.98021'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M7.04297 4.26734L7.28499 2.82619C7.46101 1.78108 7.59303 1 9.45222 1H12.3345C14.1937 1 14.3367 1.82509 14.5018 2.83719L14.7438 4.26734'
                              stroke='#D93243'
                              strokeWidth='1.98021'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M18.4329 8.85156L17.7178 19.9297C17.5968 21.6569 17.4978 22.9991 14.4285 22.9991H7.36575C4.29643 22.9991 4.19742 21.6569 4.0764 19.9297L3.36133 8.85156'
                              stroke='#D93243'
                              strokeWidth='1.98021'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M9.06445 16.9531H12.7278'
                              stroke='#D93243'
                              strokeWidth='1.98021'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                            <path
                              d='M8.1582 12.5547H13.6588'
                              stroke='#D93243'
                              strokeWidth='1.98021'
                              strokeLinecap='round'
                              strokeLinejoin='round'
                            />
                          </svg>
                        </span>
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
                <p className='text-small text-sm'>Add Discount</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Add shipping or delivesry</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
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
              {createOrder && (
                <p className='text-small mt-4 text-sm'>Payment due when order is fulfilled.</p>
              )}
              {!createOrder && (
                <>
                  <div className='mt-6 flex items-center gap-3'>
                    <Checkbox defaultChecked />
                    <span className='text-heading text-xs font-bold'>Payment due later</span>
                  </div>
                  <div className='mt-6'>
                    <Label className='text-small mb-2.5 !text-sm'>Payment terms</Label>
                    <Select>
                      <SelectTrigger
                        customArrow={<ChevronsUpDown className='opacity-50' />}
                        className={'text-heading !h-[51px] w-full font-bold'}
                      >
                        <SelectValue placeholder='Select payment terms' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='due on fulfillment'>Due on fulfillment</SelectItem>
                        <SelectItem value='within 7 days'>Within 7 days</SelectItem>
                        <SelectItem value='within 14 days'>Within 14 days</SelectItem>
                        <SelectItem value='within 30 days'>Within 30 days</SelectItem>
                        <SelectItem value='within 60 days'>Within 60 days</SelectItem>
                        <SelectItem value='within 90 days'>Within 90 days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className='mt-6 flex flex-wrap items-center gap-2'>
                    <Button className={'sm:w-40'} onClick={() => setCreateOrderModal(true)}>
                      Create Order
                    </Button>
                    <Button variant='secondary' className={'sm:w-40'}>
                      Send Estimate
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
          {/* booking section  */}
          <div className='flex w-full flex-col flex-wrap justify-between overflow-x-auto rounded-[30px] bg-white px-8 py-0 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Booking</h6>
            </div>
            {/* content  */}
            <div className='overflow-x-auto'>
              {[{}].map((item, index) => (
                <div
                  key={index}
                  className='dark:border-input dark:border-b-input flex min-w-xl items-center justify-between gap-2 overflow-hidden border-b border-b-[#BEBEBE] py-5'
                >
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <Badge
                    className={'bg-primary/10 text-primary border-primary/50 cursor-pointer'}
                    onClick={() => setBookingDetailsModal(true)}
                  >
                    View Details
                  </Badge>
                </div>
              ))}
              {!createOrder && (
                <p
                  className='text-paragraph mt-3 flex cursor-pointer items-center gap-1 text-sm font-semibold'
                  onClick={() => setCreateBookingModal(true)}
                >
                  <Plus size={16} /> Add Booking
                </p>
              )}
            </div>
          </div>
          {/* job section  */}
          <div className='flex w-full flex-col flex-wrap justify-between overflow-x-auto rounded-[30px] bg-white px-8 py-0 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Job</h6>
            </div>
            {/* content  */}
            <div className='overflow-x-auto'>
              {[{}].map((item, index) => (
                <div
                  key={index}
                  className='dark:border-input dark:border-b-input flex min-w-xl items-center justify-between gap-2 overflow-hidden border-b border-b-[#BEBEBE] py-5'
                >
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <Link href={'/dashboard/orders/estimates/job-details'}>
                    <Badge
                      className={'bg-primary/10 text-primary border-primary/50 cursor-pointer'}
                    >
                      View Details
                    </Badge>
                  </Link>
                </div>
              ))}
              {!createOrder && (
                <p
                  className='text-paragraph mt-3 flex cursor-pointer items-center gap-1 text-sm font-semibold'
                  onClick={() => setCreateJobModal(true)}
                >
                  <Plus size={16} /> Add Job
                </p>
              )}
            </div>
          </div>
          {/* Timeline  */}
          <div className='w-full rounded-[30px] bg-white px-8 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Timeline</h6>
            </div>
            {/* body  */}
            <div>
              <Textarea
                placeholder='Leave a comment'
                className={'text-small h-[130px] p-4 pl-8 text-sm'}
              ></Textarea>
              <div className='bg-primary/5 flex flex-col gap-5 rounded-b-3xl p-6 lg:flex-row lg:items-center lg:gap-8'>
                <Button className={'w-[161px]'}>Post</Button>
                <p className='text-small text-sm'>Only you and other staff can see comments </p>
              </div>
            </div>
          </div>
          {/* today  */}
          <div className='w-full rounded-[30px] bg-white px-8 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Today</h6>
            </div>
            {/* body  */}
            <div className='ml-5 space-y-5'>
              {timeLines.map((item, index) => (
                <div
                  key={item.id}
                  className='createDiscountBoxShadow relative space-y-2.5 rounded-3xl bg-white p-5 dark:bg-gray-800/50'
                >
                  {index === 0 && (
                    <span className='absolute top-4.5 -left-6.5'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='13'
                        height='13'
                        viewBox='0 0 13 13'
                        fill='none'
                      >
                        <circle
                          cx='6.5'
                          cy='6.5'
                          r='6.13889'
                          stroke='#BEBEBE'
                          strokeWidth='0.722222'
                        />
                        <circle cx='6.49935' cy='6.4974' r='4.33333' fill='#CA2026' />
                      </svg>
                    </span>
                  )}
                  {index !== 0 && (
                    <span className='absolute top-4.5 -left-6.5'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='13'
                        height='13'
                        viewBox='0 0 13 13'
                        fill='none'
                      >
                        <circle
                          cx='6.5'
                          cy='6.5'
                          r='6.13889'
                          stroke='#BEBEBE'
                          strokeWidth='0.722222'
                        />
                      </svg>
                    </span>
                  )}
                  {index !== timeLines.length - 1 && (
                    <span className='absolute top-[35px] -left-5 h-full border-r border-dashed'></span>
                  )}
                  <p className='text-paragraph font-medium'>{item.comment}</p>
                  <p className='flex items-center gap-2'>
                    <Clock4 size={16} className='text-primary' />
                    <span className='text-paragraph text-sm'>{item.time}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* notes  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Notes</h6>
              <span
                className='text-primary cursor-pointer text-sm'
                onClick={() => setNoteModal(true)}
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>No notes from customer</p>
            </div>
          </div>
          {/* customer, contact, shipping address, billing address  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* customer head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Customer</h6>
              {selectCustomer && !createOrder && (
                <span className='text-heading font-bold'>
                  <Plus
                    size={16}
                    className='rotate-45 cursor-pointer'
                    onClick={() => setSelectCustomer(null)}
                  />
                </span>
              )}
            </div>
            {/* customer content  */}
            {!selectCustomer ? (
              <div className='relative'>
                <Input placeholder='Search customer' className={'!h-[45px] pl-10'} />
                <span className='absolute top-3.5 left-3.5'>
                  <svg
                    width='15'
                    height='15'
                    viewBox='0 0 15 15'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M6.77781 12.5556C9.96881 12.5556 12.5556 9.96881 12.5556 6.77781C12.5556 3.58681 9.96881 1 6.77781 1C3.58681 1 1 3.58681 1 6.77781C1 9.96881 3.58681 12.5556 6.77781 12.5556Z'
                      stroke='#BEBEBE'
                      strokeWidth='1.44445'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M14.0011 14.0011L10.8594 10.8594'
                      stroke='#BEBEBE'
                      strokeWidth='1.44445'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
                <div className='border-border/40 relative mt-3 rounded-xl border bg-white p-6 px-3 shadow-lg'>
                  <Button
                    variant={'outline'}
                    className={
                      'border-primary/40 bg-primary/2 hover:bg-primary/2 hover:text-primary text-primary w-full !rounded-full font-normal'
                    }
                  >
                    <Plus />
                    <span>Create Customer</span>
                  </Button>
                  <div className='mt-5 max-h-[150px] space-y-1 overflow-y-auto'>
                    {[{}, {}].map((item, index) => (
                      <div
                        key={index}
                        className='hover:bg-primary/10 cursor-pointer rounded-xl p-3'
                        onClick={() => setSelectCustomer('Billy Mark')}
                      >
                        <p className='font-bold'>Billy Mark</p>
                        <p className='font-normal'>Markjet002</p>
                      </div>
                    ))}
                  </div>
                  <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
                </div>
              </div>
            ) : (
              <>
                <div className='space-y-2'>
                  <p className='grid grid-cols-2 gap-5'>
                    <span className='text-small text-sm'>Name</span>
                    <span className='text-heading justify-self-end text-sm font-bold'>
                      Billy Smith
                    </span>
                  </p>
                  <p className='grid grid-cols-2 gap-5'>
                    <span className='text-small text-sm'>Order</span>
                    <span className='text-heading justify-self-end text-sm font-bold'>
                      2 Orders
                    </span>
                  </p>
                  <p className='text-small text-sm'>Customer is irate with the speed of delivery</p>
                </div>
                <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
                  <h6 className='text-heading mt-5 font-bold'>Address</h6>
                </div>
                <div className='space-y-2'>
                  <p className='grid grid-cols-2 gap-5'>
                    <span className='text-small text-sm'>Address</span>
                    <span className='flex flex-col justify-self-end'>
                      <span className='text-heading text-end text-sm font-bold'>Billy Smith</span>
                      <span className='text-heading text-end text-sm font-bold'>CFAO</span>
                      <span className='text-heading text-end text-sm font-bold'>Zambia</span>
                      <span className='text-heading text-end text-sm font-bold'>+26097XXXXX48</span>
                    </span>
                  </p>
                </div>
              </>
            )}
          </div>
          {/* market  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Market</h6>
              <span
                onClick={() => setPricingModal(true)}
                className='text-primary cursor-pointer text-sm'
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <div className='space-y-2'>
              <p className='text-small text-sm'>Pricing</p>
              <p className='text-small text-sm'>Zambia (AWM ZK)</p>
            </div>
          </div>
          {/* Bookings  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Bookings</h6>
              <Link href={'#'} className='text-primary cursor-pointer text-sm'>
                Add
              </Link>
            </div>
            {/* content  */}
            <div className='space-y-1'>
              <p className='text-small text-sm font-bold'>Pick up Hilux BAV1605</p>
              <p className='text-small text-sm'>30 Apr, 2025 9 AM</p>
            </div>
          </div>
          {/* Tags  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Tags</h6>
              <spa
                onClick={() => setAddTagModal(true)}
                className='text-primary cursor-pointer text-sm'
              >
                Add
              </spa>
            </div>
            {/* content  */}
            <div>
              <p className='text-small text-sm'>No tags added</p>
            </div>
          </div>
          <OtherModals />
        </div>
      </div>
      {/* note modal  */}
      <Modal
        isOpen={noteModal}
        onClose={() => setNoteModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Note'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='mt-5 mb-8'>
            <Textarea className={'h-[200px]'} />
          </div>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Done</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* contact edit modal  */}
      <Modal
        isOpen={contactEditModal}
        onClose={() => setContactEditModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Contact Information'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='mt-5 mb-8 space-y-8'>
            <div className='relative w-full'>
              <Label htmlFor='email' className={'text-small mb-2 !text-sm'}>
                Email
              </Label>
              <Input
                id='email'
                className={'text-heading h-[51px] pl-12 font-bold'}
                defaultValue='dainnandutrd@gmail.com'
              />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='23'
                  viewBox='0 0 22 23'
                  fill='none'
                >
                  <path
                    d='M15.582 19.2479H6.41536C3.66536 19.2479 1.83203 17.8398 1.83203 14.5541V7.98284C1.83203 4.69719 3.66536 3.28906 6.41536 3.28906H15.582C18.332 3.28906 20.1654 4.69719 20.1654 7.98284V14.5541C20.1654 17.8398 18.332 19.2479 15.582 19.2479Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeMiterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M15.5846 8.44531L12.7155 10.7922C11.7713 11.562 10.2221 11.562 9.27796 10.7922L6.41797 8.44531'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeMiterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='space-y-2'>
              <Label
                htmlFor='phone'
                className='block text-sm font-medium text-gray-700 dark:text-gray-300'
              >
                Phone Number
              </Label>
              <div className='file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive focus:!border-primary !text-paragraph dark:border-input flex h-[51px] w-full min-w-0 rounded-md border border-[#BEBEBE] bg-transparent px-3 py-1 text-base !shadow-none !ring-0 transition-[color,box-shadow] outline-none focus-visible:ring-[3px]'>
                <PhoneInput
                  id='phone'
                  placeholder='Enter phone number'
                  value={phone.value}
                  onChange={(prev) => setPhone({ value: prev, error: '' })}
                  className='flex-1 border-none bg-transparent p-0 text-sm outline-none'
                  country='BD'
                  international
                  defaultCountry='BD'
                />
              </div>

              {phone.error && <p className='text-sm text-red-500'>{phone.error}</p>}
            </div>
          </div>
          <div className='mb-8 flex items-center gap-3'>
            <Checkbox />
            <span className='text-small text-sm'>Update customer profile</span>
          </div>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Done</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* shipping address modal  */}
      <Modal
        isOpen={shippingAddressModal}
        onClose={() => setShippingAddressModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Shipping Address'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='flex items-center justify-between'>
            <span className='text-small text-sm'>Current</span>
            <Popover>
              <PopoverTrigger>
                <span className='text-small border-border/50 inline-flex cursor-pointer rounded-full border px-2 py-1'>
                  <Home size={16} />
                  <ChevronDown size={16} />
                </span>
                <PopoverContent
                  align='end'
                  className='text-paragraph !z-50 mt-2 rounded-xl bg-white p-4 text-start shadow dark:bg-gray-900'
                >
                  Mathew Miller <br />
                  Austec <br />
                  Mechanics engineering <br />
                  10101 Lusaka <br />
                  Zambia <br />
                </PopoverContent>
              </PopoverTrigger>
            </Popover>
          </div>
          <div className='mt-5 mb-8 grid grid-cols-1 gap-5 lg:grid-cols-2'>
            <div className='relative w-full'>
              <Label htmlFor='Select address' className={'text-small mb-2 !text-sm'}>
                Select address
              </Label>
              <Select>
                <SelectTrigger className={'text-heading !h-[51px] w-full font-bold'}>
                  <div className='flex gap-3'>
                    <span>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='22'
                        height='22'
                        viewBox='0 0 22 22'
                        fill='none'
                      >
                        <path
                          d='M11.0006 12.3138C12.5802 12.3138 13.8606 11.0333 13.8606 9.45375C13.8606 7.87422 12.5802 6.59375 11.0006 6.59375C9.42109 6.59375 8.14062 7.87422 8.14062 9.45375C8.14062 11.0333 9.42109 12.3138 11.0006 12.3138Z'
                          stroke='#D93243'
                          strokeWidth='1.5'
                        />
                        <path
                          d='M3.31628 7.78511C5.12211 -0.153227 16.8829 -0.14406 18.6796 7.79427C19.7338 12.4509 16.8371 16.3926 14.2979 18.8309C12.4554 20.6093 9.54044 20.6093 7.68878 18.8309C5.15878 16.3926 2.26211 12.4418 3.31628 7.78511Z'
                          stroke='#D93243'
                          strokeWidth='1.5'
                        />
                      </svg>
                    </span>
                    <SelectValue placeholder='Select address' />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='address1'>Address 1</SelectItem>
                  <SelectItem value='address2'>Address 2</SelectItem>
                  <SelectItem value='address3'>Address 3</SelectItem>
                  <SelectItem value='address4'>Address 4</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Select Country' className={'text-small mb-2 !text-sm'}>
                Select Country
              </Label>
              <Select>
                <SelectTrigger className={'text-heading !h-[51px] w-full font-bold'}>
                  <div className='flex gap-3'>
                    <span>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='22'
                        height='22'
                        viewBox='0 0 22 22'
                        fill='none'
                      >
                        <path
                          d='M11.0006 12.3138C12.5802 12.3138 13.8606 11.0333 13.8606 9.45375C13.8606 7.87422 12.5802 6.59375 11.0006 6.59375C9.42109 6.59375 8.14062 7.87422 8.14062 9.45375C8.14062 11.0333 9.42109 12.3138 11.0006 12.3138Z'
                          stroke='#D93243'
                          strokeWidth='1.5'
                        />
                        <path
                          d='M3.31628 7.78511C5.12211 -0.153227 16.8829 -0.14406 18.6796 7.79427C19.7338 12.4509 16.8371 16.3926 14.2979 18.8309C12.4554 20.6093 9.54044 20.6093 7.68878 18.8309C5.15878 16.3926 2.26211 12.4418 3.31628 7.78511Z'
                          stroke='#D93243'
                          strokeWidth='1.5'
                        />
                      </svg>
                    </span>
                    <SelectValue placeholder='Select country' />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='zambia'>Zambia</SelectItem>
                  <SelectItem value='south-africa'>South Africa</SelectItem>
                  <SelectItem value='kenya'>Kenya</SelectItem>
                  <SelectItem value='nigeria'>Nigeria</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='First Name' className={'text-small mb-2 !text-sm'}>
                First Name
              </Label>
              <Input
                id='First Name'
                className={'text-heading h-[51px] pl-12 font-bold'}
                defaultValue='Billy'
              />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M11.1464 9.96677C11.0547 9.9576 10.9447 9.9576 10.8439 9.96677C8.66219 9.89344 6.92969 8.10594 6.92969 5.90594C6.92969 3.6601 8.74469 1.83594 10.9997 1.83594C13.2455 1.83594 15.0697 3.6601 15.0697 5.90594C15.0605 8.10594 13.328 9.89344 11.1464 9.96677Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.56219 13.3441C4.34385 14.8291 4.34385 17.2491 6.56219 18.7249C9.08302 20.4116 13.2172 20.4116 15.738 18.7249C17.9564 17.2399 17.9564 14.8199 15.738 13.3441C13.2264 11.6666 9.09219 11.6666 6.56219 13.3441Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Last Name' className={'text-small mb-2 !text-sm'}>
                Last Name
              </Label>
              <Input
                id='Last Name'
                className={'text-heading h-[51px] pl-12 font-bold'}
                defaultValue='Smith'
              />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M11.1464 9.96677C11.0547 9.9576 10.9447 9.9576 10.8439 9.96677C8.66219 9.89344 6.92969 8.10594 6.92969 5.90594C6.92969 3.6601 8.74469 1.83594 10.9997 1.83594C13.2455 1.83594 15.0697 3.6601 15.0697 5.90594C15.0605 8.10594 13.328 9.89344 11.1464 9.96677Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.56219 13.3441C4.34385 14.8291 4.34385 17.2491 6.56219 18.7249C9.08302 20.4116 13.2172 20.4116 15.738 18.7249C17.9564 17.2399 17.9564 14.8199 15.738 13.3441C13.2264 11.6666 9.09219 11.6666 6.56219 13.3441Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Company' className={'text-small mb-2 !text-sm'}>
                Company
              </Label>
              <Input
                id='Company'
                className={'text-heading h-[51px] pl-12 font-bold'}
                defaultValue='CFAO'
              />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M11.9154 20.1693H4.58203C2.7487 20.1693 1.83203 19.2526 1.83203 17.4193V10.0859C1.83203 8.2526 2.7487 7.33594 4.58203 7.33594H9.16537V17.4193C9.16537 19.2526 10.082 20.1693 11.9154 20.1693Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M9.26618 3.66406C9.19285 3.93906 9.16536 4.24156 9.16536 4.58073V7.33073H4.58203V5.4974C4.58203 4.48906 5.40703 3.66406 6.41536 3.66406H9.26618Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.832 7.33594V11.9193'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M16.5 7.33594V11.9193'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M15.582 15.5859H13.7487C13.2445 15.5859 12.832 15.9984 12.832 16.5026V20.1693H16.4987V16.5026C16.4987 15.9984 16.0862 15.5859 15.582 15.5859Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.5 11.9141V15.5807'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M9.16797 17.4193V4.58594C9.16797 2.7526 10.0846 1.83594 11.918 1.83594H17.418C19.2513 1.83594 20.168 2.7526 20.168 4.58594V17.4193C20.168 19.2526 19.2513 20.1693 17.418 20.1693H11.918C10.0846 20.1693 9.16797 19.2526 9.16797 17.4193Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Address' className={'text-small mb-2 !text-sm'}>
                Address
              </Label>
              <Input
                id='Address'
                className={'text-heading h-[51px] pl-12 font-bold'}
                placeholder='type address'
              />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M11.0006 12.3138C12.5802 12.3138 13.8606 11.0333 13.8606 9.45375C13.8606 7.87422 12.5802 6.59375 11.0006 6.59375C9.42109 6.59375 8.14062 7.87422 8.14062 9.45375C8.14062 11.0333 9.42109 12.3138 11.0006 12.3138Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                  />
                  <path
                    d='M3.31628 7.78511C5.12211 -0.153227 16.8829 -0.14406 18.6796 7.79427C19.7338 12.4509 16.8371 16.3926 14.2979 18.8309C12.4554 20.6093 9.54044 20.6093 7.68878 18.8309C5.15878 16.3926 2.26211 12.4418 3.31628 7.78511Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full lg:col-span-2'>
              <Label htmlFor='Apartment, Suit, Etc' className={'text-small mb-2 !text-sm'}>
                Apartment, Suit, Etc
              </Label>
              <Input
                id='Apartment, Suit, Etc'
                className={'text-heading h-[51px] pl-12 font-bold'}
                placeholder='type apartment'
              />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M1.83203 20.1641H20.1654'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M15.5833 1.83594H6.41667C3.66667 1.83594 2.75 3.47677 2.75 5.5026V20.1693H19.25V5.5026C19.25 3.47677 18.3333 1.83594 15.5833 1.83594Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.41797 15.125H9.16797'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.832 15.125H15.582'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.41797 11H9.16797'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.832 11H15.582'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.41797 6.875H9.16797'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.832 6.875H15.582'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Postal Code' className={'text-small mb-2 !text-sm'}>
                Postal Code
              </Label>
              <Input
                id='Postal Code'
                className={'text-heading h-[51px] pl-12 font-bold'}
                placeholder='type postal code'
              />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M8.2487 20.1693H13.7487C18.332 20.1693 20.1654 18.3359 20.1654 13.7526V8.2526C20.1654 3.66927 18.332 1.83594 13.7487 1.83594H8.2487C3.66536 1.83594 1.83203 3.66927 1.83203 8.2526V13.7526C1.83203 18.3359 3.66536 20.1693 8.2487 20.1693Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M1.83203 11.9154H5.2787C5.97536 11.9154 6.60786 12.3096 6.91953 12.9329L7.73536 14.5737C8.2487 15.5821 9.16536 15.5821 9.38536 15.5821H12.6212C13.3179 15.5821 13.9504 15.1879 14.262 14.5646L15.0779 12.9238C15.3895 12.3004 16.022 11.9062 16.7187 11.9062H20.147'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M9.47656 6.41406H12.5291'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M8.70703 9.16406H13.2904'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='city' className={'text-small mb-2 !text-sm'}>
                City
              </Label>
              <Input
                id='city'
                className={'text-heading h-[51px] pl-12 font-bold'}
                placeholder='type city'
              />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M1.83203 20.1641H20.1654'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M2.70312 20.1678L2.74896 9.14028C2.74896 8.58111 3.01479 8.04949 3.45479 7.70116L9.87146 2.70531C10.5315 2.19198 11.4573 2.19198 12.1265 2.70531L18.5431 7.69198C18.9923 8.04032 19.249 8.57194 19.249 9.14028V20.1678'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M11.9154 15.5859H10.082C9.3212 15.5859 8.70703 16.2001 8.70703 16.9609V20.1693H13.2904V16.9609C13.2904 16.2001 12.6762 15.5859 11.9154 15.5859Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M8.70703 12.6068H6.8737C6.36953 12.6068 5.95703 12.1943 5.95703 11.6901V10.3151C5.95703 9.81094 6.36953 9.39844 6.8737 9.39844H8.70703C9.2112 9.39844 9.6237 9.81094 9.6237 10.3151V11.6901C9.6237 12.1943 9.2112 12.6068 8.70703 12.6068Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M15.125 12.6068H13.2917C12.7875 12.6068 12.375 12.1943 12.375 11.6901V10.3151C12.375 9.81094 12.7875 9.39844 13.2917 9.39844H15.125C15.6292 9.39844 16.0417 9.81094 16.0417 10.3151V11.6901C16.0417 12.1943 15.6292 12.6068 15.125 12.6068Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M17.4163 6.41406L17.3888 3.66406H13.3555'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='space-y-2 lg:col-span-2'>
              <Label htmlFor='phone-number' className={'text-small mb-2 !text-sm'}>
                Phone Number
              </Label>
              <div className='file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive focus:!border-primary !text-paragraph dark:border-input flex h-[51px] w-full min-w-0 rounded-md border border-[#BEBEBE] bg-transparent px-3 py-1 text-base !shadow-none !ring-0 transition-[color,box-shadow] outline-none focus-visible:ring-[3px]'>
                <PhoneInput
                  id='phone'
                  placeholder='Enter phone number'
                  value={phone.value}
                  onChange={(prev) => setPhone({ value: prev, error: '' })}
                  className='flex-1 border-none bg-transparent p-0 text-sm outline-none'
                  country='BD'
                  international
                  defaultCountry='BD'
                />
              </div>

              {phone.error && <p className='text-sm text-red-500'>{phone.error}</p>}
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
      {/* pricing market modal  */}
      <Modal
        isOpen={pricingModal}
        onClose={() => setPricingModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Change Pricing '
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <p className='text-small mb-10 text-sm'>
            Select a market to apply its pricing on this order.{' '}
            <span className='text-primary font-medium underline'>Only pricing</span> wll be changed.
          </p>
          <div className='relative shadow-[0px_2px_20px_0px_#1c1c1c20]'>
            <span className='absolute top-1/2 left-4 -translate-y-1/2'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='22'
                height='22'
                viewBox='0 0 22 22'
                fill='none'
              >
                <path
                  d='M10.0898 18.3281C14.6462 18.3281 18.3398 14.6345 18.3398 10.0781C18.3398 5.52178 14.6462 1.82812 10.0898 1.82812C5.53349 1.82812 1.83984 5.52178 1.83984 10.0781C1.83984 14.6345 5.53349 18.3281 10.0898 18.3281Z'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M17.3498 18.97C17.8356 20.4366 18.9448 20.5833 19.7973 19.3C20.5765 18.1266 20.0631 17.1641 18.6515 17.1641C17.6065 17.155 17.0198 17.9708 17.3498 18.97Z'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </span>
            <Input placeholder='search' className={'border-primary/20 h-[51px] pl-12'} />
          </div>
          <div className='mt-5 mb-8'>
            <Accordion type='single' defaultValue='item-1' collapsible className='w-full'>
              <AccordionItem value='item-1'>
                <AccordionTrigger className='bg-primary/10 text-heading rounded-t-2xl !rounded-b-none px-5 text-lg font-bold'>
                  Primary Market
                </AccordionTrigger>
                <AccordionContent className='text-small border-border/30 border-[2px] px-5 py-3'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-10'>
                      <Checkbox />
                      <div className='flex items-center gap-3'>
                        <Image
                          src={zambiaFlag}
                          width={200}
                          height={200}
                          alt='zambia flag'
                          className='w-16'
                        />
                        <span className='text-heading font-bold'>Zambia</span>
                      </div>
                    </div>
                    <p className='text-heading font-medium'>Zambian Kwacha (ZMW ZK)</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value='item-2' className={'!border-0 !border-transparent'}>
                <AccordionTrigger className='bg-primary/10 text-heading !rounded-t-none rounded-b-2xl px-5 text-lg font-bold'>
                  United
                </AccordionTrigger>
              </AccordionItem>
            </Accordion>
          </div>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Done</Button>
          </div>
        </ModalBody>
      </Modal>
      {/* add tag modal  */}
      <Modal
        isOpen={addTagModal}
        onClose={() => setAddTagModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Tags'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='min-h-96 space-y-4 px-10'>
          <div className='relative shadow-[0px_2px_20px_0px_#1c1c1c20]'>
            <span className='absolute top-1/2 left-4 -translate-y-1/2'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='22'
                height='22'
                viewBox='0 0 22 22'
                fill='none'
              >
                <path
                  d='M10.0898 18.3281C14.6462 18.3281 18.3398 14.6345 18.3398 10.0781C18.3398 5.52178 14.6462 1.82812 10.0898 1.82812C5.53349 1.82812 1.83984 5.52178 1.83984 10.0781C1.83984 14.6345 5.53349 18.3281 10.0898 18.3281Z'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M17.3498 18.97C17.8356 20.4366 18.9448 20.5833 19.7973 19.3C20.5765 18.1266 20.0631 17.1641 18.6515 17.1641C17.6065 17.155 17.0198 17.9708 17.3498 18.97Z'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </span>
            <Input
              defaultValue='Blue'
              className={'border-primary/20 h-[51px] pl-12 font-semibold'}
            />
          </div>
          <div className='mt-5 mb-8'>
            <p className='flex items-center gap-3'>
              <PlusCircle className='text-heading' />
              <span className='text-paragraph underline underline-offset-2'>Add "Blue"</span>
            </p>
          </div>
        </ModalBody>
        <ModalFooter className={'justify-start'}>
          <Button className={'sm:w-40'}>Save</Button>
          <Button className={'sm:w-40'} variant={'outline'}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      {/* create order modal  */}
      <Modal
        isOpen={createOrderModal}
        onClose={() => setCreateOrderModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Create Order'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <p className='text-small mb-10 text-sm'>
            This will create an order without payment. The balance can be collected from the order
            page.
          </p>
          <div className='flex flex-wrap items-center gap-2'>
            <Button
              className={'sm:w-40'}
              onClick={() => {
                setCreateOrderModal(false);
                setCreateOrder(true);
                window.scrollTo(0, 0);
              }}
            >
              Create Order
            </Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* create job modal  */}
      <Modal
        isOpen={createJobModal}
        onClose={() => setCreateJobModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Job'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div>
            <div className='relative mb-4'>
              <Input placeholder='search job' className={'h-[45px] rounded-xl pl-10'} />
              <span className='absolute top-1/2 left-2.5 -translate-y-1/2'>
                <svg
                  width='18'
                  height='18'
                  viewBox='0 0 18 18'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M8.13894 14.3027C11.8147 14.3027 14.7945 11.4209 14.7945 7.86617C14.7945 4.3114 11.8147 1.42969 8.13894 1.42969C4.46318 1.42969 1.4834 4.3114 2.70312 7.78511'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M13.9951 14.7996C14.387 15.9438 15.2818 16.0583 15.9696 15.057C16.5981 14.1416 16.184 13.3907 15.0452 13.3907C14.2022 13.3835 13.7289 14.02 13.9951 14.7996Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='border-border/40 relative rounded-xl border bg-white px-14 py-6 shadow-lg'>
              <Button
                variant={'outline'}
                className={
                  'border-primary/40 bg-primary/2 hover:bg-primary/2 hover:text-primary text-primary w-full !rounded-full font-normal'
                }
              >
                <Plus />
                <span>Create Job</span>
              </Button>
              <div className='mt-5'>
                <p className='text-lg font-bold'>INSP-1220098-88765</p>
                <p className='font-normal'>Toyota Hilux Repairs </p>
              </div>
              <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
            </div>
          </div>
          <div className='mt-10 flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'}>Add</Button>
            <Button
              className={'sm:w-40'}
              variant={'outline'}
              onClick={() => setCreateJobModal(false)}
            >
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* create booking modal */}
      <Modal
        isOpen={createBookingModal}
        onClose={() => setCreateBookingModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Booking Information'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='w-full'>
            <Label htmlFor='Tile/Service' className={'mb-3 !text-sm'}>
              Tile/Service
            </Label>
            <Select
              id='Tile/Service'
              defaultValue='Fitness Renewal'
              className={'h-11 font-bold sm:!pl-8'}
            >
              <SelectTrigger className={'!h-11 w-full !rounded-lg pl-10 !font-bold'}>
                <SelectValue placeholder='Select Tile/Service' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Fitness Renewal'>Fitness Renewal</SelectItem>
                <SelectItem value='Vehicle Registration'>Vehicle Registration</SelectItem>
                <SelectItem value='Vehicle Inspection'>Vehicle Inspection</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='w-full'>
            <Label htmlFor='Customer Name' className={'mb-3 !text-sm'}>
              Customer Name
            </Label>
            <Select
              id='Customer Name'
              defaultValue='Majorie Brown'
              className={'h-11 font-bold sm:!pl-8'}
            >
              <SelectTrigger className={'!h-11 w-full !rounded-lg pl-10 !font-bold'}>
                <SelectValue placeholder='Select Customer Name' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Majorie Brown'>Majorie Brown</SelectItem>
                <SelectItem value='John Doe'>John Doe</SelectItem>
                <SelectItem value='Jane Smith'>Jane Smith</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='w-full'>
            <Label htmlFor='Vehicle' className={'mb-3 !text-sm'}>
              Vehicle
            </Label>
            <Select
              id='Vehicle'
              defaultValue='Toyota Hilux (ALC18009)'
              className={'h-11 font-bold sm:!pl-8'}
            >
              <SelectTrigger className={'!h-11 w-full !rounded-lg pl-10 !font-bold'}>
                <SelectValue placeholder='Select Vehicle' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Toyota Hilux (ALC18009)'>Toyota Hilux (ALC18009)</SelectItem>
                <SelectItem value='Honda Accord (XYZ12345)'>Honda Accord (XYZ12345)</SelectItem>
                <SelectItem value='Ford Focus (ABC98765)'>Ford Focus (ABC98765)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='w-full'>
            <Label htmlFor='Booking date & time' className={'mb-3 !text-sm'}>
              Booking date & time
            </Label>
            <div className='flex flex-col items-center gap-3 sm:flex-row sm:gap-0'>
              <DatePicker
                initialDate={new Date()}
                buttonClassName={
                  'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-r-none !font-bold'
                }
                className={'w-full'}
              />
              <TimePicker
                initialDate={new Date()}
                buttonClassName={
                  'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-l-none !font-bold'
                }
                className={'w-full'}
              />
            </div>
          </div>
          <div className='w-full'>
            <Label htmlFor='Note' className={'mb-3 !text-sm'}>
              Note
            </Label>
            <Input id='Note' defaultValue='Lorem Ipsum' className={'h-11 font-bold sm:!pl-8'} />
          </div>
          <div className='flex items-center gap-3'>
            <Checkbox defaultChecked />
            <span className='text-heading text-md font-semibold'>
              Add Pickup/ Drop Off Information
            </span>
          </div>
          {/* Pickup Information   */}
          <p className='text-heading text-md mt-4 font-semibold'>Pickup Information</p>
          <div>
            <RadioGroup value={pickupOption} onValueChange={setPickupOption}>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='pickup' id='pickup' />
                <Label htmlFor='pickup' className={'!text-heading !text-sm !font-semibold'}>
                  Date & Locations
                </Label>
              </div>
              {pickupOption === 'pickup' && (
                <div className='ml-6 space-y-5'>
                  <div className='w-full'>
                    {/* <Label htmlFor='Date & Locations' className={'mb-3 !text-sm'}>
                      Date & Locations
                    </Label> */}
                    <div className='flex flex-col items-center gap-3 sm:flex-row sm:gap-0'>
                      <DatePicker
                        initialDate={new Date()}
                        buttonClassName={
                          'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-r-none !font-bold'
                        }
                        className={'w-full'}
                      />
                      <TimePicker
                        initialDate={new Date()}
                        buttonClassName={
                          'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-l-none !font-bold'
                        }
                        className={'w-full'}
                      />
                    </div>
                  </div>
                  <div className='w-full'>
                    <Label htmlFor='Location' className={'mb-3 !text-sm'}>
                      Location
                    </Label>
                    <Input
                      id='Location'
                      defaultValue='Lorem Ipsum'
                      className={'h-11 font-bold sm:!pl-8'}
                    />
                  </div>
                  <div className='w-full'>
                    <Label htmlFor='Assigned to' className={'mb-3 !text-sm'}>
                      Assigned to
                    </Label>
                    <Select
                      id='Assigned to'
                      defaultValue='Phiip Mujuta'
                      className={'h-11 font-bold sm:!pl-8'}
                    >
                      <SelectTrigger className={'!h-11 w-full !rounded-lg pl-10 !font-bold'}>
                        <SelectValue placeholder='Assigned to' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Phiip Mujuta'>Phiip Mujuta</SelectItem>
                        <SelectItem value='John Doe'>John Doe</SelectItem>
                        <SelectItem value='Jane Smith'>Jane Smith</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='No pickup' id='No pickup' />
                <Label htmlFor='No pickup' className={'!text-heading !text-sm !font-semibold'}>
                  No pickup
                </Label>
              </div>
            </RadioGroup>
          </div>
          {/* Drop Off Information    */}
          <p className='text-heading text-md mt-4 font-semibold'>Drop Off Information </p>
          <div>
            <RadioGroup value={dropOffOption} onValueChange={setDropOffOption}>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='dropoff' id='dropoff' />
                <Label htmlFor='dropoff' className={'!text-heading !text-sm !font-semibold'}>
                  Date & Locations
                </Label>
              </div>
              {dropOffOption === 'dropoff' && (
                <div className='ml-6 space-y-5'>
                  <div className='w-full'>
                    {/* <Label htmlFor='Date & Locations' className={'mb-3 !text-sm'}>
                      Date & Locations
                    </Label> */}
                    <div className='flex flex-col items-center gap-3 sm:flex-row sm:gap-0'>
                      <DatePicker
                        initialDate={new Date()}
                        buttonClassName={
                          'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-r-none !font-bold'
                        }
                        className={'w-full'}
                      />
                      <TimePicker
                        initialDate={new Date()}
                        buttonClassName={
                          'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-l-none !font-bold'
                        }
                        className={'w-full'}
                      />
                    </div>
                  </div>
                  <div className='w-full'>
                    <Label htmlFor='Location' className={'mb-3 !text-sm'}>
                      Location
                    </Label>
                    <Input
                      id='Location'
                      defaultValue='Lorem Ipsum'
                      className={'h-11 font-bold sm:!pl-8'}
                    />
                  </div>
                </div>
              )}
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='Same as pick up' id='Same as pick up' />
                <Label
                  htmlFor='Same as pick up'
                  className={'!text-heading !text-sm !font-semibold'}
                >
                  Same as pick up
                </Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='No drop off' id='No drop off' />
                <Label htmlFor='No drop off' className={'!text-heading !text-sm !font-semibold'}>
                  No drop off
                </Label>
              </div>
            </RadioGroup>
          </div>
        </ModalBody>
        <ModalFooter className={'mt-5 justify-start px-10'}>
          <Button className={'mr-2 w-32'} onClick={() => setCreateBookingModal(false)}>
            Save
          </Button>
          <Button className={'w-32'} variant={'outline'}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      {/* booking details modal  */}
      <Modal
        isOpen={bookingDetailsModal}
        onClose={() => setBookingDetailsModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Booking BNK 1001'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          {/* Client and Scheduled Date */}
          <h6 className='text-heading mb-4 text-lg font-bold'>Booking BNK 1001</h6>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
            <div>
              <Label className='text-heading mb-2 !text-sm !font-bold'>Client</Label>
              <p className='text-heading text-sm'>Majorie Brown</p>
            </div>
            <div>
              <Label className='text-heading mb-2 !text-sm !font-bold'>Scheduled Date</Label>
              <p className='text-heading text-sm'>26 October, 2025 10:00AM</p>
            </div>
          </div>

          {/* Details Section */}
          <div className='border-border/50 border-t pt-4'>
            <h6 className='text-heading mb-4 text-lg font-bold'>Details</h6>
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              <div>
                <Label className='text-heading mb-2 !text-sm !font-bold'>Service</Label>
                <p className='text-heading text-sm'>Fitness Renewal</p>
              </div>
              <div>
                <Label className='text-heading mb-2 !text-sm !font-bold'>Vehicle</Label>
                <p className='text-heading text-sm'>Toyota Hilux ALD1805ZM</p>
              </div>
            </div>
            <div className='mt-4'>
              <Label className='text-heading mb-2 !text-sm !font-bold'>Notes</Label>
              <p className='text-heading text-sm'>Vehicle is not mobile</p>
            </div>
          </div>

          {/* Pick up Section */}
          <div className='border-border/50 border-t pt-4'>
            <h6 className='text-heading mb-4 text-lg font-bold'>Pick up</h6>
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              <div>
                <Label className='text-heading mb-2 !text-sm !font-bold'>Pick-Up Location</Label>
                <p className='text-heading text-sm'>5678mOck Ave, Springfield, IL 62705</p>
              </div>
              <div>
                <Label className='text-heading mb-2 !text-sm !font-bold'>Date</Label>
                <p className='text-heading text-sm'>26 October, 2025 10:00AM</p>
              </div>
            </div>
          </div>

          {/* Drop off Section */}
          <div className='border-border/50 border-t pt-4'>
            <h6 className='text-heading mb-4 text-lg font-bold'>Drop off</h6>
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              <div>
                <Label className='text-heading mb-2 !text-sm !font-bold'>Drop-Off Location</Label>
                <p className='text-heading text-sm'>5678mOck Ave, Springfield, IL 62705</p>
              </div>
              <div>
                <Label className='text-heading mb-2 !text-sm !font-bold'>Date</Label>
                <p className='text-heading text-sm'>26 October, 2025 5:00PM</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className='border-border/50 flex flex-wrap gap-3 border-t pt-6'>
            <Button className='bg-primary text-white' onClick={() => setBookingDetailsModal(false)}>
              View on Calendar
            </Button>
            <Button variant='outline'>Edit</Button>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}

const timeLines = [
  {
    id: 1,
    comment: 'Order confirmation email was sent to Billy Smith (dainnanduba@gmail.com)',
    time: '10:00 AM',
  },
  {
    id: 2,
    comment: 'You added payment terms to this order',
    time: '09:00 AM',
  },
  {
    id: 3,
    comment: 'You added a note to this order',
    time: '08:00 AM',
  },
  {
    id: 4,
    comment: 'You created this order',
    time: '07:00 AM',
  },
];
