'use client';
import carImage from '@/assets/images/carImage.svg';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker } from '@/components/ui/date-inputs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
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
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleCheck,
  Clock4,
  Plus,
  Search,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import PolicyExpandedContents from './policy-expanded-contents';
import FileUploadComponent from '@/components/ui/file-upload';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import handImg from "@/assets/icons/hand.svg"
import blockImg from "@/assets/icons/block.svg"

export function PolicyDetailsContent() {
  const { policyId } = useParams();
  const [createClaimModal, setCreateClaimModal] = useState(false);
  const [linkToOrder, setLinkToOrder] = useState(false);
  const [orderCancelModal, setOrderCancelModal] = useState(false);
  const [selectVehicleModal2, setSelectVehicleModal2] = useState(false);
  const [selectDriversModal2, setSelectDriversModal2] = useState(false);
  const [claims, setClaims] = useState([]);
  const [editPolicyModal, setEditPolicyModal] = useState(false);
  const [editRenewalDetailsModal, setEditRenewalDetailsModal] = useState(false);
  const [date, setDate] = useState(new Date());
  const [editPaymentDetailsModal, setEditPaymentDetailsModal] = useState(false);
  const [premiumOverride, setPremiumOverride] = useState(false);
  const [editDocumentModal, setEditDocumentModal] = useState(false);

  const [premiumOrder, setPremiumOrder] = useState(false)


  return (
    <div>
      <div className='flex flex-wrap items-center justify-between gap-5 rounded-lg border p-2 px-4'>
        <div>
          <h2 className='text-heading text-lg font-bold'>LCUZMCAS11</h2>
          <p className='text-small'>June 10, 2024 at 10:45 am form draft requests</p>
        </div>

        <div className='flex flex-wrap items-center gap-8'>
          <button
            className='text-small whitespace-nowrap'
            onClick={() => setCreateClaimModal(true)}
          >
            Create Claim
          </button>
          <button className='text-small whitespace-nowrap'>Upload Document</button>
          <button className='text-small whitespace-nowrap'>Edit</button>
          {/* <Popover>
            <PopoverTrigger className='text-small whitespace-nowrap'>
              <button className='text-small flex items-center gap-1 whitespace-nowrap'>
                More Action <ChevronDown size={16} />
              </button>
            </PopoverTrigger>
            <PopoverContent className='w-48 border-0'>
              <div className='space-y-2'>
                <button onClick={() => setOrderCancelModal(true)}>Cancel Policy</button>
                <button onClick={() => setLinkToOrder(true)}>Link to Order</button>
                <button>Archive Policy</button>
              </div>
            </PopoverContent>
          </Popover> */}
          <DropdownMenu>
            <DropdownMenuTrigger className='text-small whitespace-nowrap'>
              <button className='text-small flex items-center gap-1 whitespace-nowrap'>
                More Action <ChevronDown size={16} />
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className='w-48 border-0 space-y-1'>
              <DropdownMenuItem onSelect={() => setOrderCancelModal(true)}>
                <div className='flex items-center gap-2'>
                  <Image src={handImg} alt='hand icon' width={16} height={16} className='w-5 h-5' />
                  Cancel Policy
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setLinkToOrder(true)}>
                <div className='flex items-center gap-2'>
                  <Image src={blockImg} alt='hand icon' width={16} height={16} className='w-5 h-5' />
                  Link to Order
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className='flex items-center gap-2'>
                  <Image src={blockImg} alt='hand icon' width={16} height={16} className='w-5 h-5' />
                  Archive Policy
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className='space-x-1'>
            <Button variant={'outline'} size={'icon'} className={'size-6 cursor-pointer'}>
              <ChevronLeft />
            </Button>
            <Button size={'icon'} className={'size-6 cursor-pointer'}>
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>

      {/* premium order */}
      {
        premiumOrder && (<div className='flex items-center gap-4 p-4 rounded-lg bg-primary/5 mt-4'>
        <CircleCheck className='text-primary' />
        <div>
          <div className='flex gap-2'>
            <h2 className='font-semibold text-xl'>Order 1001</h2>
            <p className='text-paragraph'>ZK 18,000</p>
            <p className='text-sm text-primary'>Payment pending</p>
            <p className='text-sm text-primary'>Unfulfilled</p>
          </div>
          <p>July 31,2025 at 4:05 pm from Estimates</p>
        </div>
      </div>)
      }

      {/* policy details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* at a glance  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* content  */}
            <div className='grid grid-cols-1 items-center justify-between gap-y-7 sm:grid-cols-3 sm:divide-x md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'>
              <div className='flex flex-col items-center justify-center gap-1'>
                <p className='text-paragraph font-semibold whitespace-nowrap'>Policy Holder</p>
                <p className='text-small whitespace-nowrap'>Alice Jane</p>
              </div>
              <div className='flex flex-col items-center justify-center gap-1'>
                <p className='text-paragraph font-semibold'>Premium</p>
                <p className='text-small whitespace-nowrap'>ZK 14,500</p>
              </div>
              <div className='flex flex-col items-center justify-center gap-1'>
                <p className='text-paragraph font-semibold whitespace-nowrap'>Items insured </p>
                <p className='text-small'>2</p>
              </div>
              <div className='flex flex-col items-center justify-center gap-1'>
                <p className='text-paragraph font-semibold whitespace-nowrap'>Expiry date</p>
                <p className='text-small whitespace-nowrap'>31 Dec 2024</p>
              </div>
              <div className='flex flex-col items-center justify-center gap-1'>
                <p className='text-paragraph font-semibold'>Claims</p>
                <p className='text-small'>0</p>
              </div>
            </div>
          </div>
          {/* Coverage  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Coverage</h6>
              {/* <Popover>
                <PopoverTrigger className='text-small whitespace-nowrap'>
                  <svg
                    width='20'
                    height='6'
                    viewBox='0 0 20 6'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M3 1C1.9 1 1 1.9 1 3C1 4.1 1.9 5 3 5C4.1 5 5 4.1 5 3C5 1.9 4.1 1 3 1Z'
                      stroke='#BEBEBE'
                      stroke-width='1.5'
                    />
                    <path
                      d='M17 1C15.9 1 15 1.9 15 3C15 4.1 15.9 5 17 5C18.1 5 19 4.1 19 3C19 1.9 18.1 1 17 1Z'
                      stroke='#BEBEBE'
                      stroke-width='1.5'
                    />
                    <path
                      d='M10 1C8.9 1 8 1.9 8 3C8 4.1 8.9 5 10 5C11.1 5 12 4.1 12 3C12 1.9 11.1 1 10 1Z'
                      stroke='#BEBEBE'
                      stroke-width='1.5'
                    />
                  </svg>
                </PopoverTrigger>
                <PopoverContent className='w-48 border-0'>
                  <div className='space-y-2'>
                    <button onClick={() => setSelectVehicleModal2(true)}>Manage Vehicles</button>
                    <button onClick={() => setSelectDriversModal2(true)}>Manage Drivers</button>
                    <button onClick={()=>setEditDocumentModal(true)}>Edit Documents</button>
                  </div>
                </PopoverContent>
              </Popover> */}
              <DropdownMenu>
                <DropdownMenuTrigger className='text-small whitespace-nowrap'>
                  <svg
                    width='20'
                    height='6'
                    viewBox='0 0 20 6'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M3 1C1.9 1 1 1.9 1 3C1 4.1 1.9 5 3 5C4.1 5 5 4.1 5 3C5 1.9 4.1 1 3 1Z'
                      stroke='#BEBEBE'
                      strokeWidth='1.5'
                    />
                    <path
                      d='M17 1C15.9 1 15 1.9 15 3C15 4.1 15.9 5 17 5C18.1 5 19 4.1 19 3C19 1.9 18.1 1 17 1Z'
                      stroke='#BEBEBE'
                      strokeWidth='1.5'
                    />
                    <path
                      d='M10 1C8.9 1 8 1.9 8 3C8 4.1 8.9 5 10 5C11.1 5 12 4.1 12 3C12 1.9 11.1 1 10 1Z'
                      stroke='#BEBEBE'
                      strokeWidth='1.5'
                    />
                  </svg>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-48 border-0 space-y-1">
                  <DropdownMenuItem onSelect={() => setSelectVehicleModal2(true)}>
                    Manage Vehicles
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setSelectDriversModal2(true)}>
                    Manage Drivers
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setEditDocumentModal(true)}>
                    Edit Documents
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {/* content  */}
            <div>
              <Accordion type='single' collapsible className='w-full'>
                {coverageAccordion.map((item) => (
                  <AccordionItem key={item.id} value={item.id.toString()}>
                    <AccordionTrigger>
                      <div className='flex items-center gap-4'>
                        <span>{item.icon}</span>
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading text-md font-semibold'>{item.title}</h6>
                          <p className='text-small text-sm'>{item.subTitle}</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <PolicyExpandedContents />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <p className='text-primary cursor-pointer text-sm'>View all</p>
            </div>
          </div>
          {/* Vehicles  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Vehicles</h6>
            </div>
            {/* content  */}
            <div>
              <Accordion type='single' collapsible className='w-full'>
                {vehiclesAccordion.map((item) => (
                  <AccordionItem key={item.id} value={item.id.toString()}>
                    <AccordionTrigger>
                      <div className='flex items-center gap-4'>
                        <span>{item.icon}</span>
                        <div className='flex flex-col gap-1'>
                          <h6 className='text-heading text-md font-semibold'>{item.title}</h6>
                          <p className='text-small flex items-center gap-4 text-sm'>
                            <span>{item.usesType}</span>
                            <span className='font-semibold'>{item.usesId}</span>
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>{item.description}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <p className='text-primary cursor-pointer text-sm'>View all</p>
            </div>
          </div>
          {/* Drivers  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Drivers</h6>
              <ChevronDown />
            </div>
            {/* content  */}
            <div>
              {drivers.map((item, index) => (
                <div
                  key={item.id}
                  className={cn('flex items-center gap-4 py-4', index !== 0 && 'border-t')}
                >
                  <span>{item.icon}</span>
                  <div className='flex flex-col gap-1'>
                    <h6 className='text-heading text-md font-semibold'>{item.name}</h6>
                    <p className='text-small text-sm'>{item.description}</p>
                  </div>
                </div>
              ))}

              <p className='text-primary cursor-pointer text-sm'>View all</p>
            </div>
          </div>
          {/* Documents  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Documents</h6>
              <div className='flex items-center gap-3'>
                <span className='text-primary text-sm cursor-pointer' onClick={() => setEditDocumentModal(true)}>Upload</span>
                {/* <ChevronDown /> */}
              </div>
            </div>
            {/* content  */}
            <div>
              {documents.map((item, index) => (
                <div
                  key={item.id}
                  className={cn(
                    'flex flex-wrap items-center justify-between gap-4 py-4',
                    index !== 0 && 'border-t',
                  )}
                >
                  <div className='flex items-center gap-4'>
                    <span>{item.icon}</span>
                    <h6 className='text-heading text-md font-semibold'>{item.name}</h6>
                    <span className='cursor-pointer'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='20'
                        height='6'
                        viewBox='0 0 20 6'
                        fill='none'
                      >
                        <path
                          d='M3 1C1.9 1 1 1.9 1 3C1 4.1 1.9 5 3 5C4.1 5 5 4.1 5 3C5 1.9 4.1 1 3 1Z'
                          stroke='#BEBEBE'
                          strokeWidth='1.5'
                        />
                        <path
                          d='M17 1C15.9 1 15 1.9 15 3C15 4.1 15.9 5 17 5C18.1 5 19 4.1 19 3C19 1.9 18.1 1 17 1Z'
                          stroke='#BEBEBE'
                          strokeWidth='1.5'
                        />
                        <path
                          d='M10 1C8.9 1 8 1.9 8 3C8 4.1 8.9 5 10 5C11.1 5 12 4.1 12 3C12 1.9 11.1 1 10 1Z'
                          stroke='#BEBEBE'
                          strokeWidth='1.5'
                        />
                      </svg>
                    </span>
                  </div>
                  <p className='text-small text-sm'>{item.description}</p>
                </div>
              ))}

              <p className='text-primary cursor-pointer text-sm'>View all</p>
            </div>
          </div>
          {/* Claims  */}
          {claims.length > 0 && (
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Claims ({claims.length})</h6>
                <ChevronDown />
              </div>
              {/* content  */}
              <div>
                {claims.map((item, index) => (
                  <div
                    key={item.id}
                    className={cn(
                      'flex items-center justify-between gap-4 py-4',
                      index !== 0 && 'border-t',
                    )}
                  >
                    <div className='flex items-center gap-4'>
                      <span>
                        <svg
                          width='65'
                          height='65'
                          viewBox='0 0 65 65'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
                          <path
                            d='M42.4609 34.8289L40.4298 29.8052C39.9025 28.5011 38.653 27.6585 37.2463 27.6585H36.0429C36.9236 26.7384 37.4655 25.4914 37.4655 24.1202C37.4655 21.297 35.1686 19 32.3452 19C29.5219 19 27.2249 21.297 27.2249 24.1203C27.2249 25.4915 27.7668 26.7385 28.6476 27.6585H27.4441C26.0375 27.6585 24.7879 28.5012 24.2606 29.8053L22.2295 34.8289C21.7208 36.087 22.076 37.5203 23.1133 38.3954L25.9032 40.7487C26.5181 43.7419 29.1727 46 32.3452 46C35.5179 46 38.1729 43.7418 38.7876 40.7483L41.5771 38.3953C42.6144 37.5203 42.9696 36.087 42.4609 34.8289ZM28.807 24.1203C28.807 22.1693 30.3942 20.582 32.3452 20.582C34.2963 20.582 35.8835 22.1693 35.8835 24.1203C35.8835 26.0713 34.2963 27.6585 32.3452 27.6585C30.3942 27.6585 28.807 26.0713 28.807 24.1203ZM27.6998 41.2558L28.4246 41.3746L28.8026 40.2142H30.0132C30.2591 40.9369 30.8315 41.5094 31.5542 41.7551V44.3541C29.7942 44.0727 28.3385 42.8694 27.6998 41.2558ZM28.9774 35.738C29.8661 34.925 31.0487 34.4283 32.3452 34.4283C33.6417 34.4283 34.8238 34.9253 35.7125 35.7382L34.539 36.0739L35.3725 38.6322H34.6773C34.3469 37.661 33.4267 36.9601 32.3452 36.9601C31.2638 36.9601 30.3435 37.661 30.0132 38.6322H29.318L30.1514 36.0739L28.9774 35.738ZM32.3452 40.3042C31.8594 40.3042 31.4642 39.909 31.4642 39.4232C31.4642 38.9374 31.8594 38.5421 32.3452 38.5421C32.831 38.5421 33.2263 38.9374 33.2263 39.4232C33.2263 39.909 32.831 40.3042 32.3452 40.3042ZM33.1363 44.3541V41.7551C33.8589 41.5094 34.4314 40.9369 34.6773 40.2142H35.8878L36.2658 41.3746L36.9901 41.2559C36.3513 42.8693 34.8962 44.0727 33.1363 44.3541ZM40.557 37.186L37.7878 39.522L37.3495 39.5938L36.5513 37.1436L37.2219 36.9518L38.1091 36.9764L38.1529 35.395L37.5263 35.3776C36.3216 33.838 34.4472 32.8463 32.3452 32.8463C30.2432 32.8463 28.3693 33.8381 27.1645 35.3776L26.5375 35.395L26.5813 36.9764L27.4685 36.9518L28.139 37.1436L27.3409 39.5938L26.9026 39.522L24.1333 37.186C23.6202 36.7532 23.4445 36.0442 23.6961 35.4218L25.7272 30.3982C26.0116 29.6949 26.6855 29.2405 27.4441 29.2405H37.2463C38.0048 29.2405 38.6787 29.6949 38.9631 30.3982L40.9942 35.4219C41.2459 36.0442 41.0701 36.7532 40.557 37.186Z'
                            fill='#CA2026'
                          />
                        </svg>
                      </span>
                      <div className='flex flex-col gap-1'>
                        <h6 className='text-heading text-md font-semibold'>
                          Multivehicle accident
                        </h6>
                        <p className='text-small text-sm'>Created on 22 Oct 2026</p>
                      </div>
                    </div>
                    <div className='flex flex-wrap items-center gap-10'>
                      <button className='text-small cursor-pointer text-sm'>In progress</button>
                      <button className='text-small cursor-pointer text-sm'>View</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* edit button  */}
          <div className='flex justify-end'>
            <Link href={`/dashboard/policies/edit/${policyId}`}>
              <Button className={'w-40'}>Edit Policy</Button>
            </Link>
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
          {/* Status  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Status</h6>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>Active</p>
              <Select defaultValue='active'>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                  className={'text-paragraph my-3 !h-[45px] w-full'}
                >
                  <div className='flex items-center gap-3'>
                    {/* <Checkbox checked={true} iconClass={'text-white'} /> */}
                    <SelectValue placeholder='active' />
                  </div>
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='active'>Active</SelectItem>
                  <SelectItem value='inactive'>Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* policy  */}
          {/* <div className='mb-5 flex items-center justify-between gap-5'>
            <h4 className='text-heading text-xl font-bold'>Policy</h4>
          </div> */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Policy Information</h6>
              {/* <Popover>
                <PopoverTrigger className='text-small whitespace-nowrap'>
                  <span className='cursor-pointer'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='20'
                      height='6'
                      viewBox='0 0 20 6'
                      fill='none'
                    >
                      <path
                        d='M3 1C1.9 1 1 1.9 1 3C1 4.1 1.9 5 3 5C4.1 5 5 4.1 5 3C5 1.9 4.1 1 3 1Z'
                        stroke='#BEBEBE'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M17 1C15.9 1 15 1.9 15 3C15 4.1 15.9 5 17 5C18.1 5 19 4.1 19 3C19 1.9 18.1 1 17 1Z'
                        stroke='#BEBEBE'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M10 1C8.9 1 8 1.9 8 3C8 4.1 8.9 5 10 5C11.1 5 12 4.1 12 3C12 1.9 11.1 1 10 1Z'
                        stroke='#BEBEBE'
                        strokeWidth='1.5'
                      />
                    </svg>
                  </span>
                </PopoverTrigger>
                <PopoverContent className='w-fit border-0'>
                  <div className='flex flex-col items-start space-y-2'>
                    <button onClick={() => setEditPolicyModal(true)}>
                      Edit Policy Information
                    </button>
                    <button onClick={() => setEditRenewalDetailsModal(true)}>
                      Edit Renewal details
                    </button>
                    <button onClick={() => setEditPaymentDetailsModal(true)}>
                      Edit payment Details
                    </button>
                  </div>
                </PopoverContent>
              </Popover> */}
              <DropdownMenu>
                <DropdownMenuTrigger className='text-small whitespace-nowrap'>
                  <span className='cursor-pointer'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='20'
                      height='6'
                      viewBox='0 0 20 6'
                      fill='none'
                    >
                      <path
                        d='M3 1C1.9 1 1 1.9 1 3C1 4.1 1.9 5 3 5C4.1 5 5 4.1 5 3C5 1.9 4.1 1 3 1Z'
                        stroke='#BEBEBE'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M17 1C15.9 1 15 1.9 15 3C15 4.1 15.9 5 17 5C18.1 5 19 4.1 19 3C19 1.9 18.1 1 17 1Z'
                        stroke='#BEBEBE'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M10 1C8.9 1 8 1.9 8 3C8 4.1 8.9 5 10 5C11.1 5 12 4.1 12 3C12 1.9 11.1 1 10 1Z'
                        stroke='#BEBEBE'
                        strokeWidth='1.5'
                      />
                    </svg>
                  </span>
                </DropdownMenuTrigger>

                <DropdownMenuContent className='w-fit border-0 space-y-1'>
                  <DropdownMenuItem onSelect={() => setEditPolicyModal(true)}>
                    Edit Policy Information
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setEditRenewalDetailsModal(true)}>
                    Edit Renewal details
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setEditPaymentDetailsModal(true)}>
                    Edit payment Details
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {/* content  */}
            <div className='space-y-4'>
              <p className='flex items-center gap-4'>
                <span className='text-small w-1/2'>Type</span>
                <span className='text-paragraph w-1/2 font-medium'>Multi-Vehicle</span>
              </p>
              <p className='flex items-center gap-4'>
                <span className='text-small w-1/2'>Policy Number</span>
                <span className='text-paragraph w-1/2 font-medium'>234569876/KLW</span>
              </p>
              <p className='flex items-center gap-4'>
                <span className='text-small w-1/2'>Policy Holder</span>
                <span className='text-paragraph w-1/2 font-medium'>Alice Jane</span>
              </p>
              <p className='flex items-center gap-4'>
                <span className='text-small w-1/2'>Insured</span>
                <span className='text-paragraph w-1/2 font-medium'>Alice Jane</span>
              </p>
            </div>
            {/* renewal details */}
            <div className='flex w-full flex-col flex-wrap justify-between pt-10'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Renewal Details</h6>
                <Link href={'#'} className='text-primary'>
                  Edit
                </Link>
              </div>
              {/* content  */}
              <div className='space-y-4'>
                <p className='flex items-center gap-4'>
                  <span className='text-small w-1/2'>Effective date </span>
                  <span className='text-paragraph w-1/2 font-medium'>Multi-Vehicle</span>
                </p>
                <p className='flex items-center gap-4'>
                  <span className='text-small w-1/2'>Expiry Date </span>
                  <span className='text-paragraph w-1/2 font-medium'>234569876/KLW</span>
                </p>
              </div>
              {/* payment information  */}
              <div className='flex w-full flex-col flex-wrap justify-between pt-10'>
                {/* head  */}
                <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                  <h6 className='text-heading flex items-center gap-2 text-lg font-bold'>
                    Payment Information <Badge className={'bg-green-500'}>Paid</Badge>
                  </h6>
                  <Link href={'#'} className='text-primary'>
                    Edit
                  </Link>
                </div>
                {/* content  */}
                <div className='space-y-4'>
                  <p className='flex items-center gap-4'>
                    <span className='text-small w-1/2'>Premium </span>
                    <span className='text-paragraph w-1/2 font-medium'>$250</span>
                  </p>
                  <p className='flex items-center gap-4'>
                    <span className='text-small w-1/2'>Paid to date </span>
                    <span className='text-paragraph w-1/2 font-medium'>$250</span>
                  </p>
                  <p className='flex items-center gap-4'>
                    <span className='text-small w-1/2'>Payment Plan </span>
                    <span className='text-paragraph w-1/2 font-medium'>Annual</span>
                  </p>
                  <p className='flex items-center gap-4'>
                    <span className='text-small w-1/2'>Next Payment date</span>
                    <span className='text-paragraph w-1/2 font-medium'>1 Jan 2025</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Broker / Agent  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Broker/Agent</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div className='space-y-4'>
              <p className='flex items-center gap-4'>
                <span className='text-small w-1/2'>Name</span>
                <span className='text-paragraph w-1/2 font-medium'>Minet</span>
              </p>
              <p className='flex items-center gap-4'>
                <span className='text-small w-1/2'>Type</span>
                <span className='text-paragraph w-1/2 font-medium'>Broker</span>
              </p>
              <p className='flex items-center gap-4'>
                <span className='text-small w-1/2'>Since</span>
                <span className='text-paragraph w-1/2 font-medium'>23 Oct 2024</span>
              </p>
            </div>
          </div>
          {/* tags  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Tags</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>No tags</p>
            </div>
          </div>
        </div>
      </div>
      {/* create claim modal  */}
      <Modal
        isOpen={createClaimModal}
        onClose={() => setCreateClaimModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Create Claim'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div>
            <div className='relative'>
              <Input placeholder='search claim' className={'h-[45px] rounded-xl pl-10'} />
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
                <span>Create Claim</span>
              </Button>
              <div className='mt-5'>
                <p className='text-lg font-bold'>CLM-0100989</p>
                <p className='font-normal'>Ahmed Printers Ltd</p>
              </div>
              <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
            </div>
          </div>
          <div className='mt-10 flex flex-wrap items-center gap-2'>
            <Button
              className={'sm:w-40'}
              onClick={() => {
                setClaims((prev) => [
                  ...prev,
                  {
                    id: claims.length + 1,
                    name: 'CLM-0100989',
                    description: 'Claim for vehicle damage',
                  },
                ]);
                setCreateClaimModal(false);
              }}
            >
              Add
            </Button>
            <Button
              className={'sm:w-40'}
              variant={'outline'}
              onClick={() => setCreateClaimModal(false)}
            >
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* linkToOrder modal  */}
      <Modal
        isOpen={linkToOrder}
        onClose={() => setLinkToOrder(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Link Order to Policy'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div>
            <div className='relative'>
              <Input placeholder='search order' className={'h-[45px] rounded-xl pl-10'} />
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
                <span>Create Order</span>
              </Button>
              <div className='mt-5 cursor-pointer' onClick={()=>{ setLinkToOrder(false); setPremiumOrder(true)}}>
                <p className='text-lg font-bold'>1001</p>
                <p className='font-normal'>Ahmed Printers Ltd</p>
              </div>
              <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
            </div>
          </div>
          <div className='mt-10 flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'} onClick={()=>{ setLinkToOrder(false); setPremiumOrder(true)}}>Add</Button>
            <Button className={'sm:w-40'} variant={'outline'} onClick={() => setLinkToOrder(false)}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/*Cancel order  */}
      <Modal
        isOpen={orderCancelModal}
        onClose={() => setOrderCancelModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Request to Cancel Policy #7569012021029?'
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
              <div className='relative'>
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
      {/* select vehicle modal  */}
      <Modal
        isOpen={selectVehicleModal2}
        onClose={() => setSelectVehicleModal2(false)}
        contentClassName={'w-full lg:!max-w-[991px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Select Vehicles'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex flex-wrap items-center gap-5'>
            <div className='relative flex-1'>
              <Input placeholder='Search reg. number' className={'rounded-xl pl-10'} />
              <Search
                size={16}
                className='absolute top-[19px] left-2.5 -translate-y-1/2 opacity-50'
              />
            </div>
            <Button
              variant={'outline'}
              className={
                'border-primary text-primary hover:bg-primary/5 bg-primary/5 hover:text-primary !rounded-xl px-10'
              }
              onClick={() => {
                setSelectVehicleModal2(false);
                setAddVehicleModal2(true);
              }}
            >
              Add New
            </Button>
          </div>
          <div className='mt-5 space-y-5'>
            {[{}, {}].map((item, index) => (
              <div key={index} className='flex items-center gap-3 border-t pt-4'>
                <Checkbox className={'mr-7'} />
                <Image
                  src={carImage}
                  alt='product'
                  className='bg-primary/5 w-20 min-w-10 rounded-lg object-cover p-2'
                  width={50}
                  height={50}
                />
                <div>
                  <h6 className='text-paragraph mb-1.5 text-sm font-medium whitespace-nowrap'>
                    Toyota Hilux ALD3476ZM
                  </h6>
                </div>
              </div>
            ))}
          </div>
          <div className='mt-5 flex items-center justify-between'>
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
          </div>
        </ModalBody>
      </Modal>
      {/* select drivers modal  */}
      <Modal
        isOpen={selectDriversModal2}
        onClose={() => setSelectDriversModal2(false)}
        contentClassName={'w-full lg:!max-w-[991px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Select Drivers'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex flex-wrap items-center gap-5'>
            <div className='relative flex-1'>
              <Input placeholder='Search reg. number' className={'rounded-xl pl-10'} />
              <Search
                size={16}
                className='absolute top-[19px] left-2.5 -translate-y-1/2 opacity-50'
              />
            </div>
            <Button
              variant={'outline'}
              className={
                'border-primary text-primary hover:bg-primary/5 bg-primary/5 hover:text-primary !rounded-xl px-10'
              }
              onClick={() => {
                setSelectDriversModal2(false);
                setAddDriverModal2(true);
              }}
            >
              Add New
            </Button>
          </div>
          <div className='mt-5'>
            {[{}, {}].map((item, index) => (
              <div key={index} className='hover:bg-primary/5 flex items-center gap-3 border-t py-4'>
                <Checkbox className={'mr-7'} />

                <span className='bg-primary/5 flex items-center justify-center rounded-lg object-cover p-3.5 px-5'>
                  <svg
                    width='21'
                    height='27'
                    viewBox='0 0 21 27'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M20.4609 15.8289L18.4298 10.8052C17.9025 9.5011 16.653 8.65846 15.2463 8.65846H14.0429C14.9236 7.7384 15.4655 6.49144 15.4655 5.12024C15.4655 2.29695 13.1686 0 10.3452 0C7.52189 0 5.22494 2.29695 5.22494 5.1203C5.22494 6.4915 5.76684 7.73845 6.64756 8.65851H5.4441C4.03747 8.65851 2.78793 9.50115 2.26064 10.8053L0.229518 15.8289C-0.279158 17.087 0.0760079 18.5203 1.11335 19.3954L3.90315 21.7487C4.51809 24.7419 7.17274 27 10.3452 27C13.5179 27 16.1729 24.7418 16.7876 21.7483L19.5771 19.3953C20.6144 18.5203 20.9696 17.087 20.4609 15.8289ZM6.80697 5.1203C6.80697 3.16928 8.39422 1.58203 10.3452 1.58203C12.2963 1.58203 13.8835 3.16928 13.8835 5.1203C13.8835 7.07126 12.2963 8.65851 10.3452 8.65851C8.39422 8.65851 6.80697 7.07126 6.80697 5.1203ZM5.69976 22.2558L6.42465 22.3746L6.80265 21.2142H8.01322C8.25906 21.9369 8.83155 22.5094 9.55422 22.7551V25.3541C7.79421 25.0727 6.33853 23.8694 5.69976 22.2558ZM6.97736 16.738C7.86609 15.925 9.04871 15.4283 10.3452 15.4283C11.6417 15.4283 12.8238 15.9253 13.7125 16.7382L12.539 17.0739L13.3725 19.6322H12.6773C12.3469 18.661 11.4267 17.9601 10.3452 17.9601C9.26381 17.9601 8.34354 18.661 8.01322 19.6322H7.31802L8.15143 17.0739L6.97736 16.738ZM10.3452 21.3042C9.85945 21.3042 9.4642 20.909 9.4642 20.4232C9.4642 19.9374 9.85945 19.5421 10.3452 19.5421C10.831 19.5421 11.2263 19.9374 11.2263 20.4232C11.2263 20.909 10.831 21.3042 10.3452 21.3042ZM11.1363 25.3541V22.7551C11.8589 22.5094 12.4314 21.9369 12.6773 21.2142H13.8878L14.2658 22.3746L14.9901 22.2559C14.3513 23.8693 12.8962 25.0727 11.1363 25.3541ZM18.557 18.186L15.7878 20.522L15.3495 20.5938L14.5513 18.1436L15.2219 17.9518L16.1091 17.9764L16.1529 16.395L15.5263 16.3776C14.3216 14.838 12.4472 13.8463 10.3452 13.8463C8.24324 13.8463 6.36928 14.8381 5.16451 16.3776L4.53749 16.395L4.58126 17.9764L5.46847 17.9518L6.13904 18.1436L5.34085 20.5938L4.90258 20.522L2.13333 18.186C1.62023 17.7532 1.44447 17.0442 1.69611 16.4218L3.72723 11.3982C4.01163 10.6949 4.68547 10.2405 5.44405 10.2405H15.2463C16.0048 10.2405 16.6787 10.6949 16.9631 11.3982L18.9942 16.4219C19.2459 17.0442 19.0701 17.7532 18.557 18.186Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>

                <div>
                  <h6 className='text-heading'>Peter Mbale</h6>
                  <p className='text-paragraph text-sm'>Mbella08</p>
                </div>
              </div>
            ))}
          </div>
          <div className='mt-5 flex items-center justify-between'>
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
          </div>
        </ModalBody>
      </Modal>
      {/* edit policy modal */}
      <Modal
        isOpen={editPolicyModal}
        onClose={() => setEditPolicyModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Policy Information'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='relative'>
            <Label htmlFor='customer' className='text-small !text-sm'>
              Customer
            </Label>
            <Input
              id='customer'
              placeholder='Type here'
              className={'font-sm my-2 h-11 border pl-10 text-base'}
            />
            <span className='absolute top-[33px] left-2.5'>
              <svg
                width='22'
                height='22'
                viewBox='0 0 22 22'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M11.1483 9.96677C11.0566 9.9576 10.9466 9.9576 10.8458 9.96677C8.66414 9.89344 6.93164 8.10594 6.93164 5.90594C6.93164 3.6601 8.74664 1.83594 11.0016 1.83594C13.2475 1.83594 15.0716 3.6601 15.0716 5.90594C15.0625 8.10594 13.33 9.89344 11.1483 9.96677Z'
                  stroke='#D93243'
                  stroke-width='1.5'
                  stroke-linecap='round'
                  stroke-linejoin='round'
                />
                <path
                  d='M6.56414 13.3441C4.34581 14.8291 4.34581 17.2491 6.56414 18.7249C9.08497 20.4116 13.2191 20.4116 15.74 18.7249C17.9583 17.2399 17.9583 14.8199 15.74 13.3441C13.2283 11.6666 9.09414 11.6666 6.56414 13.3441Z'
                  stroke='#D93243'
                  stroke-width='1.5'
                  stroke-linecap='round'
                  stroke-linejoin='round'
                />
              </svg>
            </span>
          </div>
          <div className='relative'>
            <Label htmlFor='policy-holder' className='text-small !text-sm'>
              Policy Holder
            </Label>
            <Input
              id='policy-holder'
              placeholder='Type here'
              className={'font-sm my-2 h-11 border pl-10 text-base'}
            />
            <span className='absolute top-[33px] left-2.5'>
              <svg
                width='22'
                height='22'
                viewBox='0 0 22 22'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M11.1483 9.96677C11.0566 9.9576 10.9466 9.9576 10.8458 9.96677C8.66414 9.89344 6.93164 8.10594 6.93164 5.90594C6.93164 3.6601 8.74664 1.83594 11.0016 1.83594C13.2475 1.83594 15.0716 3.6601 15.0716 5.90594C15.0625 8.10594 13.33 9.89344 11.1483 9.96677Z'
                  stroke='#D93243'
                  stroke-width='1.5'
                  stroke-linecap='round'
                  stroke-linejoin='round'
                />
                <path
                  d='M6.56414 13.3441C4.34581 14.8291 4.34581 17.2491 6.56414 18.7249C9.08497 20.4116 13.2191 20.4116 15.74 18.7249C17.9583 17.2399 17.9583 14.8199 15.74 13.3441C13.2283 11.6666 9.09414 11.6666 6.56414 13.3441Z'
                  stroke='#D93243'
                  stroke-width='1.5'
                  stroke-linecap='round'
                  stroke-linejoin='round'
                />
              </svg>
            </span>
          </div>
          <div className='flex flex-col gap-5 md:flex-row'>
            <div className='relative w-full md:w-1/2'>
              <Label htmlFor='policy' className='text-small !text-sm'>
                Policy
              </Label>
              <Input
                id='policy'
                placeholder='Type here'
                className={'font-sm my-2 h-11 border pl-10 text-base'}
              />
              <span className='absolute top-[33px] left-2.5'>
                <svg
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M8.2487 20.1654H13.7487C18.332 20.1654 20.1654 18.332 20.1654 13.7487V8.2487C20.1654 3.66536 18.332 1.83203 13.7487 1.83203H8.2487C3.66536 1.83203 1.83203 3.66536 1.83203 8.2487V13.7487C1.83203 18.332 3.66536 20.1654 8.2487 20.1654Z'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M1.83203 11.9154H5.2787C5.97536 11.9154 6.60786 12.3096 6.91953 12.9329L7.73536 14.5737C8.2487 15.5821 9.16536 15.5821 9.38536 15.5821H12.6212C13.3179 15.5821 13.9504 15.1879 14.262 14.5646L15.0779 12.9238C15.3895 12.3004 16.022 11.9062 16.7187 11.9062H20.147'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M9.47656 6.41797H12.5291'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M8.70703 9.16797H13.2904'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full md:w-1/2'>
              <Label htmlFor='currency' className='text-small !text-sm'>
                Currency
              </Label>
              <Input
                id='currency'
                placeholder='Type here'
                className={'font-sm my-2 h-11 border pl-10 text-base'}
              />
              <span className='absolute top-[33px] left-2.5'>
                <svg
                  width='28'
                  height='25'
                  viewBox='0 0 28 25'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M10.1172 14.9219C10.1172 16.2656 11.2722 17.349 12.7072 17.349H15.6355C16.8839 17.349 17.8989 16.401 17.8989 15.2344C17.8989 13.9635 17.2805 13.5156 16.3589 13.224L11.6572 11.7656C10.7355 11.474 10.1172 11.026 10.1172 9.75521C10.1172 8.58854 11.1322 7.64062 12.3805 7.64062H15.3089C16.7439 7.64062 17.8989 8.72396 17.8989 10.0677'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M14 6.25V18.75'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M17.4987 22.9193H10.4987C4.66536 22.9193 2.33203 20.8359 2.33203 15.6276V9.3776C2.33203 4.16927 4.66536 2.08594 10.4987 2.08594H17.4987C23.332 2.08594 25.6654 4.16927 25.6654 9.3776V15.6276C25.6654 20.8359 23.332 22.9193 17.4987 22.9193Z'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <div className='flex flex-col gap-5 md:flex-row'>
            <div className='relative w-full md:w-1/2'>
              <Label htmlFor='placeOfIssue' className='text-small !text-sm'>
                Place of Issue
              </Label>
              <Input
                id='placeOfIssue'
                placeholder='Type here'
                className={'font-sm my-2 h-11 border pl-10 text-base'}
              />
              <span className='absolute top-[33px] left-2.5'>
                <svg
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M11.0006 12.3098C12.5802 12.3098 13.8606 11.0294 13.8606 9.44984C13.8606 7.87031 12.5802 6.58984 11.0006 6.58984C9.42109 6.58984 8.14062 7.87031 8.14062 9.44984C8.14062 11.0294 9.42109 12.3098 11.0006 12.3098Z'
                    stroke='#D93243'
                    stroke-width='1.5'
                  />
                  <path
                    d='M3.31823 7.7812C5.12406 -0.157133 16.8849 -0.147966 18.6816 7.79037C19.7357 12.447 16.8391 16.3887 14.2999 18.827C12.4574 20.6054 9.5424 20.6054 7.69073 18.827C5.16073 16.3887 2.26406 12.4379 3.31823 7.7812Z'
                    stroke='#D93243'
                    stroke-width='1.5'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full md:w-1/2'>
              <Label htmlFor='issuingAgent' className='text-small !text-sm'>
                Issuing Agent
              </Label>
              <Input
                id='issuingAgent'
                placeholder='Type here'
                className={'font-sm my-2 h-11 border pl-10 text-base'}
              />
              <span className='absolute top-[33px] left-2.5'>
                <svg
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M11.9154 20.1693H4.58203C2.7487 20.1693 1.83203 19.2526 1.83203 17.4193V10.0859C1.83203 8.2526 2.7487 7.33594 4.58203 7.33594H9.16537V17.4193C9.16537 19.2526 10.082 20.1693 11.9154 20.1693Z'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-miterlimit='10'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M9.26618 3.66406C9.19285 3.93906 9.16536 4.24156 9.16536 4.58073V7.33073H4.58203V5.4974C4.58203 4.48906 5.40703 3.66406 6.41536 3.66406H9.26618Z'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-miterlimit='10'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M12.832 7.33594V11.9193'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-miterlimit='10'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M16.5 7.33594V11.9193'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-miterlimit='10'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M15.582 15.5859H13.7487C13.2445 15.5859 12.832 15.9984 12.832 16.5026V20.1693H16.4987V16.5026C16.4987 15.9984 16.0862 15.5859 15.582 15.5859Z'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-miterlimit='10'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M5.5 11.9141V15.5807'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-miterlimit='10'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                  <path
                    d='M9.16797 17.4193V4.58594C9.16797 2.7526 10.0846 1.83594 11.918 1.83594H17.418C19.2513 1.83594 20.168 2.7526 20.168 4.58594V17.4193C20.168 19.2526 19.2513 20.1693 17.418 20.1693H11.918C10.0846 20.1693 9.16797 19.2526 9.16797 17.4193Z'
                    stroke='#D93243'
                    stroke-width='1.5'
                    stroke-miterlimit='10'
                    stroke-linecap='round'
                    stroke-linejoin='round'
                  />
                </svg>
              </span>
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
      {/* edit Renewal Details modal */}
      <Modal
        isOpen={editRenewalDetailsModal}
        onClose={() => setEditRenewalDetailsModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Renewal details'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='flex flex-col gap-6 sm:flex-row'>
            <div className='w-full sm:w-1/2'>
              <Label htmlFor='effectiveDate' className='text-small mb-3.5 !text-sm capitalize'>
                Effective date
              </Label>
              <div className='relative'>
                <span className='absolute top-1/2 left-2.5 -translate-y-1/2'>
                  <svg
                    width='19'
                    height='21'
                    viewBox='0 0 19 21'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M5.58594 1V3.75'
                      stroke='#CA2026'
                      stroke-width='1.5'
                      stroke-miterlimit='10'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M12.9141 1V3.75'
                      stroke='#CA2026'
                      stroke-width='1.5'
                      stroke-miterlimit='10'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M1.46094 7.5H17.0443'
                      stroke='#CA2026'
                      stroke-width='1.5'
                      stroke-miterlimit='10'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M17.5 6.95833V14.75C17.5 17.5 16.125 19.3333 12.9167 19.3333H5.58333C2.375 19.3333 1 17.5 1 14.75V6.95833C1 4.20833 2.375 2.375 5.58333 2.375H12.9167C16.125 2.375 17.5 4.20833 17.5 6.95833Z'
                      stroke='#CA2026'
                      stroke-width='1.5'
                      stroke-miterlimit='10'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M12.6369 11.724H12.6451'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M12.6369 14.474H12.6451'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M9.24236 11.724H9.25059'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M9.24236 14.474H9.25059'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M5.85564 11.724H5.86388'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M5.85564 14.474H5.86388'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                  </svg>
                </span>
                <DatePicker
                  id='effectiveDate'
                  placeholder='Select a date'
                  onChange={setDate}
                  buttonClassName={'w-full justify-start pl-10'}
                  icon={false}
                />
              </div>
            </div>
            <div className='w-full sm:w-1/2'>
              <Label htmlFor='expireDate' className='text-small mb-3.5 !text-sm capitalize'>
                Expiration date
              </Label>
              <div className='relative'>
                <span className='absolute top-1/2 left-2.5 -translate-y-1/2'>
                  <svg
                    width='19'
                    height='21'
                    viewBox='0 0 19 21'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M5.58594 1V3.75'
                      stroke='#CA2026'
                      stroke-width='1.5'
                      stroke-miterlimit='10'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M12.9141 1V3.75'
                      stroke='#CA2026'
                      stroke-width='1.5'
                      stroke-miterlimit='10'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M1.46094 7.5H17.0443'
                      stroke='#CA2026'
                      stroke-width='1.5'
                      stroke-miterlimit='10'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M17.5 6.95833V14.75C17.5 17.5 16.125 19.3333 12.9167 19.3333H5.58333C2.375 19.3333 1 17.5 1 14.75V6.95833C1 4.20833 2.375 2.375 5.58333 2.375H12.9167C16.125 2.375 17.5 4.20833 17.5 6.95833Z'
                      stroke='#CA2026'
                      stroke-width='1.5'
                      stroke-miterlimit='10'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M12.6369 11.724H12.6451'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M12.6369 14.474H12.6451'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M9.24236 11.724H9.25059'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M9.24236 14.474H9.25059'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M5.85564 11.724H5.86388'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M5.85564 14.474H5.86388'
                      stroke='#CA2026'
                      stroke-width='2'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                  </svg>
                </span>
                <DatePicker
                  id='expireDate'
                  placeholder='Select a date'
                  onChange={setDate}
                  buttonClassName={'w-full justify-start pl-10'}
                  icon={false}
                />
              </div>
            </div>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'}>Save</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* edit payment details modal */}
      <Modal
        isOpen={editPaymentDetailsModal}
        onClose={() => setEditPaymentDetailsModal(false)}
        contentClassName={'md:max-w-[768px] w-full pb-3'}
        primaryCloseButton
      >
        <ModalHeader
          title='Payment details'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='flex items-end gap-5'>
            <div className='relative flex-1'>
              <Label htmlFor='standard-premium' className='text-small !text-sm'>
                Standard Premium
              </Label>
              <Input
                id='standard-premium'
                placeholder='$150'
                className={'font-sm my-2 border pl-8 text-base'}
              />
            </div>
            <Button
              className={'mb-2'}
              onClick={() => {
                setEditPaymentDetailsModal(false);
                setPremiumOverride(true);
              }}
            >
              Override
            </Button>
          </div>
          <div className='flex flex-col gap-5 md:flex-row'>
            <div className='relative w-full md:w-1/2'>
              <Label htmlFor='payment-plan' className='text-small !text-sm'>
                Payment Plan
              </Label>
              <Input
                id='payment-plan'
                placeholder='type here'
                className={'font-sm my-2 border pl-8 text-base'}
              />
            </div>
            <div className='relative w-full md:w-1/2'>
              <Label htmlFor='next-payment-date' className='text-small !text-sm'>
                Next Payment date
              </Label>
              <Input
                id='next-payment-date'
                placeholder='type here'
                className={'font-sm my-2 border pl-8 text-base'}
              />
            </div>
          </div>
          <div className='flex flex-col gap-5 md:flex-row'>
            <div className='relative w-full md:w-1/2'>
              <Label htmlFor='estimate-id' className='text-small !text-sm'>
                Estimate ID
              </Label>
              <Input
                id='estimate-id'
                placeholder='type here'
                className={'font-sm my-2 border pl-8 text-base'}
              />
            </div>
            <div className='relative w-full md:w-1/2'>
              <Label htmlFor='order-id' className='text-small !text-sm'>
                Order ID
              </Label>
              <Input
                id='order-id'
                placeholder='type here'
                className={'font-sm my-2 border pl-8 text-base'}
              />
            </div>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'}>Save</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* premium override modal */}
      <Modal
        isOpen={premiumOverride}
        onClose={() => setPremiumOverride(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Premium Override'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <h5 className='text-paragraph mb-5 font-bold'>Refund Payments</h5>
          <div className='space-y-4'>
            <div className='mb-8 grid grid-cols-1 gap-5 md:grid-cols-2'>
              <div>
                <p className='text-small !text-sm'>Customer</p>
                <p className='text-heading'>John Mwansa</p>
              </div>
              <div>
                <p className='text-small !text-sm'>Policy Holder</p>
                <p className='text-heading'>Alhmed Mukuru</p>
              </div>
              <div>
                <p className='text-small !text-sm'>Standard Premium</p>
                <p className='text-heading'>$250</p>
              </div>
              <div>
                <p className='text-small !text-sm'>Order ID</p>
                <p className='text-heading'>ORD-4580</p>
              </div>
            </div>
            <div className='flex flex-col gap-5 md:flex-row'>
              <div className='relative w-full md:w-1/2'>
                <Label htmlFor='New Premium amount' className='text-small !text-sm'>
                  New Premium amount
                </Label>
                <Input
                  id='New Premium amount'
                  placeholder='$150'
                  className={'font-sm my-2 h-10 border text-base'}
                />
              </div>
              <div className='relative w-full md:w-1/2'>
                <Label htmlFor='Insurance Levy' className='text-small !text-sm'>
                  Insurance Levy
                </Label>
                <Input
                  id='Insurance Levy'
                  placeholder='$7.5'
                  className={'font-sm my-2 h-10 border text-base'}
                />
              </div>
            </div>
            <div className='relative'>
              <Label htmlFor='Reason for Override' className='text-small !text-sm'>
                Reason for Override
              </Label>
              <Input
                id='Reason for Override'
                placeholder='Corporate Deal'
                className={'font-sm my-2 h-11 border pl-10 text-base'}
              />
              <span className='absolute top-[33px] left-2.5'>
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
                Customer note (optional)
              </Label>
              <Input
                id='Type Notes'
                placeholder='Type Notes'
                className={'font-sm my-2 h-11 border pl-10 text-base'}
              />
              <span className='absolute top-[33px] left-2.5'>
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
            <p className='text-small mb-5 text-sm'>
              You are overriding the standard premium by $100. This change will be recorded{' '}
            </p>
          </div>
          <div className='flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'}>Confirm Override</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel Request
            </Button>
          </div>
        </ModalBody>
      </Modal>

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

const coverageAccordion = [
  {
    id: 1,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M36.4701 22.75H29.3404C26.8115 22.75 26.2529 24.0094 25.9279 25.5531L24.7803 31.0477H41.0303L39.8826 25.5531C39.5576 24.0094 38.999 22.75 36.4701 22.75Z'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M43.0511 40.0047C43.1628 41.193 42.2081 42.2187 40.9894 42.2187H39.08C37.9831 42.2187 37.8308 41.7516 37.6378 41.1727L37.4347 40.5633C37.1503 39.7305 36.9675 39.1719 35.505 39.1719H30.305C28.8425 39.1719 28.6292 39.8016 28.3753 40.5633L28.1722 41.1727C27.9792 41.7516 27.8269 42.2187 26.73 42.2187H24.8206C23.6019 42.2187 22.6472 41.193 22.7589 40.0047L23.3276 33.8195C23.4698 32.2961 23.7644 31.0469 26.4253 31.0469H39.3847C42.0456 31.0469 42.3401 32.2961 42.4823 33.8195L43.0511 40.0047Z'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M24.7803 28H23.7646'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M42.0459 28H41.0303'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M32.9053 22.9219V24.9531'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M31.3818 24.9531H34.4287'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M26.8115 35.1094H29.8584'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M35.9521 35.1094H38.999'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    title: '2004 Acura MDX',
    subTitle: 'Comprehensive',
    description: 'Comprehensive coverage for your vehicle',
  },
  {
    id: 2,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M36.4701 22.75H29.3404C26.8115 22.75 26.2529 24.0094 25.9279 25.5531L24.7803 31.0477H41.0303L39.8826 25.5531C39.5576 24.0094 38.999 22.75 36.4701 22.75Z'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M43.0511 40.0047C43.1628 41.193 42.2081 42.2187 40.9894 42.2187H39.08C37.9831 42.2187 37.8308 41.7516 37.6378 41.1727L37.4347 40.5633C37.1503 39.7305 36.9675 39.1719 35.505 39.1719H30.305C28.8425 39.1719 28.6292 39.8016 28.3753 40.5633L28.1722 41.1727C27.9792 41.7516 27.8269 42.2187 26.73 42.2187H24.8206C23.6019 42.2187 22.6472 41.193 22.7589 40.0047L23.3276 33.8195C23.4698 32.2961 23.7644 31.0469 26.4253 31.0469H39.3847C42.0456 31.0469 42.3401 32.2961 42.4823 33.8195L43.0511 40.0047Z'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M24.7803 28H23.7646'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M42.0459 28H41.0303'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M32.9053 22.9219V24.9531'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M31.3818 24.9531H34.4287'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M26.8115 35.1094H29.8584'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M35.9521 35.1094H38.999'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    title: '2004 Acura MDX',
    subTitle: 'Comprehensive',
    description: 'Comprehensive coverage for your vehicle',
  },
  {
    id: 3,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M28.5651 43.6164H22.8371C22.0157 43.6164 21.3477 42.9484 21.3477 42.127V20.9895C21.3477 20.1681 22.0157 19.5 22.8371 19.5H35.8756C36.1001 19.5 36.2863 19.6862 36.2863 19.9107C36.2863 20.1352 36.1001 20.3214 35.8756 20.3214H22.8371C22.4702 20.3214 22.1691 20.6226 22.1691 20.9895V42.127C22.1691 42.4939 22.4702 42.795 22.8371 42.795H28.5651C28.7896 42.795 28.9758 42.9812 28.9758 43.2057C28.9758 43.4303 28.7896 43.6164 28.5651 43.6164Z'
          fill='#CA2026'
        />
        <path
          d='M38.3991 43.6171H32.4029C32.1784 43.6171 31.9922 43.4309 31.9922 43.2064C31.9922 42.9819 32.1784 42.7957 32.4029 42.7957H38.3991C38.7715 42.7957 39.0727 42.4945 39.0727 42.1276V23.5201C39.0727 23.2956 39.2589 23.1094 39.4834 23.1094C39.7079 23.1094 39.8941 23.2956 39.8941 23.5201V42.1276C39.8941 42.949 39.226 43.6171 38.3991 43.6171Z'
          fill='#CA2026'
        />
        <path
          d='M36.5633 45.4657H20.984C20.1681 45.4657 19.5 44.7976 19.5 43.9817V22.8278C19.5 22.0118 20.1681 21.3438 20.984 21.3438H21.7561C21.9806 21.3438 22.1668 21.5299 22.1668 21.7545C22.1668 21.979 21.9806 22.1652 21.7561 22.1652H20.984C20.6171 22.1652 20.3214 22.4609 20.3214 22.8278V43.9817C20.3214 44.3486 20.6171 44.6443 20.984 44.6443H36.5633C36.9302 44.6443 37.2259 44.3486 37.2259 43.9817V43.2095C37.2259 42.985 37.4121 42.7988 37.6366 42.7988C37.8611 42.7988 38.0473 42.985 38.0473 43.2095V43.9817C38.0473 44.7976 37.3792 45.4657 36.5633 45.4657Z'
          fill='#CA2026'
        />
        <path
          d='M39.4823 23.9293H35.8736C35.6491 23.9293 35.4629 23.7431 35.4629 23.5186V19.9099C35.4629 19.7456 35.5615 19.5923 35.7148 19.532C35.8681 19.4663 36.0434 19.5047 36.1638 19.6197L39.7725 23.2284C39.8875 23.3434 39.9259 23.5241 39.8601 23.6774C39.7944 23.8307 39.6466 23.9293 39.4823 23.9293ZM36.2843 23.1079H38.4911L36.2843 20.9011V23.1079Z'
          fill='#CA2026'
        />
        <path
          d='M43.8821 42.8399C43.7999 42.8399 43.7178 42.818 43.6466 42.7687C42.88 42.2375 42.1626 42.2375 41.4014 42.7687C41.2755 42.8563 41.1112 42.8673 40.9798 42.7961C40.8429 42.7249 40.7607 42.5825 40.7607 42.4347V25.1906C40.7607 24.2159 41.5548 23.4219 42.5295 23.4219C43.5042 23.4219 44.2983 24.2159 44.2983 25.1906V42.4292C44.2983 42.5825 44.2161 42.7194 44.0792 42.7906C44.0135 42.8234 43.9478 42.8399 43.8821 42.8399ZM42.524 41.553C42.8416 41.553 43.1592 41.6132 43.4714 41.7392V25.1906C43.4714 24.6704 43.0497 24.2433 42.524 24.2433C41.9983 24.2433 41.5767 24.6649 41.5767 25.1906V41.7392C41.8888 41.6187 42.2064 41.553 42.524 41.553Z'
          fill='#CA2026'
        />
        <path
          d='M42.523 45.5052C42.3697 45.5052 42.2273 45.4176 42.1561 45.2807L40.7981 42.6139C40.694 42.4112 40.7762 42.1648 40.9788 42.0608C41.1814 41.9567 41.4278 42.0389 41.5319 42.2415L42.523 44.191L43.5142 42.2415C43.6182 42.0389 43.8647 41.9567 44.0673 42.0608C44.2699 42.1648 44.352 42.4112 44.248 42.6139L42.8899 45.2807C42.8187 45.4176 42.6764 45.5052 42.523 45.5052Z'
          fill='#CA2026'
        />
        <path
          d='M43.8813 27.3157C43.7937 27.3157 43.7061 27.2884 43.6349 27.2336C42.8792 26.6586 42.1728 26.6586 41.4171 27.2336C41.2364 27.3705 40.979 27.3376 40.8421 27.1569C40.7052 26.9762 40.7381 26.7188 40.9188 26.5819C41.9702 25.7879 43.0763 25.7824 44.1277 26.5819C44.3084 26.7188 44.3413 26.9762 44.2044 27.1569C44.1277 27.2555 44.0018 27.3157 43.8813 27.3157Z'
          fill='#CA2026'
        />
        <path
          d='M45.3744 31.3735C45.1499 31.3735 44.9637 31.1873 44.9637 30.9627V28.0714H43.8795C43.6549 28.0714 43.4688 27.8852 43.4688 27.6607C43.4688 27.4362 43.6549 27.25 43.8795 27.25H45.3744C45.5989 27.25 45.7851 27.4362 45.7851 27.6607V30.9627C45.7851 31.1927 45.5989 31.3735 45.3744 31.3735Z'
          fill='#CA2026'
        />
        <path
          d='M27.8481 28.4H24.3215C23.6698 28.4 23.1387 27.8688 23.1387 27.2172V23.6906C23.1387 23.039 23.6698 22.5078 24.3215 22.5078H27.8481C28.4997 22.5078 29.0309 23.039 29.0309 23.6906V27.2172C29.0309 27.8688 28.4997 28.4 27.8481 28.4ZM24.3215 23.3292C24.1244 23.3292 23.9601 23.4935 23.9601 23.6906V27.2172C23.9601 27.4143 24.1244 27.5786 24.3215 27.5786H27.8481C28.0452 27.5786 28.2095 27.4143 28.2095 27.2172V23.6906C28.2095 23.4935 28.0452 23.3292 27.8481 23.3292H24.3215Z'
          fill='#CA2026'
        />
        <path
          d='M25.4848 26.8539C25.3807 26.8539 25.2767 26.8156 25.1945 26.7334L24.4279 25.9668C24.2636 25.808 24.2636 25.5451 24.4279 25.3863C24.5922 25.2275 24.8496 25.2275 25.0084 25.3863L25.4848 25.8627L27.1659 24.1816C27.3247 24.0228 27.5876 24.0228 27.7464 24.1816C27.9052 24.3404 27.9052 24.6033 27.7464 24.7621L25.775 26.7334C25.6929 26.8156 25.5888 26.8539 25.4848 26.8539Z'
          fill='#CA2026'
        />
        <path
          d='M27.8481 35.2516H24.3215C23.6698 35.2516 23.1387 34.7204 23.1387 34.0688V30.5422C23.1387 29.8905 23.6698 29.3594 24.3215 29.3594H27.8481C28.4997 29.3594 29.0309 29.8905 29.0309 30.5422V34.0688C29.0309 34.7204 28.4997 35.2516 27.8481 35.2516ZM24.3215 30.1808C24.1244 30.1808 23.9601 30.3451 23.9601 30.5422V34.0688C23.9601 34.2659 24.1244 34.4302 24.3215 34.4302H27.8481C28.0452 34.4302 28.2095 34.2659 28.2095 34.0688V30.5422C28.2095 30.3451 28.0452 30.1808 27.8481 30.1808H24.3215Z'
          fill='#CA2026'
        />
        <path
          d='M25.4826 33.6977C25.3786 33.6977 25.2745 33.6593 25.1924 33.5772L24.4257 32.8105C24.2669 32.6517 24.2669 32.3889 24.4257 32.2301C24.5845 32.0713 24.8474 32.0713 25.0062 32.2301L25.4826 32.7065L27.1638 31.0254C27.3226 30.8665 27.5854 30.8665 27.7442 31.0254C27.903 31.1842 27.903 31.447 27.7442 31.6058L25.7728 33.5772C25.6907 33.6538 25.5867 33.6977 25.4826 33.6977Z'
          fill='#CA2026'
        />
        <path
          d='M33.2032 24.1105H30.0162C29.7917 24.1105 29.6055 23.9243 29.6055 23.6998C29.6055 23.4752 29.7917 23.2891 30.0162 23.2891H33.2032C33.4277 23.2891 33.6139 23.4752 33.6139 23.6998C33.6139 23.9243 33.4277 24.1105 33.2032 24.1105Z'
          fill='#CA2026'
        />
        <path
          d='M34.7146 25.8683H30.0162C29.7917 25.8683 29.6055 25.6821 29.6055 25.4576C29.6055 25.2331 29.7917 25.0469 30.0162 25.0469H34.7146C34.9391 25.0469 35.1253 25.2331 35.1253 25.4576C35.1253 25.6821 34.9446 25.8683 34.7146 25.8683Z'
          fill='#CA2026'
        />
        <path
          d='M36.2315 27.6183H30.0162C29.7917 27.6183 29.6055 27.4321 29.6055 27.2076C29.6055 26.9831 29.7917 26.7969 30.0162 26.7969H36.2315C36.456 26.7969 36.6422 26.9831 36.6422 27.2076C36.6422 27.4321 36.456 27.6183 36.2315 27.6183Z'
          fill='#CA2026'
        />
        <path
          d='M33.2032 30.9464H30.0162C29.7917 30.9464 29.6055 30.7602 29.6055 30.5357C29.6055 30.3112 29.7917 30.125 30.0162 30.125H33.2032C33.4277 30.125 33.6139 30.3112 33.6139 30.5357C33.6139 30.7602 33.4277 30.9464 33.2032 30.9464Z'
          fill='#CA2026'
        />
        <path
          d='M34.7146 32.712H30.0162C29.7917 32.712 29.6055 32.5258 29.6055 32.3013C29.6055 32.0768 29.7917 31.8906 30.0162 31.8906H34.7146C34.9391 31.8906 35.1253 32.0768 35.1253 32.3013C35.1253 32.5258 34.9446 32.712 34.7146 32.712Z'
          fill='#CA2026'
        />
        <path
          d='M36.2315 34.462H30.0162C29.7917 34.462 29.6055 34.2758 29.6055 34.0513C29.6055 33.8268 29.7917 33.6406 30.0162 33.6406H36.2315C36.456 33.6406 36.6422 33.8268 36.6422 34.0513C36.6422 34.2758 36.456 34.462 36.2315 34.462Z'
          fill='#CA2026'
        />
        <path
          d='M30.4897 45.4605C30.4021 45.4605 30.3199 45.4331 30.2487 45.3784C29.4657 44.8089 28.7921 44.1572 28.239 43.4563C28.031 43.1934 27.8393 42.9251 27.6805 42.6677C26.9084 41.4521 26.5086 40.1488 26.4922 38.7962C26.4922 38.6867 26.536 38.5826 26.6127 38.5005C26.6784 38.4348 26.7605 38.3964 26.8481 38.38C28.1569 37.931 29.1809 37.4984 30.194 36.7481C30.2104 36.7372 30.2268 36.7262 30.2487 36.7153C30.2652 36.7043 30.2871 36.6879 30.309 36.677C30.4459 36.6058 30.6156 36.6222 30.7416 36.7153C31.678 37.4162 33.0853 37.9583 34.0984 38.2924C34.2681 38.3471 34.3831 38.506 34.3831 38.6812V38.8838C34.3558 40.4992 33.7863 42.0763 32.7349 43.4508C32.1763 44.1791 31.5028 44.8253 30.7361 45.3784C30.6594 45.4331 30.5718 45.4605 30.4897 45.4605ZM27.3245 39.0864C27.3903 40.1816 27.7462 41.2385 28.3759 42.2351C28.5183 42.4706 28.6881 42.7061 28.8797 42.9525C29.3288 43.5275 29.8709 44.0586 30.4897 44.5405C31.0921 44.0751 31.6232 43.5439 32.0723 42.958C32.9922 41.7532 33.507 40.3842 33.5508 38.9878C32.598 38.6648 31.3987 38.1774 30.4842 37.5586C29.5095 38.2376 28.5293 38.6648 27.3245 39.0864Z'
          fill='#CA2026'
        />
        <path
          d='M29.9395 42.3456C29.8355 42.3456 29.7314 42.3073 29.6548 42.2306L28.8279 41.4311C28.6636 41.2723 28.6581 41.0149 28.8169 40.8506C28.9757 40.6864 29.2331 40.6864 29.3974 40.8397L29.9395 41.3654L31.4728 39.8814C31.6371 39.7226 31.8945 39.7281 32.0533 39.8923C32.2121 40.0566 32.2066 40.314 32.0423 40.4728L30.2243 42.2361C30.1476 42.3073 30.0436 42.3456 29.9395 42.3456Z'
          fill='#CA2026'
        />
      </svg>
    ),
    title: 'Third Party Liability ',
    subTitle: '',
    description: 'Third party liability coverage for your vehicle',
  },
  {
    id: 4,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M28.5498 41.25H28.5445C28.2522 41.25 28.0176 41.4867 28.0176 41.7796C28.0176 42.0724 28.2575 42.3091 28.5498 42.3091C28.8421 42.3091 29.0794 42.0724 29.0794 41.7796C29.0794 41.4867 28.8421 41.25 28.5498 41.25Z'
          fill='#CA2026'
        />
        <path
          d='M43.8963 32.7812H41.5964C40.8889 32.7812 40.2238 33.0572 39.7238 33.5571L37.2762 36.0047L33.4903 36.8462C33.216 36.9071 32.973 37.0347 32.776 37.21C32.579 37.0347 32.3359 36.9071 32.0616 36.8462L28.2752 36.0047L25.827 33.5571C25.3266 33.0572 24.6614 32.7812 23.9545 32.7812H21.6546C21.3622 32.7812 21.125 33.018 21.125 33.3108V41.7839C21.125 42.0767 21.3622 42.3134 21.6546 42.3134H25.9446C26.1908 43.5203 27.26 44.4317 28.5389 44.4317C29.8178 44.4317 30.887 43.5203 31.1332 42.3134H31.7163C32.1246 42.3134 32.4937 42.154 32.7754 41.9004C33.0572 42.1545 33.4263 42.3134 33.8346 42.3134H34.4176C34.6639 43.5203 35.733 44.4317 37.0119 44.4317C38.2908 44.4317 39.36 43.5203 39.6063 42.3134H43.8963C44.1891 42.3134 44.4259 42.0767 44.4259 41.7839V33.3108C44.4259 33.018 44.1891 32.7812 43.8963 32.7812ZM28.5389 43.3725C27.663 43.3725 26.9502 42.6598 26.9502 41.7839C26.9502 40.908 27.663 40.1952 28.5389 40.1952C29.4148 40.1952 30.1276 40.908 30.1276 41.7839C30.1276 42.6598 29.4148 43.3725 28.5389 43.3725ZM31.7163 41.2543H31.1332C30.887 40.0474 29.8178 39.136 28.5389 39.136C27.26 39.136 26.1908 40.0474 25.9446 41.2543H22.1841V33.8404H23.9545C24.3728 33.8404 24.7822 34.0098 25.0777 34.3059L27.6349 36.8626C27.7059 36.9341 27.7959 36.9833 27.8944 37.0056L31.8312 37.8804C32.0753 37.9339 32.2459 38.1468 32.2459 38.3968V40.7247C32.2459 41.017 32.0081 41.2543 31.7163 41.2543ZM37.0119 43.3725C36.136 43.3725 35.4233 42.6598 35.4233 41.7839C35.4233 40.908 36.136 40.1952 37.0119 40.1952C37.8878 40.1952 38.6006 40.908 38.6006 41.7839C38.6006 42.6598 37.8878 43.3725 37.0119 43.3725ZM43.3667 41.2543H39.6063C39.36 40.0474 38.2908 39.136 37.0119 39.136C35.733 39.136 34.6639 40.0474 34.4176 41.2543H33.8346C33.5422 41.2543 33.305 41.017 33.305 40.7247V38.3968C33.305 38.1463 33.4755 37.9339 33.7196 37.8799L37.6564 37.0051C37.7549 36.9828 37.8444 36.9336 37.9159 36.8621L40.4727 34.3053C40.7729 34.0061 41.1717 33.8404 41.5964 33.8404H43.3667V41.2543Z'
          fill='#CA2026'
        />
        <path
          d='M37.0224 41.25H37.0172C36.7248 41.25 36.4902 41.4867 36.4902 41.7796C36.4902 42.0724 36.7301 42.3091 37.0224 42.3091C37.3153 42.3091 37.552 42.0724 37.552 41.7796C37.552 41.4867 37.3148 41.25 37.0224 41.25Z'
          fill='#CA2026'
        />
        <path
          d='M33.3052 35.4164V34.3573C33.3052 33.6742 32.2461 33.6297 32.2461 34.3573V35.4164C32.2461 36.1631 33.3052 36.081 33.3052 35.4164Z'
          fill='#CA2026'
        />
        <path
          d='M30.2823 35.2627L30.8119 35.7923C31.3753 36.279 32.0288 35.518 31.5607 35.0435L31.0311 34.5139C30.5285 34.049 29.7924 34.7316 30.2823 35.2627Z'
          fill='#CA2026'
        />
        <path
          d='M35.2675 35.2627L34.7379 35.7923C34.1744 36.279 33.521 35.518 33.9891 35.0435L34.5187 34.5139C35.0212 34.049 35.7573 34.7316 35.2675 35.2627Z'
          fill='#CA2026'
        />
        <path
          d='M37.0121 26.3873V23.9412C37.0121 23.3052 36.634 22.7317 36.0494 22.4812L32.9842 21.1679C32.8508 21.1107 32.7004 21.1107 32.5669 21.1679L29.5018 22.4812C28.9172 22.7317 28.5391 23.3052 28.5391 23.9412V26.3873C28.5391 31.2889 32.685 33.3045 32.7756 33.3045C32.8661 33.3045 37.0121 31.3562 37.0121 26.3873ZM32.7756 32.1569C30.8082 30.9114 29.5982 28.7285 29.5982 26.3873V23.9412C29.5982 23.7294 29.7242 23.5382 29.9191 23.4546L32.7756 22.2302L35.6321 23.4546C35.8269 23.5382 35.953 23.7294 35.953 23.9412V26.3873C35.953 28.729 34.7434 30.9119 32.7756 32.1569Z'
          fill='#CA2026'
        />
        <path
          d='M33.9509 25.0266L32.2023 27.2121L31.5615 26.5713C31.095 26.1164 30.3335 26.7355 30.8127 27.3202L31.8718 28.3793C32.2447 28.688 32.5661 28.4534 32.6598 28.3353L34.7781 25.6875C35.1859 25.0139 34.3772 24.5426 33.9509 25.0266Z'
          fill='#CA2026'
        />
      </svg>
    ),
    title: 'Comprehensive Own Damage ',
    subTitle: '',
    description: 'Comprehensive own damage coverage for your vehicle',
  },
];

const vehiclesAccordion = [
  {
    id: 1,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M36.4701 22.75H29.3404C26.8115 22.75 26.2529 24.0094 25.9279 25.5531L24.7803 31.0477H41.0303L39.8826 25.5531C39.5576 24.0094 38.999 22.75 36.4701 22.75Z'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M43.0511 40.0047C43.1628 41.193 42.2081 42.2187 40.9894 42.2187H39.08C37.9831 42.2187 37.8308 41.7516 37.6378 41.1727L37.4347 40.5633C37.1503 39.7305 36.9675 39.1719 35.505 39.1719H30.305C28.8425 39.1719 28.6292 39.8016 28.3753 40.5633L28.1722 41.1727C27.9792 41.7516 27.8269 42.2187 26.73 42.2187H24.8206C23.6019 42.2187 22.6472 41.193 22.7589 40.0047L23.3276 33.8195C23.4698 32.2961 23.7644 31.0469 26.4253 31.0469H39.3847C42.0456 31.0469 42.3401 32.2961 42.4823 33.8195L43.0511 40.0047Z'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M24.7803 28H23.7646'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M42.0459 28H41.0303'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M32.9053 22.9219V24.9531'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M31.3818 24.9531H34.4287'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M26.8115 35.1094H29.8584'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M35.9521 35.1094H38.999'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    title: '2004 Acura MDX',
    usesType: 'Personal Use',
    usesId: 'BCB1569ZM',
    description: 'Comprehensive coverage for your vehicle',
  },
  {
    id: 2,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M36.4701 22.75H29.3404C26.8115 22.75 26.2529 24.0094 25.9279 25.5531L24.7803 31.0477H41.0303L39.8826 25.5531C39.5576 24.0094 38.999 22.75 36.4701 22.75Z'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M43.0511 40.0047C43.1628 41.193 42.2081 42.2187 40.9894 42.2187H39.08C37.9831 42.2187 37.8308 41.7516 37.6378 41.1727L37.4347 40.5633C37.1503 39.7305 36.9675 39.1719 35.505 39.1719H30.305C28.8425 39.1719 28.6292 39.8016 28.3753 40.5633L28.1722 41.1727C27.9792 41.7516 27.8269 42.2187 26.73 42.2187H24.8206C23.6019 42.2187 22.6472 41.193 22.7589 40.0047L23.3276 33.8195C23.4698 32.2961 23.7644 31.0469 26.4253 31.0469H39.3847C42.0456 31.0469 42.3401 32.2961 42.4823 33.8195L43.0511 40.0047Z'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M24.7803 28H23.7646'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M42.0459 28H41.0303'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M32.9053 22.9219V24.9531'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M31.3818 24.9531H34.4287'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M26.8115 35.1094H29.8584'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M35.9521 35.1094H38.999'
          stroke='#CA2026'
          strokeWidth='1.625'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    title: '2004 Toyota Fortuner ',
    usesType: 'Commerical Use',
    usesId: 'ALZ2818',
    description: 'Comprehensive coverage for your vehicle',
  },
];

const drivers = [
  {
    id: 1,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M42.4609 34.8289L40.4298 29.8052C39.9025 28.5011 38.653 27.6585 37.2463 27.6585H36.0429C36.9236 26.7384 37.4655 25.4914 37.4655 24.1202C37.4655 21.297 35.1686 19 32.3452 19C29.5219 19 27.2249 21.297 27.2249 24.1203C27.2249 25.4915 27.7668 26.7385 28.6476 27.6585H27.4441C26.0375 27.6585 24.7879 28.5012 24.2606 29.8053L22.2295 34.8289C21.7208 36.087 22.076 37.5203 23.1133 38.3954L25.9032 40.7487C26.5181 43.7419 29.1727 46 32.3452 46C35.5179 46 38.1729 43.7418 38.7876 40.7483L41.5771 38.3953C42.6144 37.5203 42.9696 36.087 42.4609 34.8289ZM28.807 24.1203C28.807 22.1693 30.3942 20.582 32.3452 20.582C34.2963 20.582 35.8835 22.1693 35.8835 24.1203C35.8835 26.0713 34.2963 27.6585 32.3452 27.6585C30.3942 27.6585 28.807 26.0713 28.807 24.1203ZM27.6998 41.2558L28.4246 41.3746L28.8026 40.2142H30.0132C30.2591 40.9369 30.8315 41.5094 31.5542 41.7551V44.3541C29.7942 44.0727 28.3385 42.8694 27.6998 41.2558ZM28.9774 35.738C29.8661 34.925 31.0487 34.4283 32.3452 34.4283C33.6417 34.4283 34.8238 34.9253 35.7125 35.7382L34.539 36.0739L35.3725 38.6322H34.6773C34.3469 37.661 33.4267 36.9601 32.3452 36.9601C31.2638 36.9601 30.3435 37.661 30.0132 38.6322H29.318L30.1514 36.0739L28.9774 35.738ZM32.3452 40.3042C31.8594 40.3042 31.4642 39.909 31.4642 39.4232C31.4642 38.9374 31.8594 38.5421 32.3452 38.5421C32.831 38.5421 33.2263 38.9374 33.2263 39.4232C33.2263 39.909 32.831 40.3042 32.3452 40.3042ZM33.1363 44.3541V41.7551C33.8589 41.5094 34.4314 40.9369 34.6773 40.2142H35.8878L36.2658 41.3746L36.9901 41.2559C36.3513 42.8693 34.8962 44.0727 33.1363 44.3541ZM40.557 37.186L37.7878 39.522L37.3495 39.5938L36.5513 37.1436L37.2219 36.9518L38.1091 36.9764L38.1529 35.395L37.5263 35.3776C36.3216 33.838 34.4472 32.8463 32.3452 32.8463C30.2432 32.8463 28.3693 33.8381 27.1645 35.3776L26.5375 35.395L26.5813 36.9764L27.4685 36.9518L28.139 37.1436L27.3409 39.5938L26.9026 39.522L24.1333 37.186C23.6202 36.7532 23.4445 36.0442 23.6961 35.4218L25.7272 30.3982C26.0116 29.6949 26.6855 29.2405 27.4441 29.2405H37.2463C38.0048 29.2405 38.6787 29.6949 38.9631 30.3982L40.9942 35.4219C41.2459 36.0442 41.0701 36.7532 40.557 37.186Z'
          fill='#CA2026'
        />
      </svg>
    ),
    name: 'Martin Smith ',
    description: '38 year old male, currently insured ',
  },
  {
    id: 2,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M42.4609 34.8289L40.4298 29.8052C39.9025 28.5011 38.653 27.6585 37.2463 27.6585H36.0429C36.9236 26.7384 37.4655 25.4914 37.4655 24.1202C37.4655 21.297 35.1686 19 32.3452 19C29.5219 19 27.2249 21.297 27.2249 24.1203C27.2249 25.4915 27.7668 26.7385 28.6476 27.6585H27.4441C26.0375 27.6585 24.7879 28.5012 24.2606 29.8053L22.2295 34.8289C21.7208 36.087 22.076 37.5203 23.1133 38.3954L25.9032 40.7487C26.5181 43.7419 29.1727 46 32.3452 46C35.5179 46 38.1729 43.7418 38.7876 40.7483L41.5771 38.3953C42.6144 37.5203 42.9696 36.087 42.4609 34.8289ZM28.807 24.1203C28.807 22.1693 30.3942 20.582 32.3452 20.582C34.2963 20.582 35.8835 22.1693 35.8835 24.1203C35.8835 26.0713 34.2963 27.6585 32.3452 27.6585C30.3942 27.6585 28.807 26.0713 28.807 24.1203ZM27.6998 41.2558L28.4246 41.3746L28.8026 40.2142H30.0132C30.2591 40.9369 30.8315 41.5094 31.5542 41.7551V44.3541C29.7942 44.0727 28.3385 42.8694 27.6998 41.2558ZM28.9774 35.738C29.8661 34.925 31.0487 34.4283 32.3452 34.4283C33.6417 34.4283 34.8238 34.9253 35.7125 35.7382L34.539 36.0739L35.3725 38.6322H34.6773C34.3469 37.661 33.4267 36.9601 32.3452 36.9601C31.2638 36.9601 30.3435 37.661 30.0132 38.6322H29.318L30.1514 36.0739L28.9774 35.738ZM32.3452 40.3042C31.8594 40.3042 31.4642 39.909 31.4642 39.4232C31.4642 38.9374 31.8594 38.5421 32.3452 38.5421C32.831 38.5421 33.2263 38.9374 33.2263 39.4232C33.2263 39.909 32.831 40.3042 32.3452 40.3042ZM33.1363 44.3541V41.7551C33.8589 41.5094 34.4314 40.9369 34.6773 40.2142H35.8878L36.2658 41.3746L36.9901 41.2559C36.3513 42.8693 34.8962 44.0727 33.1363 44.3541ZM40.557 37.186L37.7878 39.522L37.3495 39.5938L36.5513 37.1436L37.2219 36.9518L38.1091 36.9764L38.1529 35.395L37.5263 35.3776C36.3216 33.838 34.4472 32.8463 32.3452 32.8463C30.2432 32.8463 28.3693 33.8381 27.1645 35.3776L26.5375 35.395L26.5813 36.9764L27.4685 36.9518L28.139 37.1436L27.3409 39.5938L26.9026 39.522L24.1333 37.186C23.6202 36.7532 23.4445 36.0442 23.6961 35.4218L25.7272 30.3982C26.0116 29.6949 26.6855 29.2405 27.4441 29.2405H37.2463C38.0048 29.2405 38.6787 29.6949 38.9631 30.3982L40.9942 35.4219C41.2459 36.0442 41.0701 36.7532 40.557 37.186Z'
          fill='#CA2026'
        />
      </svg>
    ),
    name: 'Sara Smith ',
    description: '',
  },
];

const documents = [
  {
    id: 1,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M26.036 19C25.1128 19 24.3574 19.7554 24.3574 20.6786V44.1786C24.3574 45.1018 25.1128 45.8571 26.036 45.8571H42.8217C43.7449 45.8571 44.5003 45.1018 44.5003 44.1786V25.7143L37.786 19H26.036Z'
          fill='#E2E5E7'
        />
        <path
          d='M39.4647 25.7143H44.5004L37.7861 19V24.0357C37.7861 24.9589 38.5415 25.7143 39.4647 25.7143Z'
          fill='#B0B7BD'
        />
        <path d='M44.4996 30.7545L39.4639 25.7188H44.4996V30.7545Z' fill='#CAD1D8' />
        <path
          d='M41.1429 40.8259C41.1429 41.2875 40.7652 41.6652 40.3036 41.6652H21.8393C21.3777 41.6652 21 41.2875 21 40.8259V32.433C21 31.9714 21.3777 31.5938 21.8393 31.5938H40.3036C40.7652 31.5938 41.1429 31.9714 41.1429 32.433V40.8259Z'
          fill='#F15642'
        />
        <path
          d='M24.6582 34.9008C24.6582 34.6792 24.8328 34.4375 25.1139 34.4375H26.6641C27.537 34.4375 28.3225 35.0216 28.3225 36.1412C28.3225 37.2021 27.537 37.793 26.6641 37.793H25.5436V38.6792C25.5436 38.9747 25.3556 39.1417 25.1139 39.1417C24.8924 39.1417 24.6582 38.9747 24.6582 38.6792V34.9008ZM25.5436 35.2827V36.9545H26.6641C27.114 36.9545 27.4698 36.5575 27.4698 36.1412C27.4698 35.6721 27.114 35.2827 26.6641 35.2827H25.5436Z'
          fill='white'
        />
        <path
          d='M29.6371 39.1438C29.4155 39.1438 29.1738 39.0229 29.1738 38.7283V34.9163C29.1738 34.6754 29.4155 34.5 29.6371 34.5H31.1738C34.2406 34.5 34.1735 39.1438 31.2343 39.1438H29.6371ZM30.0601 35.3191V38.3255H31.1738C32.9859 38.3255 33.0664 35.3191 31.1738 35.3191H30.0601Z'
          fill='white'
        />
        <path
          d='M35.2607 35.3737V36.4404H36.972C37.2137 36.4404 37.4554 36.6821 37.4554 36.9163C37.4554 37.1379 37.2137 37.3192 36.972 37.3192H35.2607V38.7283C35.2607 38.9633 35.0937 39.1438 34.8587 39.1438C34.5633 39.1438 34.3828 38.9633 34.3828 38.7283V34.9163C34.3828 34.6754 34.5641 34.5 34.8587 34.5H37.2146C37.51 34.5 37.6846 34.6754 37.6846 34.9163C37.6846 35.1311 37.51 35.3729 37.2146 35.3729H35.2607V35.3737Z'
          fill='white'
        />
        <path
          d='M40.3039 41.6596H24.3574V42.4989H40.3039C40.7655 42.4989 41.1431 42.1212 41.1431 41.6596V40.8203C41.1431 41.2819 40.7655 41.6596 40.3039 41.6596Z'
          fill='#CAD1D8'
        />
      </svg>
    ),
    name: 'Policy Schedule',
    description: 'Added by Mark Smith on  25 Sep 2025',
  },
  {
    id: 2,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M26.036 19C25.1128 19 24.3574 19.7554 24.3574 20.6786V44.1786C24.3574 45.1018 25.1128 45.8571 26.036 45.8571H42.8217C43.7449 45.8571 44.5003 45.1018 44.5003 44.1786V25.7143L37.786 19H26.036Z'
          fill='#E2E5E7'
        />
        <path
          d='M39.4647 25.7143H44.5004L37.7861 19V24.0357C37.7861 24.9589 38.5415 25.7143 39.4647 25.7143Z'
          fill='#B0B7BD'
        />
        <path d='M44.4996 30.7545L39.4639 25.7188H44.4996V30.7545Z' fill='#CAD1D8' />
        <path
          d='M41.1429 40.8259C41.1429 41.2875 40.7652 41.6652 40.3036 41.6652H21.8393C21.3777 41.6652 21 41.2875 21 40.8259V32.433C21 31.9714 21.3777 31.5938 21.8393 31.5938H40.3036C40.7652 31.5938 41.1429 31.9714 41.1429 32.433V40.8259Z'
          fill='#F15642'
        />
        <path
          d='M24.6582 34.9008C24.6582 34.6792 24.8328 34.4375 25.1139 34.4375H26.6641C27.537 34.4375 28.3225 35.0216 28.3225 36.1412C28.3225 37.2021 27.537 37.793 26.6641 37.793H25.5436V38.6792C25.5436 38.9747 25.3556 39.1417 25.1139 39.1417C24.8924 39.1417 24.6582 38.9747 24.6582 38.6792V34.9008ZM25.5436 35.2827V36.9545H26.6641C27.114 36.9545 27.4698 36.5575 27.4698 36.1412C27.4698 35.6721 27.114 35.2827 26.6641 35.2827H25.5436Z'
          fill='white'
        />
        <path
          d='M29.6371 39.1438C29.4155 39.1438 29.1738 39.0229 29.1738 38.7283V34.9163C29.1738 34.6754 29.4155 34.5 29.6371 34.5H31.1738C34.2406 34.5 34.1735 39.1438 31.2343 39.1438H29.6371ZM30.0601 35.3191V38.3255H31.1738C32.9859 38.3255 33.0664 35.3191 31.1738 35.3191H30.0601Z'
          fill='white'
        />
        <path
          d='M35.2607 35.3737V36.4404H36.972C37.2137 36.4404 37.4554 36.6821 37.4554 36.9163C37.4554 37.1379 37.2137 37.3192 36.972 37.3192H35.2607V38.7283C35.2607 38.9633 35.0937 39.1438 34.8587 39.1438C34.5633 39.1438 34.3828 38.9633 34.3828 38.7283V34.9163C34.3828 34.6754 34.5641 34.5 34.8587 34.5H37.2146C37.51 34.5 37.6846 34.6754 37.6846 34.9163C37.6846 35.1311 37.51 35.3729 37.2146 35.3729H35.2607V35.3737Z'
          fill='white'
        />
        <path
          d='M40.3039 41.6596H24.3574V42.4989H40.3039C40.7655 42.4989 41.1431 42.1212 41.1431 41.6596V40.8203C41.1431 41.2819 40.7655 41.6596 40.3039 41.6596Z'
          fill='#CAD1D8'
        />
      </svg>
    ),
    name: 'Certificate and Insurance',
    description: 'Added by Mark Smith on  25 Sep 2025',
  },
];
