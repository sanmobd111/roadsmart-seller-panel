'use client';
import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker } from '@/components/ui/date-inputs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronsUpDown, Clock4, PlusCircle, Search, TriangleAlert } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import CrateFulFillment from './create-fulfilment';
import handImg from "@/assets/icons/hand.svg"
import blockImg from "@/assets/icons/block.svg"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu";
import { set } from 'date-fns';

export function OrderDetailsContent() {
  const { orderId } = useParams();
  const searchParams = useSearchParams();
  const search = searchParams.get('fulfillment');
  console.log('search', search);
  const [addPaymentTermModal, setAddPaymentTermModal] = React.useState(false);
  const [editPaymentTermModal, setEditPaymentTermModal] = React.useState(false);
  const [addFulfillmentModal, setAddFulfillmentModal] = React.useState(false);
  const [editTrackingModal, setEditTrackingModal] = React.useState(false);
  const [editDeliveryModal, setEditDeliveryModal] = React.useState(false);
  const [orderCancelModal, setOrderCancelModal] = React.useState(false);
  const [duplicateOrderModal, setDuplicateOrderModal] = React.useState(false);
  const [leaveWithoutSavingModal, setLeaveWithoutSavingModal] = React.useState(false);
  const [creditCardModal, setCreditCardModal] = React.useState(false);
  const [markAsPaidModal, setMarkAsPaidModal] = React.useState(false);
  const [editJobModal, setEditJobModal] = React.useState(false);
  const [createJobModal, setCreateJobModal] = React.useState(false);
  const [popoverOpen, setPopoverOpen] = React.useState(false);

  // new state
  const [holdFulfillment, setHoldFulfillment] = React.useState(false);
  const [changeLocation, setChangeLocation] = React.useState(false);
  const [holdFulfillmentClick, setHoldFulfillmentClick] = React.useState(false);
  const [releaseHoldClick, setReleaseHoldClick] = React.useState(false);
  const [mergeItemVisible, setMergeItemVisible] = React.useState(false);
  const [fulfillmentModal, setFulfillmentModal] = React.useState(false);
  const [splitFulfillment, setSplitFulfillment] = React.useState(false);
  useEffect(() => {
    if (search && search==="hold"|| search==="split") {
      setHoldFulfillment(true);
      // setHoldFulfillmentClick(false);
      // setChangeLocation(false);
      // setMergeItemVisible(false);
      // setReleaseHoldClick(false);
    }
  }, [search])

  return (
    <div>
      <div className='flex flex-wrap items-center justify-between gap-5 rounded-lg border p-2 px-4'>
        <div>
          <h2 className='text-heading flex flex-wrap items-center gap-2 text-lg font-bold'>
            #1001{' '}
            <span className={'mr-5 inline-block text-sm font-semibold text-red-600'}>
              Payment Pending
            </span>
            <span className={'text-sm font-semibold text-red-600'}>Partially fulfilled </span>
          </h2>
          <p className='text-small'>November 25, 2024 at 8:59 from requests </p>
        </div>

        <div className='flex flex-wrap items-center gap-8'>
          <Link
            href={`
            /dashboard/orders/${orderId}/refund
            `}
            className='text-small whitespace-nowrap'
          >
            Refund
          </Link>
          <Link
            href={`
            /dashboard/orders/edit/${orderId}
            `}
            className='text-small whitespace-nowrap'
          >
            Edit
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger className='text-small whitespace-nowrap'>
              <button className='text-small flex items-center gap-1 whitespace-nowrap'>
                More Action
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className='w-48 border-0 space-y-1'>
              {/* <DropdownMenuItem onSelect={() => setAcceptRequest(true)}>
                <div className='flex items-center gap-2'>
                  <Image src={blockImg} alt='hand icon' width={16} height={16} className='w-5 h-5' />
                  Accept Request
                </div>
              </DropdownMenuItem> */}
              {/* <DropdownMenuItem onSelect={() => setRejectRequest(true)}>
                <div className='flex items-center gap-2'>
                  <Image src={handImg} alt='hand icon' width={16} height={16} className='w-5 h-5' />
                  Reject Request
                </div>
              </DropdownMenuItem> */}
              <DropdownMenuItem onSelect={() => setOrderCancelModal(true)}>
                <div className='flex items-center gap-2'>
                  <Image src={handImg} alt='hand icon' width={16} height={16} className='w-5 h-5' />
                  Cancel order
                </div>
              </DropdownMenuItem>
              {/* <DropdownMenuItem onClick={() => setCreateClaim(true)}>
                <div className='flex items-center gap-2'>
                  <Image src={blockImg} alt='hand icon' width={16} height={16} className='w-5 h-5' />
                  Create/Assign Claim
                </div>
              </DropdownMenuItem> */}
              <DropdownMenuItem>
                <div className='flex items-center gap-2'>
                  <Image src={blockImg} alt='hand icon' width={16} height={16} className='w-5 h-5' />
                  Archive
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {/* <div className='space-x-1'>
            <Button variant={'outline'} size={'icon'} className={'size-6 cursor-pointer'}>
              <ChevronLeft />
            </Button>
            <Button size={'icon'} className={'size-6 cursor-pointer'}>
              <ChevronRight />
            </Button>
          </div> */}
        </div>
      </div>
      {/* policy details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* Unfulfilled  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>
                {holdFulfillmentClick ? 'On Hold (2)' : 'Unfulfilled (2)'}
              </h6>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <span className="cursor-pointer">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M5 10C3.9 10 3 10.9 3 12C3 13.1 3.9 14 5 14C6.1 14 7 13.1 7 12C7 10.9 6.1 10 5 10Z"
                        stroke="#9F9F9F"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M19 10C17.9 10 17 10.9 17 12C17 13.1 17.9 14 19 14C20.1 14 21 13.1 21 12C21 10.9 20.1 10 19 10Z"
                        stroke="#9F9F9F"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z"
                        stroke="#9F9F9F"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-fit rounded-2xl border-0 px-6 py-4"
                >
                  <div className="flex flex-col gap-4">
                    <DropdownMenuItem
                      onClick={() => {
                        setHoldFulfillment(false);
                        setFulfillmentModal(true);
                        setHoldFulfillmentClick(false);
                        setChangeLocation(false);
                        setMergeItemVisible(false);
                        setReleaseHoldClick(false);
                        setSplitFulfillment(false);
                      }}
                      className="flex items-center gap-4 cursor-pointer select-none"
                    >
                      <Image
                        src={handImg}
                        alt="hand icon"
                        width={40}
                        height={40}
                        className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                      />
                      <span className="text-paragraph text-sm">Create Fulfillment</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={() => {
                        setHoldFulfillment(true);
                        setHoldFulfillmentClick(false);
                        setChangeLocation(false);
                        setMergeItemVisible(false);
                        setReleaseHoldClick(false);
                        setSplitFulfillment(true);
                      }}
                      className="flex items-center gap-4 cursor-pointer select-none"
                    >
                      <Image
                        src={handImg}
                        alt="hand icon"
                        width={40}
                        height={40}
                        className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                      />
                      <span className="text-paragraph text-sm">Split Fulfillment</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        setHoldFulfillment(true);
                        setHoldFulfillmentClick(false);
                        setChangeLocation(false);
                        setMergeItemVisible(false);
                        setReleaseHoldClick(false);
                        setSplitFulfillment(false);
                      }}
                      className="flex items-center gap-4 cursor-pointer select-none"
                    >
                      <Image
                        src={handImg}
                        alt="hand icon"
                        width={40}
                        height={40}
                        className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                      />
                      <span className="text-paragraph text-sm">Hold Fulfillment</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={() => setChangeLocation(!changeLocation)}
                      className="flex items-center gap-4 cursor-pointer select-none"
                    >
                      <Image
                        src={blockImg}
                        alt="block icon"
                        width={40}
                        height={40}
                        className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                      />
                      <span className="text-paragraph text-sm">Change Location</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem className="flex items-center gap-4 cursor-pointer select-none" onClick={() => {setMergeItemVisible(true); setReleaseHoldClick(true);
                    setHoldFulfillmentClick(true);
                    setHoldFulfillment(true);
                    
                    }}>
                      <Image
                        src={blockImg}
                        alt="block icon"
                        width={40}
                        height={40}
                        className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                      />
                      <span className="text-paragraph text-sm">Merge Fulfillment</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={() => {
                        setCreateJobModal(!createJobModal);
                      }}
                      className="flex items-center gap-4 cursor-pointer select-none"
                    >
                      <Image
                        src={blockImg}
                        alt="block icon"
                        width={40}
                        height={40}
                        className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                      />
                      <span className="text-paragraph text-sm">Create Job</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem className="flex items-center gap-4 cursor-pointer select-none">
                      <Image
                        src={blockImg}
                        alt="block icon"
                        width={40}
                        height={40}
                        className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                      />
                      <span className="text-paragraph text-sm">Ship Item</span>
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {/* content  */}
            {holdFulfillment && !holdFulfillmentClick && (
              <>
                {/* hold content  */}
                <div>
                  <div className={'mb-8'}>
                    {[{}, {}].map((item, index) => (
                      <div
                        key={index}
                        className={cn(
                          'border-border/50 flex items-center justify-between gap-2 py-2.5',
                          index !== 0 ? '' : 'border-b',
                        )}
                      >
                        <div className='flex items-center gap-4'>
                          <Checkbox />
                          <Image
                            src={carImage}
                            width={300}
                            height={200}
                            className='bg-primary/5 w-20 rounded-lg p-2'
                            alt='Car Image'
                          />
                          <p className='text-heading flex flex-col font-bold'>
                            <span>Sachs Airmatic Shocks</span>
                            <span className='text-small text-sm font-normal'>
                              Mercedes Ben AC21201
                            </span>
                          </p>
                        </div>
                        <p className='text-heading font-bold whitespace-nowrap'>x 1</p>
                      </div>
                    ))}
                    <p className='text-primary text-xs'>Select all</p>
                  </div>

                  <div className='mb-8 w-full'>
                    <div className='relative'>
                      <Label htmlFor='holdReason' className='!text-small mb-1.5 !text-sm'>
                        Hold Reason
                      </Label>
                      <Select>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='opacity-50' />}
                          className='!h-[45px] w-full pl-10'
                        >
                          <SelectValue placeholder='Select the reason for holding' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='inventory-out-of-stock'>
                            Incomplete Documentation
                          </SelectItem>
                          <SelectItem value='address-incorrect'>Third Party Unreachable</SelectItem>
                          <SelectItem value='high-risk-of-fraud'>High Risk Of Fraud</SelectItem>
                          <SelectItem value='awaiting-payment'>Settlement rejected</SelectItem>
                          <SelectItem value='other'>Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <span className='absolute bottom-3 left-2.5'>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='21'
                          height='21'
                          viewBox='0 0 21 21'
                          fill='none'
                        >
                          <path
                            d='M19.3333 8.33333V12.9167C19.3333 17.5 17.5 19.3333 12.9167 19.3333H7.41667C2.83333 19.3333 1 17.5 1 12.9167V7.41667C1 2.83333 2.83333 1 7.41667 1H12'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M19.3333 8.33333H15.6667C12.9167 8.33333 12 7.41667 12 4.66667V1L19.3333 8.33333Z'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M5.58594 11.0859H11.0859'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M5.58594 14.75H9.2526'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </span>
                    </div>
                    <p className='text-small mt-1.5 text-sm'>
                      You and your staff are the only ones that can see the reason
                    </p>
                  </div>
                </div>
              </>
            )}
            {!holdFulfillment && !holdFulfillmentClick && (
              <div>
                <div className='bg-primary/10 flex flex-col gap-5 rounded-xl p-4 px-7'>
                  <p className='flex flex-col gap-1'>
                    <span className='text-small text-sm'>Location</span>
                    <span className='text-paragraph font-medium'>Tyre King Chifinga Road</span>
                  </p>
                  <p className='flex flex-col gap-1'>
                    <span className='text-small text-sm'>Delivery Method</span>
                    <span className='text-paragraph font-medium'>Shipping not Required</span>
                  </p>
                </div>
                <div className='my-8 space-y-5'>
                  {[{}, {}].map((item, index) => (
                    <div key={index} className='flex flex-wrap items-center justify-between gap-4'>
                      <div className='flex items-center gap-4'>
                        <Image
                          src={carImage}
                          width={100}
                          height={70}
                          className='bg-primary/10 h-16 w-28 rounded-xl'
                          alt='Car Image'
                        />
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading text-md font-semibold'>
                            Third Party Bodily Injury
                          </h6>
                          <p className='text-small flex items-center gap-4 text-sm'>
                            <span className='font-semibold'>Toyota Land cruises ALP 1612</span>
                          </p>
                        </div>
                      </div>
                      <div className='flex flex-wrap items-center gap-8'>
                        <p className='text-paragraph font-bold whitespace-nowrap'>
                          ZK 34,000.00 x 1{' '}
                        </p>
                        <p className='text-paragraph font-bold'>ZK 34,000.00</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {holdFulfillmentClick && (
              <>
                {/* hold click content  */}
                <div>
                  <div className='bg-primary/5 flex flex-col gap-5 rounded-xl p-4 px-7'>
                    <div className='flex flex-col gap-1 space-y-2'>
                      <p className='text-paragraph flex flex-wrap items-center gap-1.5 text-sm'>
                        <span>Reason for hold</span>
                        <span className='font-medium'>Customer documents not complete</span>
                      </p>
                      <p className='text-paragraph flex flex-col gap-1 text-sm'>
                        <span>Location</span>
                        <span className='font-medium'>Tyre King Chifinga</span>
                      </p>
                      <p className='text-paragraph flex flex-col gap-1 text-sm'>
                        <span>Delivery Method</span>
                        <span className='font-medium'>Shipping not Required</span>
                      </p>
                    </div>
                  </div>
                  {!releaseHoldClick ? (
                    <div className='my-8 space-y-5'>
                      {[{}, {}].map((item, index) => (
                        <div
                          key={index}
                          className='flex flex-wrap items-center justify-between gap-4'
                        >
                          <div className='flex items-center gap-4'>
                            <Image
                              src={carImage}
                              width={100}
                              height={70}
                              className='bg-primary/10 h-16 w-28 rounded-xl'
                              alt='Car Image'
                            />
                            <div className='flex flex-col gap-1'>
                              <h6 className='text-heading text-md font-semibold'>
                                Third Party Bodily Injury
                              </h6>
                              <p className='text-small flex items-center gap-4 text-sm'>
                                <span className='font-semibold'>Toyota Land cruises ALP 1612</span>
                              </p>
                            </div>
                          </div>
                          <div className='flex flex-wrap items-center gap-8'>
                            <p className='text-paragraph font-bold'>ZK 34,000.00 x 1 </p>
                            <p className='text-paragraph font-bold'>ZK 34,000.00</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className='mb-8'>
                      {[{}].map((item, index) => (
                        <div>
                          <div
                            key={index}
                            className={cn(
                              'border-border/50 flex items-center justify-between gap-2 py-2.5',
                              index !== 0 ? '' : 'border-b',
                            )}
                            onClick={() => setMergeItemVisible(!mergeItemVisible)}
                          >
                            <div className='flex items-center gap-4'>
                              <Checkbox defaultChecked />
                              <Image
                                src={carImage}
                                width={300}
                                height={200}
                                className='bg-primary/5 w-20 rounded-lg p-2'
                                alt='Car Image'
                              />
                              <p className='text-heading flex flex-col font-bold'>
                                Sachs Airmatic Shocks
                              </p>
                            </div>
                            <p className='text-heading font-bold whitespace-nowrap'>x 1</p>
                          </div>
                          <div className={mergeItemVisible ? 'block' : 'hidden'}>
                            <p className='text-small mt-5 text-xs'>
                              Select which items to merge with the existing filament in Tyre King
                              Chifinga Road
                            </p>
                            <div className='my-5'>
                              <p
                                className='mb-3 flex items-center gap-2 py-2.5 text-sm shadow-[0px_0px_10px_0px_#00000010] sm:pl-10'
                                key={index}
                              >
                                <span>
                                  <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    width='12'
                                    height='14'
                                    viewBox='0 0 12 14'
                                    fill='none'
                                  >
                                    <path
                                      d='M10.8182 5.90909C10.8182 9.72727 5.90909 13 5.90909 13C5.90909 13 1 9.72727 1 5.90909C1 4.60712 1.51721 3.35847 2.43784 2.43784C3.35847 1.51721 4.60712 1 5.90909 1C7.21106 1 8.45971 1.51721 9.38034 2.43784C10.301 3.35847 10.8182 4.60712 10.8182 5.90909Z'
                                      stroke='#CA2026'
                                      strokeWidth='1.09091'
                                      strokeLinecap='round'
                                      strokeLinejoin='round'
                                    />
                                    <path
                                      d='M5.9098 7.54616C6.81354 7.54616 7.54616 6.81354 7.54616 5.9098C7.54616 5.00606 6.81354 4.27344 5.9098 4.27344C5.00606 4.27344 4.27344 5.00606 4.27344 5.9098C4.27344 6.81354 5.00606 7.54616 5.9098 7.54616Z'
                                      stroke='#CA2026'
                                      strokeWidth='1.09091'
                                      strokeLinecap='round'
                                      strokeLinejoin='round'
                                    />
                                  </svg>
                                </span>
                                <span>P.O Box 30537 (1)</span>
                              </p>
                              <p className='flex flex-col gap-1 pl-10'>
                                <span className='text-small text-sm'>Delivery Method</span>
                                <span className='text-paragraph text-sm font-semibold'>
                                  Shipping
                                </span>
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className='bg-primary/10 my-3 flex items-center justify-center gap-2 rounded-lg p-2'>
                        <TriangleAlert size={20} className='text-primary' />
                        <span className='text-small text-sm font-medium'>
                          Merged items will inherit new fulfillment details
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {changeLocation && (
              <div className='mb-5'>
                <p className='text-heading font-semibold'>Change Location</p>
                <div className='flex items-center gap-1'>
                  <p>Assign selected items to:</p>
                  <Select>
                    <SelectTrigger
                      customArrow={<ChevronDown className='text-primary' />}
                      className={'!text-primary border-0 !text-sm shadow-none'}
                    >
                      <SelectValue placeholder='Tyre King Chifinga' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='location-1'>Location 1</SelectItem>
                      <SelectItem value='location-2'>Location 2</SelectItem>
                      <SelectItem value='location-3'>Location 3</SelectItem>
                      <SelectItem value='location-4'>Location 4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {holdFulfillment && !holdFulfillmentClick && (
              <div className='flex items-center gap-2'>
                <Button
                  className={'sm:w-40'}
                  onClick={() => setHoldFulfillmentClick(!holdFulfillmentClick)}
                >
                  {search && search ==='split'?'Split': splitFulfillment? 'Split':'Hold'} Fulfillment
                </Button>
                <Button className={'sm:w-40'} variant={'outline'}>
                  Cancel
                </Button>
              </div>
            )}
            {!holdFulfillment && (
              <Button className={'w-40'} onClick={() => setAddFulfillmentModal(true)}>
                Fulfill Item
              </Button>
            )}
            {!releaseHoldClick && holdFulfillment && holdFulfillmentClick && (
              <Button className={'w-40'} onClick={() => setReleaseHoldClick(!releaseHoldClick)}>
                Release Hold
              </Button>
            )}

            {releaseHoldClick && holdFulfillmentClick && (
              <Button className={'w-40'}>Merge Fulfillment</Button>
            )}
          </div>
          {/* Payment pending  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Payment Pending</h6>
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
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Estimated Tax</p>
                <p className='text-small justify-self-center text-sm'>Vat 16%</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='dark:'></div>
              <div className='flex items-center justify-between gap-4'>
                <p className='text-heading font-bold'>Total (ZMW)</p>
                <p className='text-primary font-bold'>ZK 43449.80</p>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Paid</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 43449.80</p>
              </div>
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Balance</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 43449.80</p>
              </div>
              <div className='flex flex-wrap gap-3'>
                <Button className='sm:w-40'>Send Invoice</Button>
                <Button className='sm:w-40' variant={'outline'}>
                  Collect Payment
                </Button>
              </div>
            </div>
          </div>

          {/* Timeline  */}
          <div className='card-box w-full'>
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
          <div className='card-box w-full'>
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
            </div>
            {/* customer content  */}
            <div className='space-y-2'>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Name</span>
                <span className='text-heading justify-self-end text-sm font-bold'>Billy Smith</span>
              </p>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Order</span>
                <span className='text-heading justify-self-end text-sm font-bold'>2 Orders</span>
              </p>
              <p className='text-small text-sm'>Customer is irate with the speed of delivery</p>
            </div>
            {/* contact head  */}
            <div className='dark:border-input dark:border-b-input mt-6 mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Contact Information</h6>
              <span
                className='text-primary cursor-pointer text-sm'
                onClick={() => setContactEditModal(true)}
              >
                Edit
              </span>
            </div>
            {/* contact content  */}
            <div className='space-y-2'>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Email</span>
                <span className='text-heading justify-self-end text-sm font-bold'>
                  billysmith@gmail.com
                </span>
              </p>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Phone</span>
                <span className='text-heading justify-self-end text-sm font-bold'>
                  +97149837487
                </span>
              </p>
            </div>
            {/* shipping head  */}
            <div className='dark:border-input dark:border-b-input mt-6 mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Shipping Address</h6>
              <span
                onClick={() => setShippingAddressModal(true)}
                className='text-primary cursor-pointer text-sm'
              >
                Edit
              </span>
            </div>
            {/* contact content  */}
            <div className='space-y-2'>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Address</span>
                <span className='text-heading justify-self-end text-end text-sm font-bold'>
                  Billy Smith <br /> CFAO <br /> Zambia
                </span>
              </p>
            </div>
            {/* billing address head  */}
            <div className='dark:border-input dark:border-b-input mt-6 mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Billing Address</h6>
              <Link href={'#'} className='text-primary cursor-pointer text-sm'>
                Edit
              </Link>
            </div>
            {/* billing address content  */}
            <div className='space-y-2'>
              <p className='text-small text-sm'>No billing address provide</p>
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
              <p className='text-small text-sm'>No tags</p>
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
            <div>
              <p className='text-small text-sm'>No bookings</p>
            </div>
          </div>
          {/* other modals trigger  */}
          <div className='flex flex-wrap items-center gap-2'>
            <Button>
              <Link href={`/dashboard/orders/${orderId}/fulfillments`}>
                Hold/Release Fulfillment{' '}
              </Link>
            </Button>
            <Button variant={'outline'} onClick={() => setAddPaymentTermModal(true)}>
              Add Payment Term
            </Button>
            <Button variant={'outline'} onClick={() => setEditPaymentTermModal(true)}>
              Edit Payment Term
            </Button>
            <Button variant={'outline'} onClick={() => setEditTrackingModal(true)}>
              Edit Tracking
            </Button>
            <Button variant={'outline'} onClick={() => setEditDeliveryModal(true)}>
              Edit Delivery
            </Button>
            <Button variant={'outline'} onClick={() => setOrderCancelModal(true)}>
              Cancel Order
            </Button>
          </div>
          {/* additional page Link */}
          <div className='flex flex-wrap items-center gap-2'>
            <Button>
              <Link href={`/dashboard/jobs/create-job`}>Create Job</Link>
            </Button>
            <Button>
              <Link href={`/dashboard/jobs/deliveries/create-delivery`}>very</Link>
            </Button>
            <Button>
              <Link href={`/dashboard/claims/slip`}>Slip Page</Link>
            </Button>
            <Button>
              <Link href={`/dashboard/orders/${orderId}/fulfill-order`}>Fulfill Order</Link>
            </Button>
            <Button>
              <Link href={`/dashboard/orders/${orderId}/refund`}>Refund</Link>
            </Button>
            <Button variant={'outline'} onClick={() => setDuplicateOrderModal(true)}>
              Duplicate Order
            </Button>
            <Button variant={'outline'} onClick={() => setLeaveWithoutSavingModal(true)}>
              Leave without saving
            </Button>
            <Button variant={'outline'} onClick={() => setCreditCardModal(true)}>
              Enter Credit Card
            </Button>
            <Button variant={'outline'} onClick={() => setMarkAsPaidModal(true)}>
              Mark as paid
            </Button>
            <Button variant={'outline'} onClick={() => setEditJobModal(true)}>
              Edit Job
            </Button>
          </div>
        </div>
      </div>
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
              <Input
                id='Payment terms'
                className={'text-heading h-[45px]'}
                defaultValue='Withing 7 days'
              />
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
      {/* update payment term modal  */}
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
              <Input
                id='Payment terms'
                className={'text-heading h-[45px]'}
                defaultValue='Withing 7 days'
              />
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
      {/* fullfil modal */}
      <Modal
        isOpen={addFulfillmentModal}
        onClose={() => setAddFulfillmentModal(false)}
        contentClassName={'lg:max-w-[500px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Mark as Fulfilled'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <p className='text-small text-sm'>
            By marking the item fulfilled you are confirming delivery is complete. You can cancel
            the fulfilment at anytime from the item itself
          </p>
          <div>
            <Label htmlFor='FulfillmentDate' className={'text-small mb-2 !text-sm'}>
              Fulfillment Date
            </Label>
            <DatePicker
              id='FulfillmentDate'
              buttonClassName={'lg:w-1/2 w-full text-heading h-[45px] !pl-11'}
              defaultValue='Zk 0.00'
            />
          </div>
          <Link href={`/dashboard/orders/${orderId}/fulfill-order`}>
            <Button className={'w-36'}>Mark as Fulfill</Button>
          </Link>
        </ModalBody>
      </Modal>
      {/* edit tracking modal  */}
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
      {/* edit delivery modal */}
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
            onClick={() => setEditDeliveryModal(false)}
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      {/*Cancel order  */}
      <Modal
        isOpen={orderCancelModal}
        onClose={() => setOrderCancelModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Cancel Order #1005?'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <h5 className='text-paragraph mb-5 font-bold'>Refund Payments</h5>
          <div>
            <RadioGroup defaultValue='now'>
              <div className='flex space-x-4 rounded-xl border p-4'>
                <RadioGroupItem value='now' id='r1' className={'mt-1'} />
                <Label htmlFor='r1' className={'flex flex-col items-start gap-1'}>
                  <span className='text-paragraph text-sm font-semibold'>Now</span>
                  <span className='text-small text-xs'>Refund ZK 4,007.80 (Manual)</span>
                </Label>
              </div>
              <div className='flex space-x-4 rounded-xl border p-4'>
                <RadioGroupItem value='later' id='r2' className={'mt-1'} />
                <Label htmlFor='r2' className={'flex flex-col items-start gap-1'}>
                  <span className='text-paragraph text-sm font-semibold'>Later</span>
                  <span className='text-small text-xs'>
                    Your customer won’t be refunded. Refund the amount owed at a later point.
                  </span>
                </Label>
              </div>
            </RadioGroup>
            <div className='my-4 rounded-xl border p-4'>
              <div className='relative mb-4'>
                <Label htmlFor='Reason for Cancellation' className='text-small !text-sm'>
                  Reason for Cancellation
                </Label>
                <Input
                  id='Reason for Cancellation'
                  placeholder='Customer Changed or Canceled Request'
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
              <div className='relative'>
                <Label htmlFor='Type Notes' className='text-small !text-sm'>
                  Reason for Cancellation
                </Label>
                <Input
                  id='Type Notes'
                  placeholder='Type Notes'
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
              <p className='text-small my-5 text-sm'>Only you and your staff can see this note.</p>
              <div className='flex flex-wrap items-center gap-8 lg:gap-16'>
                <div className='flex gap-2'>
                  <Checkbox id='send-notification' />
                  <Label htmlFor='send-notification' className={'text-small !text-sm'}>
                    Restock Inventory
                  </Label>
                </div>
                <div className='flex gap-2'>
                  <Checkbox id='reaso' />
                  <Label htmlFor='reaso' className={'text-small !text-sm'}>
                    Send a Notification to The Customer
                  </Label>
                </div>
              </div>
            </div>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'}>Keep Request</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel Request
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* duplicate modal */}
      <Modal
        isOpen={duplicateOrderModal}
        onClose={() => setDuplicateOrderModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Duplicate order?'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <p className='text-small mb-8 text-sm'>
            Duplicating this order will create and include any changes. Do you want to duplicate
            this order?
          </p>
          <div className='flex flex-wrap gap-2'>
            <Button className={'sm:w-36'}>Duplicate</Button>
            <Button className={'sm:w-36'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* duplicate order modal */}
      <Modal
        isOpen={leaveWithoutSavingModal}
        onClose={() => setLeaveWithoutSavingModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Leave Page With Unsaved Changes?'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <p className='text-small mb-8 text-sm'>
            Leaving this page will delete all unsaved changes.
          </p>
          <div className='flex flex-wrap gap-2'>
            <Button className={'sm:w-36'}>Done</Button>
            <Button className={'sm:w-36'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* Enter Credit Card modal */}
      <Modal
        isOpen={creditCardModal}
        onClose={() => setCreditCardModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Enter Credit Card'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-7 px-10 lg:space-y-8'>
          <div className='relative w-full'>
            <Label htmlFor='Card Number' className={'text-small mb-2 !text-sm'}>
              Card Number
            </Label>
            <Input
              id='Card Number'
              className={'text-heading h-[45px] pl-16'}
              placeholder='type here'
            />
            <span className='absolute top-[35px] left-[28px]'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='19'
                height='21'
                viewBox='0 0 19 21'
                fill='none'
              >
                <path
                  d='M5.58594 1V3.75'
                  stroke='#CA2026'
                  strokeWidth='1.5'
                  stroke-miterlimit='10'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M12.9141 1V3.75'
                  stroke='#CA2026'
                  strokeWidth='1.5'
                  stroke-miterlimit='10'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M1.46094 7.5H17.0443'
                  stroke='#CA2026'
                  strokeWidth='1.5'
                  stroke-miterlimit='10'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M17.5 6.95833V14.75C17.5 17.5 16.125 19.3333 12.9167 19.3333H5.58333C2.375 19.3333 1 17.5 1 14.75V6.95833C1 4.20833 2.375 2.375 5.58333 2.375H12.9167C16.125 2.375 17.5 4.20833 17.5 6.95833Z'
                  stroke='#CA2026'
                  strokeWidth='1.5'
                  stroke-miterlimit='10'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M12.6408 11.724H12.649'
                  stroke='#CA2026'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M12.6408 14.474H12.649'
                  stroke='#CA2026'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M9.24236 11.724H9.25059'
                  stroke='#CA2026'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M9.24236 14.474H9.25059'
                  stroke='#CA2026'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M5.85955 11.724H5.86778'
                  stroke='#CA2026'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M5.85955 14.474H5.86778'
                  stroke='#CA2026'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </span>
          </div>
          <div className='grid grid-cols-1 gap-5 lg:grid-cols-2'>
            <div className='relative w-full'>
              <Label htmlFor='expire' className={'text-small mb-2 !text-sm'}>
                Expire
              </Label>
              <Input
                id='expire'
                className={'text-heading h-[45px] pl-16'}
                placeholder='type here'
              />
              <span className='absolute top-[35px] left-[28px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='19'
                  height='21'
                  viewBox='0 0 19 21'
                  fill='none'
                >
                  <path
                    d='M5.58594 1V3.75'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.9141 1V3.75'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M1.46094 7.5H17.0443'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M17.5 6.95833V14.75C17.5 17.5 16.125 19.3333 12.9167 19.3333H5.58333C2.375 19.3333 1 17.5 1 14.75V6.95833C1 4.20833 2.375 2.375 5.58333 2.375H12.9167C16.125 2.375 17.5 4.20833 17.5 6.95833Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.6408 11.724H12.649'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.6408 14.474H12.649'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M9.24236 11.724H9.25059'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M9.24236 14.474H9.25059'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.85955 11.724H5.86778'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.85955 14.474H5.86778'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='cvv' className={'text-small mb-2 !text-sm'}>
                CVV
              </Label>
              <Input id='cvv' className={'text-heading h-[45px] pl-16'} placeholder='type here' />
              <span className='absolute top-[35px] left-[28px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='18'
                  viewBox='0 0 21 18'
                  fill='none'
                >
                  <path
                    d='M1 5.57812H19.3333'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.1719 12.9141H10.6719'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M13.1719 12.9141H16.8385'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.07 1H15.2542C18.5175 1 19.3333 1.80667 19.3333 5.02417V12.55C19.3333 15.7675 18.5175 16.5742 15.2633 16.5742H5.07C1.81583 16.5833 1 15.7767 1 12.5592V5.02417C1 1.80667 1.81583 1 5.07 1Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <div className='relative w-full'>
            <Label htmlFor='name' className={'text-small mb-2 !text-sm'}>
              Name on Card
            </Label>
            <Input id='name' className={'text-heading h-[45px] pl-8'} placeholder='type here' />
          </div>
          <div className='my-8 space-y-2.5'>
            <p className='text-heading text-sm font-semibold'>Billing Address</p>
            <p className='text-small flex items-center gap-2 text-sm'>
              <Checkbox defaultChecked />
              <span>Same as Shipping Address</span>
            </p>
          </div>
          <div className='flex flex-wrap gap-2'>
            <Button className={'sm:w-40'}>Charge ZK 4007.80</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* Mark as paid modal */}
      <Modal
        isOpen={markAsPaidModal}
        onClose={() => setMarkAsPaidModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Mark as Paid'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-7 px-10 lg:space-y-8'>
          <div className='relative w-full'>
            <Label htmlFor='Deposit to' className={'text-small mb-2 !text-sm'}>
              Deposit to
            </Label>
            <Input
              id='Deposit to'
              className={'text-heading h-[45px] pl-16'}
              placeholder='type here'
            />
            <span className='absolute top-[35px] left-[28px]'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='21'
                height='21'
                viewBox='0 0 21 21'
                fill='none'
              >
                <path
                  d='M7.11719 12.2981C7.11719 13.4806 8.02469 14.434 9.15219 14.434H11.453C12.4339 14.434 13.2314 13.5998 13.2314 12.5731C13.2314 11.4548 12.7455 11.0606 12.0214 10.804L8.32719 9.52063C7.60302 9.26396 7.11719 8.86979 7.11719 7.75146C7.11719 6.72479 7.91469 5.89062 8.89552 5.89062H11.1964C12.3239 5.89062 13.2314 6.84396 13.2314 8.02646'
                  stroke='#CA2026'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M10.1641 4.66406V15.6641'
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
          <div className='grid grid-cols-1 gap-5 lg:grid-cols-2'>
            <div className='relative w-full'>
              <Label htmlFor='Payment Method' className={'text-small mb-2 !text-sm'}>
                Payment Method
              </Label>
              <Input
                id='Payment Method'
                className={'text-heading h-[45px] pl-16'}
                placeholder='type here'
              />
              <span className='absolute top-[35px] left-[28px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='18'
                  viewBox='0 0 21 18'
                  fill='none'
                >
                  <path
                    d='M1 5.57812H19.3333'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.1719 12.9141H10.6719'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M13.1719 12.9141H16.8385'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.07 1H15.2542C18.5175 1 19.3333 1.80667 19.3333 5.02417V12.55C19.3333 15.7675 18.5175 16.5742 15.2633 16.5742H5.07C1.81583 16.5833 1 15.7767 1 12.5592V5.02417C1 1.80667 1.81583 1 5.07 1Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Payment Date' className={'text-small mb-2 !text-sm'}>
                Payment Date
              </Label>
              <Input
                id='Payment Date'
                className={'text-heading h-[45px] pl-16'}
                placeholder='type here'
              />
              <span className='absolute top-[35px] left-[28px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='19'
                  height='21'
                  viewBox='0 0 19 21'
                  fill='none'
                >
                  <path
                    d='M5.58594 1V3.75'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.9141 1V3.75'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M1.46094 7.5H17.0443'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M17.5 6.95833V14.75C17.5 17.5 16.125 19.3333 12.9167 19.3333H5.58333C2.375 19.3333 1 17.5 1 14.75V6.95833C1 4.20833 2.375 2.375 5.58333 2.375H12.9167C16.125 2.375 17.5 4.20833 17.5 6.95833Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    stroke-miterlimit='10'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.6408 11.724H12.649'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.6408 14.474H12.649'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M9.24236 11.724H9.25059'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M9.24236 14.474H9.25059'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.85955 11.724H5.86778'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.85955 14.474H5.86778'
                    stroke='#CA2026'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <div className='flex flex-wrap gap-2'>
            <Button className={'sm:w-40'}>Mark as Paid</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* edit job modal */}
      <Modal
        isOpen={editJobModal}
        onClose={() => setEditJobModal(false)}
        contentClassName={'max-w-full lg:max-w-[1024px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Job'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-10'>
          <div className='w-full'>
            <Label htmlFor='Jobs' className={'mb-3 !text-sm'}>
              Jobs
            </Label>
            <Select>
              <SelectTrigger
                customArrow={<ChevronsUpDown />}
                className={'!h-11 w-full pl-5 font-medium'}
              >
                <SelectValue placeholder='Select jobs' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='job1'>Job 1</SelectItem>
                <SelectItem value='job2'>Job 2</SelectItem>
                <SelectItem value='job3'>Job 3</SelectItem>
                <SelectItem value='job4'>Job 4</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </ModalBody>
        <ModalFooter className={'justify-start px-10'}>
          <Button className='sm:w-32'>Save</Button>
          <Button variant='outline' className={'sm:w-32'} onClick={() => setEditJobModal(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      {/* create job modal */}
      <Modal
        isOpen={createJobModal}
        onClose={() => setCreateJobModal(false)}
        contentClassName={'max-w-full xl:max-w-[1280px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Create Job'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-10'>
          <div className='flex flex-col gap-11 xl:flex-row'>
            {/* left side  */}
            <div className='flex-1 space-y-11'>
              {/* job type, title and description  */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                <div className='mb-6'>
                  <Label htmlFor='jobtype' className={'mb-3 !text-sm'}>
                    Job Type
                  </Label>
                  <Select defaultValue='service'>
                    <SelectTrigger
                      customArrow={<ChevronsUpDown className='h-4 w-4' />}
                      className={'w-full pl-2 font-medium sm:pl-10'}
                    >
                      <SelectValue placeholder='service' />
                    </SelectTrigger>
                    <SelectContent align='end'>
                      <SelectItem value='service'>Service</SelectItem>
                      <SelectItem value='product'>Product</SelectItem>
                      <SelectItem value='package'>Package</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='mb-6'>
                  <Label htmlFor='title' className={'mb-3 !text-sm'}>
                    Title
                  </Label>
                  <Select defaultValue='repair'>
                    <SelectTrigger
                      customArrow={<ChevronsUpDown className='h-4 w-4' />}
                      className={'w-full pl-2 font-medium sm:pl-10'}
                    >
                      <SelectValue placeholder='repair' />
                    </SelectTrigger>
                    <SelectContent align='end'>
                      <SelectItem value='repair'>Repair</SelectItem>
                      <SelectItem value='installation'>Installation</SelectItem>
                      <SelectItem value='maintenance'>Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='mb-6'>
                  <Label htmlFor='description' className={'mb-3 !text-sm'}>
                    Description
                  </Label>
                  <Textarea id='description' className={'w-full pl-2 font-medium sm:pl-10'}>
                    - Routine maintenance - Replace spark plugs - Replace air filter
                  </Textarea>
                </div>
              </div>
              {/* vehicles details  */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Vehicle Details</h6>
                </div>
                {/* content  */}
                <div>
                  <div className='mb-6'>
                    <Label htmlFor='vehicle' className={'mb-3 !text-sm'}>
                      Vehicle
                    </Label>
                    <Select defaultValue='2024-Toyota-Hilux-ALC-1800'>
                      <SelectTrigger
                        customArrow={<ChevronsUpDown className='h-4 w-4' />}
                        className={'w-full pl-2 font-medium sm:pl-10'}
                      >
                        <SelectValue placeholder='vehicle' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='2024-Toyota-Hilux-ALC-1800'>
                          2024 Toyota Hilux ALC 1800
                        </SelectItem>
                        <SelectItem value='2023-Toyota-Hilux-ALC-1800'>
                          2023 Toyota Hilux ALC 1800
                        </SelectItem>
                        <SelectItem value='2022-Toyota-Hilux-ALC-1800'>
                          2022 Toyota Hilux ALC 1800
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className='flex gap-5'>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Mileageatintake' className={'mb-3 !text-sm'}>
                        Mileage at in take
                      </Label>
                      <Select defaultValue='23489'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='vehicle' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='23489'>23,489</SelectItem>
                          <SelectItem value='23490'>23,490</SelectItem>
                          <SelectItem value='23491'>23,491</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Fuellevelatintake' className={'mb-3 !text-sm'}>
                        Fuel level at intake
                      </Label>
                      <Select defaultValue='HalfTank'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='vehicle' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='HalfTank'>Half Tank</SelectItem>
                          <SelectItem value='FullTank'>Full Tank</SelectItem>
                          <SelectItem value='EmptyTank'>Empty Tank</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
              {/* Arrival & Intake */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Arrival & Intake</h6>
                </div>
                {/* content  */}
                <div>
                  <div className='flex gap-5'>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='ArrivalMethod' className={'mb-3 !text-sm'}>
                        Arrival Method
                      </Label>
                      <Select defaultValue='Pick-up'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='Pick up' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Pick-up'>Pick-up</SelectItem>
                          <SelectItem value='Drop-off'>Drop-off</SelectItem>
                          <SelectItem value='Delivery'>Delivery</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Intake-date' className={'mb-3 !text-sm'}>
                        Intake date
                      </Label>
                      <Select defaultValue='Apr-30-2025'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='Apr 30, 2025' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Apr-30-2025'>Apr 30, 2025</SelectItem>
                          <SelectItem value='May-1-2025'>May 1, 2025</SelectItem>
                          <SelectItem value='May-2-2025'>May 2, 2025</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className='mb-6'>
                    <Label htmlFor='Pre-job-Inspection ' className={'mb-3 !text-sm'}>
                      Pre-job Inspection
                    </Label>
                    <Select defaultValue='Vehicle-Inspection-Toyota-Hilux-ALC-1800'>
                      <SelectTrigger
                        customArrow={<ChevronsUpDown className='h-4 w-4' />}
                        className={'w-full pl-2 font-medium sm:pl-10'}
                      >
                        <SelectValue placeholder='vehicle' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Vehicle-Inspection-Toyota-Hilux-ALC-1800'>
                          Vehicle Inspection Toyota Hilux ALC 1800
                        </SelectItem>
                        <SelectItem value='Vehicle-Inspection-Toyota-Hilux-ALC-2000'>
                          Vehicle Inspection Toyota Hilux ALC 2000
                        </SelectItem>
                        <SelectItem value='Vehicle-Inspection-Toyota-Hilux-ALC-2200'>
                          Vehicle Inspection Toyota Hilux ALC 2200
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              {/* Job Execution  */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Job Execution</h6>
                </div>
                {/* content  */}
                <div>
                  <div className='mb-6'>
                    <Label htmlFor='workdone' className={'mb-3 !text-sm'}>
                      Work Done
                    </Label>
                    <Textarea id='description' className={'w-full pl-2 font-medium sm:pl-10'}>
                      Oil Service - Engine oil (10W-40) & oil filter replaced Engine Service - Air
                      filter replaced - Spark plugs replaced
                    </Textarea>
                  </div>
                  <div className='flex gap-5'>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Technician' className={'mb-3 !text-sm'}>
                        Technician
                      </Label>
                      <Select defaultValue='Willmore-Scott'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='Willmore Scott' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Willmore-Scott'>Willmore Scott</SelectItem>
                          <SelectItem value='Willmore-Scott-2'>Willmore Scott 2</SelectItem>
                          <SelectItem value='Willmore-Scott-3'>Willmore Scott 3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Date-Completed ' className={'mb-3 !text-sm'}>
                        Date Completed
                      </Label>
                      <Select defaultValue='Apr-30-2025'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='Apr 30, 2025' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Apr-30-2025'>Apr 30, 2025</SelectItem>
                          <SelectItem value='May-1-2025'>May 1, 2025</SelectItem>
                          <SelectItem value='May-2-2025'>May 2, 2025</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
              {/* Completion and Handover */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Completion and Handover</h6>
                </div>
                {/* content  */}
                <div>
                  <div className='flex gap-5'>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Job-Outcome' className={'mb-3 !text-sm'}>
                        Job Outcome
                      </Label>
                      <Select defaultValue='Completed'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='Completed' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Completed'>Completed</SelectItem>
                          <SelectItem value='Pending'>Pending</SelectItem>
                          <SelectItem value='Cancelled'>Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Return-Method' className={'mb-3 !text-sm'}>
                        Return Method
                      </Label>
                      <Select defaultValue='Drop-off'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='Apr 30, 2025' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Drop-off'>Drop-off</SelectItem>
                          <SelectItem value='Pick-up'>Pick-up</SelectItem>
                          <SelectItem value='Delivery'>Delivery</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className='mb-6'>
                    <Label htmlFor='Recommendations' className={'mb-3 !text-sm'}>
                      Recommendations
                    </Label>
                    <Textarea id='Recommendations' className={'w-full pl-2 font-medium sm:pl-10'}>
                      1. Brake Rotors - Front brake rotors were skimmed but now measure outside
                      specifications and require replacement 2. Window Washer - Window washer level
                      is below minimum and requires top up 3. Combination Switch - Internal contacts
                      cleaned but showing signs of wear and may need replacement
                    </Textarea>
                  </div>
                  <div className='flex gap-5'>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Next-Service-Due' className={'mb-3 !text-sm'}>
                        Next Service Due
                      </Label>
                      <Select defaultValue='30-Nov-2025'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='30 Nov, 2025' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='30-Nov-2025'>30 Nov, 2025</SelectItem>
                          <SelectItem value='30-Dec-2025'>30 Dec, 2025</SelectItem>
                          <SelectItem value='30-Jan-2026'>30 Jan, 2026</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='mb-6 w-full'>
                      <Label htmlFor='Next-Service-mileage' className={'mb-3 !text-sm'}>
                        Next Service mileage
                      </Label>
                      <Select defaultValue='23500'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='h-4 w-4' />}
                          className={'w-full pl-2 font-medium sm:pl-10'}
                        >
                          <SelectValue placeholder='Apr 30, 2025' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='23500'>23,500 KM</SelectItem>
                          <SelectItem value='24000'>24,000 KM</SelectItem>
                          <SelectItem value='24500'>24,500 KM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
              {/* Inspection  */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Inspection </h6>
                  <PlusCircle className='text-primary' />
                </div>
                {/* content  */}
                <div>
                  <p className='text-small'>Vehicle Pick up Inspection ALC3418</p>
                </div>
              </div>
              {/* Delivery   */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Delivery </h6>
                  <PlusCircle className='text-primary' />
                </div>
                {/* content  */}
                <div>
                  <p className='text-small'>Pick up</p>
                  <p className='text-small'>Drop off</p>
                </div>
              </div>
              {/* Ordered items  */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Ordered items</h6>
                  <PlusCircle className='text-primary' />
                </div>
                {/* content  */}
                <div>
                  <p className='text-small'>Toyota Air Filter 93125-904560</p>
                </div>
              </div>
            </div>
            {/* right side  */}
            <div className='w-full space-y-11 xl:w-[35%]'>
              <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Unfulfilled #1004</h6>
                  <p className='text-small'>P. O Box 30537</p>
                </div>
                {/* content  */}
                <div>
                  <h6 className='text-heading bg-primary/10 rounded-xl px-8 py-5 font-bold'>
                    Billy Smith
                  </h6>
                  <div>
                    {[{}, {}].map((_, index) => (
                      <div key={index} className='my-3 flex justify-between gap-5 rounded-xl'>
                        <Image
                          src={carImage}
                          alt='car image'
                          width={100}
                          height={70}
                          className='bg-primary/10 w-26 rounded-xl p-2'
                        />
                        <div>
                          <h6 className='text-heading font-bold'>
                            Tune up - scheduled maintenance{' '}
                          </h6>
                          <p className='font-medium text-red-500'>Remove</p>
                        </div>
                        <ChevronDown />
                      </div>
                    ))}
                    <p className='text-primary font-medium'>see more</p>
                  </div>
                </div>
              </div>
              {/* status  */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Status</h6>
                </div>
                {/* content  */}
                <div>
                  <h6 className='text-small mb-5'>In Progress</h6>
                  <Select defaultValue='In Progress'>
                    <SelectTrigger
                      customArrow={<ChevronsUpDown className='h-4 w-4' />}
                      className={'!h-[51px] w-full pl-2 font-medium sm:pl-10'}
                    >
                      <SelectValue placeholder='In Progress' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='In Progress'>In Progress</SelectItem>
                      <SelectItem value='Completed'>Completed</SelectItem>
                      <SelectItem value='Pending'>Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {/* Notes  */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Job Owner</h6>
                </div>
                {/* content  */}
                <div>
                  <div className='relative'>
                    <Search className='text-primary absolute top-[16px] left-3' size={20} />
                    <Input defaultValue='B' className={'!h-[51px] pl-12'} />
                  </div>
                  <div className='dark:divide-input mt-5 flex flex-col divide-y divide-[#e2e2e2] rounded-xl shadow'>
                    {[{}, {}].map((_, index) => (
                      <div key={index} className='p-5'>
                        <p className='text-paragraph font-semibold'>Billy Smith</p>
                        <p className='text-small text-sm'>billy smith@@finmark.com</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* status  */}
              <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading text-lg font-bold'>Notes</h6>
                  <p className='text-primary'>Edit</p>
                </div>
                {/* content  */}
                <div>
                  <h6 className='text-small mb-5'>No Notes From Customer</h6>
                </div>
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter className={'justify-start px-10'}>
          <Button className='sm:w-32'>Create Job</Button>
          <Button variant='outline' className={'sm:w-32'} onClick={() => setCreateJobModal(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      <CrateFulFillment setFulfillmentModal={setFulfillmentModal} fulfillmentModal={fulfillmentModal}/>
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
