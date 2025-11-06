'use client';
import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronsUpDown, Clock4, TriangleAlert } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import React from 'react';
import FulfillmentSummary from '../../fulfill-order/components/fulfillment-summary';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import FileUploadComponent from '@/components/ui/file-upload';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu";

import handImg from "@/assets/icons/hand.svg"
import blockImg from "@/assets/icons/block.svg"
import { Input } from '@/components/ui/input';

export function OrderFulFillmentContent() {
  const { orderId } = useParams();
  const searchParams = useSearchParams()
  const search = searchParams.get('search');
  const [step, setStep] = React.useState('default');
  const [editPolicyModal, setEditPolicyModal] = React.useState(false);
  const [editTrackingModal, setEditTrackingModal] = React.useState(false);
  const [editJobModal, setEditJobModal] = React.useState(false);
  const [editDocumentModal, setEditDocumentModal] = React.useState(false);
  const [mergeItemVisible, setMergeItemVisible] = React.useState(false);

  return (
    <div>
      <div className='mb-4 flex flex-wrap items-center gap-2 lg:justify-end'>
        <Button
          onClick={() => {
            setStep('default');
          }}
        >
          Default
        </Button>
        <Button
          onClick={() => {
            setStep('releaseHold');
          }}
        >
          Release Hold
        </Button>
        <Button
          onClick={() => {
            setStep('changeLocation');
          }}
        >
          ChangeLocation
        </Button>
        <Button
          onClick={() => {
            setStep('mergeFulfillment');
          }}
        >
          Merge Fulfillment
        </Button>
        <Button
          onClick={() => {
            setStep('split');
          }}
        >
          Split
        </Button>
      </div>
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
            /dashboard/orders/edit/${orderId}
            `}
            className='text-small whitespace-nowrap'
          >
            Edit
          </Link>
          <span className='text-small whitespace-nowrap'>More Action</span>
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
          {/* Unfulfilled for default  */}
          {(step === 'default' || step === 'changeLocation' || step === 'split') && (
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Fulfilled (2)</h6>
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
                        onClick={() => setEditJobModal(true)}
                        className="flex items-center gap-4 cursor-pointer select-none"
                      >
                        <Image
                          src={handImg}
                          alt="hand icon"
                          width={40}
                          height={40}
                          className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                        />
                        <span className="text-paragraph text-sm">Edit Job</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setEditPolicyModal(true)}
                        className="flex items-center gap-4 cursor-pointer select-none"
                      >
                        <Image
                          src={handImg}
                          alt="hand icon"
                          width={40}
                          height={40}
                          className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                        />
                        <span className="text-paragraph text-sm">Edit Policy</span>
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onClick={() => setEditTrackingModal(true)}
                        className="flex items-center gap-4 cursor-pointer select-none"
                      >
                        <Image
                          src={blockImg}
                          alt="block icon"
                          width={40}
                          height={40}
                          className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                        />
                        <span className="text-paragraph text-sm">Edit Delivery</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setEditDocumentModal(true)}
                        className="flex items-center gap-4 cursor-pointer select-none"
                      >
                        <Image
                          src={blockImg}
                          alt="block icon"
                          width={40}
                          height={40}
                          className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                        />
                        <span className="text-paragraph text-sm">Edit Documents</span>
                      </DropdownMenuItem>

                      <DropdownMenuItem className="flex items-center gap-4 cursor-pointer select-none">
                        <Image
                          src={blockImg}
                          alt="block icon"
                          width={40}
                          height={40}
                          className="w-12 h-12 p-2.5 bg-primary/5 rounded-lg"
                        />
                        <span className="text-paragraph text-sm">Cancel Fulfillment</span>
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              {/* content  */}
              <div>
                <div className='bg-primary/5 flex flex-col gap-5 rounded-xl p-4 px-7'>
                  <div className='flex flex-col gap-1'>
                    <p className='text-small flex flex-wrap items-center gap-4 text-sm'>
                      <span>Delivery Method</span>
                      <span className='grow text-right'>Booking Pickup</span>
                    </p>
                    <p className='text-paragraph flex flex-wrap items-center gap-4 text-sm font-medium'>
                      <span>Shipping not Required</span>
                      <span className='grow sm:text-right'>Wsata, 2M | 29 Jun, 2024 | 9:30 pm</span>
                    </p>
                  </div>
                </div>
                <FulfillmentSummary />
                <div className='my-8 space-y-5'>
                  {[{}, {}].map((item, index) => (
                    <div key={index} className='flex flex-wrap items-center justify-between gap-4'>
                      <div className='flex items-center gap-4'>
                        <Image
                          src={carImage}
                          width={100}
                          height={70}
                          className='bg-primary/10 h-16 w-28 rounded-xl'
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
                          ZK 34,000.00 x 1
                        </p>
                        <p className='text-paragraph font-bold'>ZK 34,000.00</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className={'w-40'}>Fulfill Item</Button>
              </div>
            </div>
          )}
          {/* Unfulfilled for releaseHold  */}
          {step === 'releaseHold' && (
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>On Hold (2)</h6>
              </div>
              {/* content  */}
              <div>
                <div className='bg-primary/5 flex flex-col gap-5 rounded-xl p-4 px-7'>
                  <div className='flex flex-col gap-1 space-y-2'>
                    <p className='text-paragraph flex flex-wrap items-center gap-4 text-sm'>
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
                <div className='my-8 space-y-5'>
                  {[{}, {}].map((item, index) => (
                    <div key={index} className='flex flex-wrap items-center justify-between gap-4'>
                      <div className='flex items-center gap-4'>
                        <Image
                          src={carImage}
                          width={100}
                          height={70}
                          className='bg-primary/10 h-16 w-28 rounded-xl'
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
                <Button className={'w-40'}>Release Hold</Button>
              </div>
            </div>
          )}
          {/* Unfulfilled for mergeFulfillment  */}
          {step === 'mergeFulfillment' && (
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Unfulfilled (2)</h6>
              </div>
              {/* content  */}
              <div>
                <div className='bg-primary/5 flex flex-col gap-5 rounded-xl p-4 px-7'>
                  <div className='flex flex-col gap-1 space-y-2'>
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
                <div className='my-8 space-y-5'>
                  {[{}, {}].map((item, index) => (
                    <div key={index} className='flex flex-wrap items-center justify-between gap-4'>
                      <div className='flex items-center gap-4'>
                        <Image
                          src={carImage}
                          width={100}
                          height={70}
                          className='bg-primary/10 h-16 w-28 rounded-xl'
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
                <Button className={'w-40'}>Release Hold</Button>
              </div>
            </div>
          )}
          {/* repeat for default */}
          {(step === 'default' || step === 'changeLocation' || step === 'split') && (
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Unfulfilled (2)</h6>
              </div>
              {/* content  */}
              <div>
                <div className={step === 'default' ? 'mb-8' : 'mb-5'}>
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
                {step === 'default' && (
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
                            Inventory Out Of Stock
                          </SelectItem>
                          <SelectItem value='address-incorrect'>Address Incorrect</SelectItem>
                          <SelectItem value='high-risk-of-fraud'>High Risk Of Fraud</SelectItem>
                          <SelectItem value='awaiting-payment'>Awaiting Payment</SelectItem>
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
                )}
                {step === 'changeLocation' && (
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
                <div className='flex items-center gap-2'>
                  {step === 'split' ? (
                    <Button className={'sm:w-40'}>Split Fulfillment</Button>
                  ) : (
                    <Button className={'sm:w-40'}>Hold Fulfillment</Button>
                  )}
                  <Button className={'sm:w-40'} variant={'outline'}>
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}
          {/* repeat for release hold and merge */}
          {step === 'releaseHold' && (
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>On Hold (2)</h6>
              </div>
              {/* content  */}
              <div>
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
                          <Checkbox />
                          <Image
                            src={carImage}
                            width={300}
                            height={200}
                            className='bg-primary/5 w-20 rounded-lg p-2'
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
                      <div className={mergeItemVisible ? 'hidden' : 'block'}>
                        <p className='text-small mt-5 text-xs'>
                          Select which fulfillment to merge these items into
                        </p>
                        <div className='my-5'>
                          {[{}, {}].map((item, index) => (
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
                          ))}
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
                <div className='flex items-center gap-2'>
                  <Button className={'sm:w-40'}>Merge Fulfillment</Button>
                  <Button className={'sm:w-40'} variant={'outline'}>
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}
          {/* repeat for merge fulfillment */}
          {step === 'mergeFulfillment' && (
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>On Hold (2)</h6>
              </div>
              {/* content  */}
              <div>
                <div className='bg-primary/5 mb-2 flex flex-col gap-5 rounded-xl p-4 px-7'>
                  <div className='flex flex-col gap-1 space-y-2'>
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
                          <Checkbox />
                          <Image
                            src={carImage}
                            width={300}
                            height={200}
                            className='bg-primary/5 w-20 rounded-lg p-2'
                          />
                          <p className='text-heading flex flex-col font-bold'>
                            Sachs Airmatic Shocks
                          </p>
                        </div>
                        <p className='text-heading font-bold whitespace-nowrap'>x 1</p>
                      </div>
                      <div className={mergeItemVisible ? 'hidden' : 'block'}>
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
                            <span className='text-paragraph text-sm font-semibold'>Shipping</span>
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
                <div className='flex items-center gap-2'>
                  <Button className={'sm:w-40'}>Merge Fulfillment</Button>
                  <Button className={'sm:w-40'} variant={'outline'}>
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          )}
          {/* Payment pending  */}
          {
            search === 'refund' ? (<div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Partially refunded</h6>
              </div>
              {/* content  */}
              <div>
                <div className='mb-4 grid grid-cols-3'>
                  <p className='text-small text-sm'>Subtotal</p>
                  <p className='text-small justify-self-center text-sm'>3 Items</p>
                  <p className='text-small justify-self-end text-sm font-bold'>ZK 37,455.00</p>
                </div>
                <div className='mb-4 grid grid-cols-3'>
                  <p className='text-small text-sm'>Taxes</p>
                  <p className='text-small justify-self-center text-sm'>Vat 16%</p>
                  <p className='text-small justify-self-end text-sm font-bold'>ZK 1512.00</p>
                </div>
                <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
                <div className='flex items-center justify-between gap-4 border-border pt-2'>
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
            </div>) : (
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
              </div>)
          }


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
          {/* Conversation Summary  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Conversation Summary</h6>
            </div>
            {/* content  */}
            <div className='space-y-3'>
              <p className='text-small flex items-center gap-4 text-sm'>
                <span className='bg-primary inline-block h-2.5 w-2.5 rounded-full'></span>
                <span>This is their 1st order</span>
              </p>
              <p className='text-small flex items-center gap-4 text-sm'>
                <span className='bg-primary inline-block h-2.5 w-2.5 rounded-full'></span>
                <span>1st session was direct to your store </span>
              </p>
              <p className='text-small flex items-center gap-4 text-sm'>
                <span className='bg-primary inline-block h-2.5 w-2.5 rounded-full'></span>
                <span>1 session over 1 day</span>
              </p>
              <p className='text-primary text-xs'>View conversation details</p>
            </div>
          </div>
          {/* Fraud Analysis  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Fraud Analysis</h6>
            </div>
            {/* content  */}
            <div>
              <p className='text-small text-sm'>Not available</p>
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
        </div>
      </div>
      <Modal
        isOpen={editDocumentModal}
        onClose={() => setEditDocumentModal(false)}
        contentClassName={'md:max-w-[560px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Upload Document'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <FileUploadComponent onClose={() => setEditDocumentModal(false)} />
        </ModalBody>
      </Modal>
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
                    Courier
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
            <div className='w-full col-span-2'>
              <Label htmlFor='trackingUrl' className={'mb-3 !text-sm'}>
                Tracking URL
              </Label>
              <Input
                id='trackingUrl'
                defaultValue='Type here'
                className={'h-11 pl-5 font-bold'}
              />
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
        isOpen={editJobModal}
        onClose={() => setEditJobModal(false)}
        contentClassName={'max-w-full lg:max-w-[1024px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Job Info'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-10'>
          <div className='w-full flex gap-4 lg:gap-12 flex-wrap'>
            <div className='flex-1'>
              <Label htmlFor='Jobs' className={'mb-3 !text-sm'}>
                Job number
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
            <div className='w-16 mt-4'>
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
            </div>
          </div>
          <button className='text-primary'>+ Add another job number</button>
        </ModalBody>
        <ModalFooter className={'justify-start px-10'}>
          <Button className='sm:w-32'>Save</Button>
          <Button variant='outline' className={'sm:w-32'} onClick={() => setEditJobModal(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      <Modal
        isOpen={editPolicyModal}
        onClose={() => setEditPolicyModal(false)}
        contentClassName={'max-w-full lg:max-w-[1024px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Policy Info'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-10'>
          <div className='w-full flex gap-4 lg:gap-12 flex-wrap'>
            <div className='flex-1'>
              <Label htmlFor='Jobs' className={'mb-3 !text-sm'}>
                Job number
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
            <div className='w-16 mt-4'>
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
            </div>
          </div>
          <button className='text-primary'>+ Add another policy number</button>
        </ModalBody>
        <ModalFooter className={'justify-start px-10'}>
          <Button className='sm:w-32'>Save</Button>
          <Button variant='outline' className={'sm:w-32'} onClick={() => setEditJobModal(false)}>
            Cancel
          </Button>
        </ModalFooter>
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
