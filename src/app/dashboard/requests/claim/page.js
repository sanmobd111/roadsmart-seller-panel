'use client';
import carImage from '@/assets/images/carImage.svg';
import redCar from '@/assets/images/redcar.svg';
import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import uploadIcon from '@/assets/icons/upload.svg';
import { Checkbox } from '@/components/ui/checkbox';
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
import { AccordionTrigger } from '@radix-ui/react-accordion';
import {
  Badge,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Clock4,
  Plus,
  PlusCircle,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export default function RequestClaimContent() {
  const { requestId } = useParams();
  const [createOrderModal, setCreateOrderModal] = useState(false);
  const [requestCancelUserModal, setRequestCancelUserModal] = useState(false);
  const [requestCancelStuffModal, setRequestCancelStuffModal] = useState(false);
  const [markCompleteModal, setMarkCompleteModal] = useState(false);
  const [rejectRequestModal, setRejectRequestModal] = useState(false);
  const [acceptRequestModal, setAcceptRequestModal] = useState(false);
  const [moreActionPopoverOpen, setMoreActionPopoverOpen] = useState(false);
  const [assignClaimModal, setAssignClaimModal] = useState(false);
  const [udOpen, setUDOpen] = useState(false);
  return (
    <>
      <BasicDashboardHeader title={'Request'} />
      <div>
        {/* top head  */}
        <div className='flex flex-wrap items-center justify-between gap-5 rounded-lg border p-2 px-4'>
          <div>
            <h2 className='text-heading flex flex-wrap items-center gap-2 text-lg font-bold'>
              #R11
            </h2>
            <p className='text-small text-sm'>Updated by azure diamonds june11, 7:57 Pm</p>
          </div>

          <div className='flex flex-wrap items-center gap-8 gap-y-5'>
            <Popover open={moreActionPopoverOpen} onOpenChange={setMoreActionPopoverOpen}>
              <PopoverTrigger>
                <span className='text-small text-sm whitespace-nowrap'>More Actions</span>
              </PopoverTrigger>
              <PopoverContent align='end' className={'w-fit rounded-2xl border-0 px-6'}>
                <div className='flex flex-col gap-4'>
                  <div
                    onClick={() => {
                      setAcceptRequestModal(true);
                      setMoreActionPopoverOpen(false);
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
                    <span className='text-paragraph text-sm'>Accept Request</span>
                  </div>
                  <div
                    onClick={() => {
                      setRejectRequestModal(true);
                      setMoreActionPopoverOpen(false);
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
                        d='M21.022 11.0009C21.2536 11.0868 21.4985 11.1487 21.715 11.2629C22.4811 11.6677 22.8677 12.322 22.9098 13.1817C22.9202 13.3948 22.9116 13.6092 22.9116 13.8095C23.2157 13.7863 23.5049 13.7338 23.791 13.7472C24.7406 13.791 25.5569 14.5905 25.6463 15.5405C25.6604 15.6896 25.6639 15.8404 25.6643 15.9899C25.6656 17.9624 25.6652 19.9349 25.6652 21.9074C25.6652 21.9856 25.6652 22.0638 25.6652 22.2095C25.7584 22.1081 25.8138 22.044 25.8731 21.9835C26.4175 21.4275 26.93 20.8359 27.5135 20.325C28.5111 19.4516 30.2667 19.9521 30.6903 21.2006C30.8884 21.7854 30.7951 22.3499 30.4188 22.823C28.7006 24.9807 27.2957 27.3476 25.8293 29.672C24.7784 31.3381 23.3038 32.3736 21.3979 32.7744C19.7678 33.1173 18.1378 33.0318 16.5593 32.4836C14.9721 31.9323 13.9668 30.7886 13.4452 29.211C13.1247 28.2408 12.9966 27.2402 13.0001 26.2172C13.0091 23.3373 13.0022 20.4569 13.0035 17.5766C13.0039 16.7774 13.3395 16.1712 14.0617 15.8069C14.4871 15.5921 14.9391 15.58 15.4374 15.7093C15.4374 15.5156 15.4362 15.342 15.4379 15.168C15.4486 14.0853 16.1283 13.2385 17.1827 12.9983C17.5457 12.9158 17.9053 12.936 18.2602 13.0494C18.3397 13.0748 18.4205 13.0958 18.4634 13.1078C18.5807 12.7719 18.6559 12.441 18.8063 12.1489C19.1182 11.5422 19.6432 11.1925 20.3045 11.0412C20.3449 11.0322 20.3831 11.0142 20.4222 11C20.622 11.0009 20.8222 11.0009 21.022 11.0009ZM14.2903 22.1704C14.2903 22.1704 14.2907 22.1704 14.2912 22.1704C14.2912 23.5641 14.2946 24.9579 14.2899 26.3512C14.2869 27.1504 14.3934 27.9319 14.6293 28.6945C15.0439 30.0359 15.8834 30.9699 17.257 31.3626C18.4561 31.705 19.6815 31.7725 20.9073 31.5641C22.2697 31.3321 23.4357 30.7087 24.298 29.6079C24.6576 29.1487 24.9434 28.6322 25.2634 28.1424C26.2791 26.5884 27.2879 25.0296 28.3156 23.4838C28.6237 23.0206 28.9855 22.5936 29.3219 22.1497C29.5122 21.8984 29.5406 21.6904 29.4117 21.5014C29.1788 21.1594 28.6048 21.076 28.2873 21.345C28.1128 21.4928 27.9431 21.6466 27.7829 21.8095C27.1453 22.4565 26.5391 23.1293 26.0518 23.9027C25.8503 24.2228 25.5397 24.3508 25.1659 24.2971C24.8106 24.2464 24.5575 24.047 24.4432 23.7076C24.3921 23.556 24.3805 23.3854 24.3801 23.223C24.3762 20.8002 24.3779 18.3774 24.3762 15.9547C24.3762 15.8266 24.3775 15.6943 24.3466 15.5719C24.2529 15.2015 23.9101 14.9777 23.5367 15.0271C23.1736 15.0748 22.9159 15.3824 22.9154 15.7807C22.9137 17.4528 22.9146 19.1255 22.9146 20.7976C22.9146 20.8763 22.9171 20.9553 22.9111 21.0335C22.8879 21.3373 22.6589 21.574 22.3492 21.6178C22.066 21.6578 21.7631 21.4808 21.6742 21.2019C21.6359 21.0825 21.6282 20.9493 21.6282 20.8226C21.6256 18.3568 21.6265 15.8911 21.6261 13.4253C21.6261 13.3325 21.6278 13.2393 21.6205 13.1469C21.5904 12.7689 21.3206 12.4367 20.9618 12.331C20.6009 12.2245 20.225 12.3525 19.99 12.6584C19.8327 12.8634 19.8065 13.0997 19.8065 13.3472C19.8082 15.8129 19.8078 18.2786 19.8065 20.7444C19.8065 20.8582 19.8039 20.9742 19.7825 21.0851C19.727 21.3678 19.4774 21.5749 19.1917 21.589C18.9107 21.6028 18.6267 21.415 18.5519 21.1456C18.5202 21.0309 18.5202 20.9055 18.5197 20.7847C18.5137 18.9695 18.5103 17.1542 18.5055 15.339C18.5051 15.232 18.5051 15.1242 18.4944 15.0176C18.4557 14.6305 18.1481 14.3177 17.7691 14.2507C17.3064 14.1691 16.7174 14.5394 16.7204 15.189C16.7294 17.0829 16.704 18.9768 16.7101 20.8707C16.7118 21.3828 16.3861 21.6161 16.0677 21.6238C15.6768 21.6337 15.4173 21.3252 15.4168 20.8574C15.416 19.7923 15.4164 18.7276 15.4164 17.6625C15.4164 17.5912 15.4164 17.5194 15.413 17.4481C15.4014 17.1976 15.2604 17.0352 15.04 16.9463C14.8368 16.8642 14.6439 16.9158 14.4828 17.0593C14.3281 17.1972 14.2886 17.3789 14.289 17.5826C14.2916 19.1113 14.2903 20.6408 14.2903 22.1704Z'
                        fill='#CA2026'
                      />
                    </svg>
                    <span className='text-paragraph text-sm'>Reject Request</span>
                  </div>
                  <div
                    onClick={() => {
                      setRequestCancelUserModal(false);
                      setAssignClaimModal(true);
                      setMoreActionPopoverOpen(false);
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
                    <span className='text-paragraph text-sm'>Create/Assign Claim</span>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
            <span className='text-small text-sm whitespace-nowrap'>Contact Customer</span>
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
        {/* claim accepted  */}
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
            <h2 className='text-heading font-bold'>Claim Pending</h2>
            <p className='text-small text-sm'>
              Claim CLM-008 created on Jun 10, 2024 at 10:45 <b>AM</b> I Total <b>$5,399</b>
            </p>
          </div>
        </div>
        {/* request details  */}
        <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
          {/* left side  */}
          <div className='flex-1 space-y-11 overflow-auto'>
            {/* Pending  */}
            <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Pending (2)</h6>
                <span className='cursor-pointer'></span>
              </div>
              {/* content  */}
              <div>
                <div className=''>
                  <Accordion type='single' collapsible className='w-full' defaultValue='item-1'>
                    {[{}, {}].map((item, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className='group w-full'>
                          <div
                            key={index}
                            className={cn('flex flex-wrap items-center justify-between gap-4 py-3')}
                          >
                            <div className='flex items-center gap-4'>
                              <Image
                                src={carImage}
                                width={300}
                                height={200}
                                className='bg-primary/5 w-24 rounded-lg p-2'
                              />
                              <div className='flex min-w-40 flex-col items-start'>
                                <p className='text-heading text-start font-bold'>
                                  Sachs Airmatic Shocks
                                </p>
                                <p className='text-paragraph text-start'>Toyota Hilux BAJ1705</p>
                              </div>
                            </div>
                            <p className='text-primary font-medium whitespace-nowrap'>
                              <ChevronDown className='transition group-data-[state=open]:rotate-180' />
                            </p>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className={'md:pl-20'}>
                          <div className='mt-4 flex flex-col gap-2'>
                            <b>Loss</b>
                            <p className='text-paragraph'>
                              Nature <b>Injury</b>
                            </p>
                            <p className='text-paragraph'>
                              Description: <b>Pain on the arm and waist</b>
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </div>
            {/* Pending 1*/}
            <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Pending (1)</h6>
                <span className='cursor-pointer'></span>
              </div>
              {/* content  */}
              <div className='w-full min-w-0 overflow-hidden'>
                <div className='w-full'>
                  <Accordion type='single' collapsible className='w-full' defaultValue='item-0'>
                    {[{}].map((item, index) => (
                      <AccordionItem key={index} value={`item-${index}`} className='w-full'>
                        <AccordionTrigger className='group w-full [&>svg]:shrink-0'>
                          <div
                            key={index}
                            className={cn('flex w-full min-w-0 items-center gap-4 py-3 pr-4')}
                          >
                            <div className='flex min-w-0 flex-1 items-center gap-4'>
                              <Image
                                src={carImage}
                                width={300}
                                height={200}
                                className='bg-primary/5 w-20 shrink-0 rounded-lg p-2 sm:w-24'
                              />
                              <div className='flex min-w-0 flex-1 flex-col items-start'>
                                <p className='text-heading w-full truncate text-start font-bold'>
                                  Own Damage Claim
                                </p>
                                <p className='text-paragraph w-full truncate text-start'>
                                  Toyota Hilux ALC2034
                                </p>
                              </div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className='w-full pl-0 sm:pl-4 md:pl-16 lg:pl-20'>
                          <div className='w-full max-w-full overflow-hidden rounded-lg bg-white p-3 shadow sm:p-4'>
                            <div className='w-full space-y-4'>
                              <div>
                                <p className='text-heading mb-2 font-bold'>Driver</p>
                                <div className='border-border/50 grid grid-cols-1 gap-2 border-b pb-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3'>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <span className='shrink-0 text-sm'>Driver Name:</span>
                                    <b className='truncate text-sm'>Mwansa Biko</b>
                                  </div>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <span className='shrink-0 text-sm'>License Status:</span>
                                    <b className='truncate text-sm'>Valid</b>
                                  </div>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <span className='shrink-0 text-sm'>At fault?</span>
                                    <b className='truncate text-sm'>No</b>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <p className='text-heading mb-2 font-bold'>Insurance</p>
                                <div className='border-border/50 grid grid-cols-1 gap-2 border-b pb-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3'>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <span className='shrink-0 text-sm'>Insurer:</span>
                                    <b className='truncate text-sm'>Hollamark Insurance</b>
                                  </div>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <span className='shrink-0 text-sm'>Cover:</span>
                                    <b className='truncate text-sm'>Third Party</b>
                                  </div>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <span className='shrink-0 text-sm'>Expiry:</span>
                                    <b className='truncate text-sm'>31 Oct 2025</b>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <p className='text-heading mb-2 font-bold'>Damage</p>
                                <div className='grid grid-cols-1 gap-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3'>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <b className='shrink-0 text-sm'>Description:</b>
                                    <span className='truncate text-sm'>Rear fender</span>
                                  </div>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <b className='shrink-0 text-sm'>Mobility:</b>
                                    <span className='truncate text-sm'>No</span>
                                  </div>
                                  <div className='flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2'>
                                    <b className='shrink-0 text-sm'>Inspection:</b>
                                    <span className='truncate text-sm'>Not yet</span>
                                  </div>
                                </div>
                              </div>

                              {/* image upload grid */}
                              <div className='border-border/50 flex flex-wrap items-center gap-2 border-b pb-3 sm:gap-3'>
                                {[{}, {}, {}, {}, {}].map((_, imgIndex) => (
                                  <Image
                                    key={imgIndex}
                                    src={uploadIcon}
                                    width={100}
                                    height={100}
                                    alt='upload'
                                    className='bg-primary/10 border-primary w-10 shrink-0 rounded-lg border border-dashed p-2 sm:w-12 sm:p-2.5'
                                  />
                                ))}
                              </div>

                              <div>
                                <div className='mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
                                  <p className='text-heading font-bold'>Estimate</p>
                                  <p className='text-paragraph text-sm'>3 Estimates found</p>
                                </div>
                                <div className='-mx-1 w-full overflow-x-auto'>
                                  <div className='flex min-w-max gap-3 px-1 pb-2'>
                                    {[{}, {}, {}].map((item, estimateIndex) => (
                                      <div
                                        key={estimateIndex}
                                        className='flex w-72 shrink-0 flex-col gap-2 rounded-xl border bg-gray-50 p-3 sm:w-80'
                                      >
                                        <div className='flex gap-3'>
                                          <Image
                                            src={redCar}
                                            width={100}
                                            height={70}
                                            className='bg-primary/10 h-14 w-24 shrink-0 rounded-xl sm:h-16 sm:w-28'
                                          />
                                          <div className='flex min-w-0 flex-1 flex-col gap-1'>
                                            <h6 className='text-heading truncate text-sm font-bold'>
                                              Mandi Auto
                                            </h6>
                                            <p className='text-primary truncate text-xs font-bold'>
                                              4.57 Rating
                                            </p>
                                            <p className='text-paragraph min-w-0 text-xs'>
                                              <span className='block truncate font-semibold'>
                                                Toyota Land cruises ALP 1612
                                              </span>
                                            </p>
                                          </div>
                                        </div>
                                        <div className='flex items-center justify-between gap-2'>
                                          <p className='text-primary shrink-0 text-lg font-bold sm:text-xl'>
                                            $100
                                          </p>
                                          <div className='flex min-w-0 items-center gap-1 sm:gap-2'>
                                            <Button
                                              size={'sm'}
                                              className='bg-primary/10 text-primary hover:bg-primary/20 px-2 text-xs whitespace-nowrap hover:text-white sm:px-3'
                                              onClick={() => setViewEstimateModal(true)}
                                            >
                                              View
                                            </Button>
                                            <Button
                                              size={'sm'}
                                              className='bg-primary/10 text-primary hover:bg-primary/20 px-2 text-xs whitespace-nowrap sm:px-3'
                                            >
                                              Accept
                                            </Button>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </div>
            {/* Documents  */}
            <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Documents</h6>
                <PlusCircle
                  className='text-primary cursor-pointer'
                  onClick={() => setUDOpen(true)}
                />
              </div>
              {/* content  */}
              <div>
                {documents.map((item, index) => (
                  <div
                    key={item.id}
                    className={cn(
                      'flex flex-wrap items-center justify-between gap-4 py-4',
                      index !== 0 && 'border-y',
                    )}
                  >
                    <div className='flex items-center gap-4'>
                      <span className='font-semibold'>{item.icon}</span>
                      <h6 className='text-heading text-md font-semibold'>{item.name}</h6>
                      <Popover>
                        <PopoverTrigger>
                          <span className='cursor-pointer'>
                            <svg
                              xmlns='http://www.w3.org/2000/svg'
                              width='16'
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
                        <PopoverContent
                          align='start'
                          className='w-40 rounded-xl border-0 !px-0 !py-2'
                        >
                          <div>
                            <p className='hover:bg-primary/10 text-small cursor-pointer p-2 text-sm'>
                              View
                            </p>
                            <p className='hover:bg-primary/10 text-small cursor-pointer p-2 text-sm'>
                              Download
                            </p>
                            <p className='hover:bg-primary/10 text-small cursor-pointer p-2 text-sm'>
                              Delete
                            </p>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <p className='text-small text-sm'>{item.description}</p>
                  </div>
                ))}
              </div>
              <p
                className='mt-5 flex cursor-pointer items-center gap-2 text-sm font-medium'
                onClick={() => setUDOpen(true)}
              >
                <Plus size={16} />
                Upload document
              </p>
            </div>

            {/* Timeline  */}
            <div className='w-full rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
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
            <div className='w-full rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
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
            {/* Customer  */}
            <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
              {/* head  */}
              <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Customer</h6>
                <Button size={'icon'} className={'bg-primary/10 text-primary size-7'}>
                  <Plus size={16} className='rotate-45' />
                </Button>
              </div>
              {/* content  */}
              <div className='space-y-4'>
                <div className='text-small flex items-center justify-between gap-4 text-sm'>
                  <span>Customer Name</span>
                  <span className='font-semibold'>Billy Smith</span>
                </div>
                <div className='text-small flex items-center justify-between gap-4 text-sm'>
                  <span>Claims</span>
                  <span className='font-semibold'>3 Claims</span>
                </div>
                <p className='text-small text-sm'>Customer is irate with the speed of delivery</p>
              </div>
            </div>
            {/* Incident Details */}
            <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading text-lg font-bold'>Incident Details</h6>
                <Link href={'#'} className='text-primary'>
                  Edit
                </Link>
              </div>
              {/* content  */}
              <div className='space-y-4'>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Incident type</span>
                  <span className='text-paragraph w-1/2 font-medium'>Multi vehicle Accident</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Incident Date</span>
                  <span className='text-paragraph w-1/2 font-medium'>31 Oct 2024</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Vehicle</span>
                  <span className='text-paragraph w-1/2 font-medium'>2021 BMW X3 ALG 38</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Incident town </span>
                  <span className='text-paragraph w-1/2 font-medium'>Lusaka</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Damage</span>
                  <span className='text-paragraph w-1/2 font-medium'>
                    Own, Third Party Property
                  </span>
                </div>
                <div className='mt-6 flex flex-col gap-1'>
                  <span className='text-paragraph font-medium'>Description</span>
                  <span className='text-small text-sm'>
                    Was joining great east road and vehicle cut in front and hit into my
                    vehicle{' '}
                  </span>
                </div>
              </div>
            </div>
            {/* Policy Details */}
            <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
              {/* head  */}
              <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
                <h6 className='text-heading flex items-center gap-2 text-lg font-bold'>
                  Policy Details
                </h6>
                <Button size={'icon'} className={'bg-primary/10 text-primary size-7'}>
                  <Plus size={16} className='rotate-45' />
                </Button>
              </div>
              {/* content  */}
              <div className='space-y-4'>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Policy</span>
                  <span className='text-paragraph w-1/2 font-medium'>LUS/CAS/US2345</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Expiry date</span>
                  <span className='text-paragraph w-1/2 font-medium'>31 Oct 2024</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Policy Holder </span>
                  <span className='text-paragraph w-1/2 font-medium'>Maxrcus Aurelius</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Broker/Agent</span>
                  <span className='text-paragraph w-1/2 font-medium'>Direct</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Damage</span>
                  <span className='text-paragraph w-1/2 font-medium'>
                    Own, Third Party Property
                  </span>
                </div>
                {/* coverage  */}
                <p className='text-paragraph my-6 font-bold'>Coverage</p>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Comprehensive </span>
                  <span className='text-paragraph w-1/2 font-medium'>Covered</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Property Damage & Body Injury </span>
                  <span className='text-paragraph w-1/2 font-medium'>K150,000</span>
                </div>
                <div className='flex items-center gap-4 text-sm'>
                  <span className='text-small w-1/2'>Uninsured Driver</span>
                  <span className='text-paragraph w-1/2 font-medium'>Covered</span>
                </div>
                <Link href={'#'} className='text-primary text-sm'>
                  See more
                </Link>
                {/* Excess  */}
                <p className='text-paragraph my-6 font-bold'>Excess</p>
                <ul class='space-y-2'>
                  <li class='flex items-start gap-4'>
                    <span class='mt-1 max-h-2.5 min-h-2.5 max-w-2.5 min-w-2.5 rounded-full bg-red-500'></span>
                    <p class='text-small text-sm'>
                      10% Minimum ZMW1,000.00 For Own Damage And TPPD Claims Each And Every Loss
                    </p>
                  </li>
                  <li class='flex items-start gap-4'>
                    <span class='mt-1 max-h-2.5 min-h-2.5 max-w-2.5 min-w-2.5 rounded-full bg-red-500'></span>
                    <p class='text-small text-sm'>
                      15% Each And Every Claim ZMW1,000.00 For Theft Claims
                    </p>
                  </li>
                  <li class='flex items-start gap-4'>
                    <span class='mt-1 max-h-2.5 min-h-2.5 max-w-2.5 min-w-2.5 rounded-full bg-red-500'></span>
                    <p class='text-small text-sm'>
                      Double Excess To Apply For Young And Inexperienced Drivers Less Than 2 Years’
                      Experience And 21 Years Old
                    </p>
                  </li>
                  <li class='flex items-start gap-4'>
                    <span class='mt-1 max-h-2.5 min-h-2.5 max-w-2.5 min-w-2.5 rounded-full bg-red-500'></span>
                    <p class='text-small text-sm'>
                      Windscreen Claims And Auto Glass + 10% Contribution
                    </p>
                  </li>
                  <li class='flex items-start gap-4'>
                    <span class='mt-1 max-h-2.5 min-h-2.5 max-w-2.5 min-w-2.5 rounded-full bg-red-500'></span>
                    <p class='text-small text-sm'>
                      20% Minimum ZMW2,000.00 For Dangerous And Reckless Driving
                    </p>
                  </li>
                </ul>
                <Button className={'mt-6 w-full'}>View Policy</Button>
              </div>
            </div>

            {/* market  */}
            <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-8 dark:bg-gray-900'>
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
          </div>
        </div>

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
              <Button className={'sm:w-40'}>Create Order</Button>
              <Button className={'sm:w-40'} variant={'outline'}>
                Cancel
              </Button>
            </div>
          </ModalBody>
        </Modal>
        {/*Cancel request user  */}
        <Modal
          isOpen={requestCancelUserModal}
          onClose={() => setRequestCancelUserModal(false)}
          contentClassName={'md:max-w-[768px] w-full'}
          primaryCloseButton
        >
          <ModalHeader
            title='Cancel Request #1005?'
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
                <p className='text-small my-5 text-sm'>
                  Only you and your staff can see this note.
                </p>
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
        {/*Cancel request stuff  */}
        <Modal
          isOpen={requestCancelStuffModal}
          onClose={() => setRequestCancelStuffModal(false)}
          contentClassName={'md:max-w-[768px] w-full'}
          primaryCloseButton
        >
          <ModalHeader
            title='Cancel Request #1005?'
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
                  <Select>
                    <SelectTrigger className={'mt-2 w-full'}>
                      <div className='flex items-center gap-2'>
                        <span>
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
                        <SelectValue placeholder='Customer Changed or Canceled Request' />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='customer-changed'>Customer Changed Request</SelectItem>
                      <SelectItem value='customer-canceled'>Customer Canceled Request</SelectItem>
                      <SelectItem value='other'>Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='relative'>
                  <Label htmlFor='Stuff Notes' className='text-small !text-sm'>
                    Stuff Notes
                  </Label>
                  <Input
                    id='Stuff Notes'
                    placeholder='Stuff Notes'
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
                <p className='text-small my-5 text-sm'>
                  Only you and your staff can see this note.
                </p>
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
        {/* mark completed  */}
        <Modal
          isOpen={markCompleteModal}
          onClose={() => setMarkCompleteModal(false)}
          contentClassName={'md:max-w-[768px] w-full'}
          primaryCloseButton
        >
          <ModalHeader
            title='Mark Completed'
            className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
          />

          <ModalBody className='space-y-4 px-10'>
            <p className='text-small mb-10 text-sm'>This will mark the request completed</p>
            <div className='flex flex-wrap items-center gap-2'>
              <Button className={'sm:w-40'}>Mark Completed</Button>
              <Button className={'sm:w-40'} variant={'outline'}>
                Cancel
              </Button>
            </div>
          </ModalBody>
        </Modal>
        {/* Cancel Request  */}
        <Modal
          isOpen={rejectRequestModal}
          onClose={() => setRejectRequestModal(false)}
          contentClassName={'md:max-w-[768px] w-full'}
          primaryCloseButton
        >
          <ModalHeader
            title='Reject Request'
            className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
          />

          <ModalBody className='space-y-4 px-10'>
            <p className='text-small mb-10 text-sm'>This will mark the request Rejected </p>
            <div className='flex flex-wrap items-center gap-2'>
              <Button className={'sm:w-40'}>Reject</Button>
              <Button className={'sm:w-40'} variant={'outline'}>
                Cancel
              </Button>
            </div>
          </ModalBody>
        </Modal>
        {/* Accept Request  */}
        <Modal
          isOpen={acceptRequestModal}
          onClose={() => setAcceptRequestModal(false)}
          contentClassName={'md:max-w-[768px] w-full'}
          primaryCloseButton
        >
          <ModalHeader
            title='Accept Request'
            className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
          />

          <ModalBody className='space-y-4 px-10'>
            <p className='text-small mb-10 text-sm'>This will mark the request accepted </p>
            <div className='flex flex-wrap items-center gap-2'>
              <Button className={'sm:w-40'}>Accept</Button>
              <Button className={'sm:w-40'} variant={'outline'}>
                Cancel
              </Button>
            </div>
          </ModalBody>
        </Modal>
        {/* create estimate modal  */}
        <Modal
          isOpen={assignClaimModal}
          onClose={() => setAssignClaimModal(false)}
          contentClassName={'md:max-w-[768px] w-full'}
          primaryCloseButton
        >
          <ModalHeader
            title='Create or Assign Claim'
            className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
          />

          <ModalBody className='space-y-4 px-10'>
            <div>
              <div className='relative mb-4'>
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
                      d='M8.13894 14.3027C11.8147 14.3027 14.7945 11.4209 14.7945 7.86617C14.7945 4.3114 11.8147 1.42969 8.13894 1.42969C4.46318 1.42969 1.4834 4.3114 1.4834 7.86617C1.4834 11.4209 4.46318 14.3027 8.13894 14.3027Z'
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
                  <p className='text-lg font-bold'>CLA-00198-0001</p>
                  <p className='font-normal'>Ahmad Strawberry</p>
                </div>
                <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
              </div>
            </div>
            <div className='mt-10 flex flex-wrap items-center gap-2'>
              <Button className={'sm:w-40'}>Add</Button>
              <Button
                className={'sm:w-40'}
                variant={'outline'}
                onClick={() => setAssignClaimModal(false)}
              >
                Cancel
              </Button>
            </div>
          </ModalBody>
        </Modal>
        {/* upload document modal  */}
        <Modal
          isOpen={udOpen}
          onClose={() => setUDOpen(false)}
          contentClassName={'md:max-w-[768px] w-full'}
          primaryCloseButton
        >
          <ModalHeader
            title='Upload files'
            className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
          />

          <ModalBody className='space-y-4 px-10'>
            <div>
              <div className='flex items-center gap-4'>
                <Checkbox defaultChecked />
                <span>Upload on behalf of client </span>
              </div>
              <p className='my-4'>Upload to: Service Request</p>
              <div className='mb-5'>
                <h3 className='text-heading mb-2 font-bold'>Document Type</h3>
                <Select defaultValue='nationalId'>
                  <SelectTrigger customArrow={<ChevronsUpDown />} className={'!h-[41px] w-full'}>
                    <div className='flex items-center gap-2'>
                      <span>
                        <svg
                          width='21'
                          height='21'
                          viewBox='0 0 21 21'
                          fill='none'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          <path
                            d='M19.3333 8.33333V12.9167C19.3333 17.5 17.5 19.3333 12.9167 19.3333H7.41667C2.83333 19.3333 1 17.5 1 12.9167V7.41667C1 2.83333 2.83333 1 7.41667 1H12'
                            stroke='#CA2026'
                            stroke-width='1.5'
                            stroke-linecap='round'
                            stroke-linejoin='round'
                          />
                          <path
                            d='M19.3333 8.33333H15.6667C12.9167 8.33333 12 7.41667 12 4.66667V1L19.3333 8.33333Z'
                            stroke='#CA2026'
                            stroke-width='1.5'
                            stroke-linecap='round'
                            stroke-linejoin='round'
                          />
                          <path
                            d='M5.58594 11.0859H11.0859'
                            stroke='#CA2026'
                            stroke-width='1.5'
                            stroke-linecap='round'
                            stroke-linejoin='round'
                          />
                          <path
                            d='M5.58594 14.75H9.2526'
                            stroke='#CA2026'
                            stroke-width='1.5'
                            stroke-linecap='round'
                            stroke-linejoin='round'
                          />
                        </svg>
                      </span>
                      <SelectValue placeholder='Select Document Type' />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='nationalId'>National ID</SelectItem>
                    <SelectItem value='estimate'>Estimate</SelectItem>
                    <SelectItem value='invoice'>Invoice</SelectItem>
                    <SelectItem value='other'>Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <h3 className='text-heading mb-2 font-bold'>Description</h3>
                <Input className={'h-[41px]'} />
              </div>
              <div className='mt-5 flex flex-col gap-2'>
                <div className='flex items-center gap-4'>
                  <Checkbox defaultChecked />
                  <span>Visible to client</span>
                </div>
                <div className='flex items-center gap-4'>
                  <Checkbox />
                  <span>Internal use only</span>
                </div>
                <div className='flex items-center gap-4'>
                  <Checkbox />
                  <span>Share with third-party</span>
                </div>
              </div>
              {/* upload image section  */}
              <Input type={'file'} id='brandfiles' hidden />
              <div className='border-primary bg-primary/5 mt-8 rounded-lg border-2 border-dashed px-6 py-10'>
                <Label
                  htmlFor='brandfiles'
                  className='mx-auto flex max-w-sm flex-col items-center justify-center gap-5'
                >
                  <div className='min-h-10 min-w-10'>
                    <Image src={uploadIcon} alt='upload' className='h-10 w-10 object-contain' />
                  </div>
                  <div>
                    <p className='text-paragraph text-center text-sm'>
                      Drag and drop or <span className='text-primary'>browse</span> to choose file{' '}
                      <br />
                      <span className='text-primary underline underline-offset-2'>
                        Add From URL
                      </span>
                    </p>
                  </div>
                </Label>
              </div>
            </div>
            <div className='mt-10 flex flex-wrap items-center justify-center gap-2'>
              <Button className={'sm:w-40'}>Upload</Button>
            </div>
          </ModalBody>
        </Modal>
      </div>
    </>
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
    name: 'Policy Report',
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
    name: 'Driver License',
    description: 'Added by Mark Smith on  25 Sep 2025',
  },
];
