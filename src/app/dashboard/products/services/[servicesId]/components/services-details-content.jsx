'use client';

import carImage from '@/assets/images/carImage.svg';
import { Badge } from '@/components/ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronsUpDown, HelpCircle, Plus, Search, Trash2Icon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { BulkModal } from './bulk-modal';

export function ServicesDetailsContent() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [eligibilityModel, setEligibilityModel] = React.useState(false);
  const [variantEditModal, setVariantEditModal] = React.useState(false);
  const [createThisVariant, setCreateThisVariant] = React.useState(false);
  const [coverages, setCoverages] = React.useState([
    { id: '1', name: 'Accidental Damage ' },
    { id: '2', name: 'Third Party Liability' },
    { id: '3', name: 'Fire and Theft ' },
  ]);

  return (
    <div>
      {/* page header  */}
      <div className='mt-6 mb-10 flex flex-wrap items-center justify-between gap-5'>
        {/* left */}
        <div className='space-y-2'>
          <div className='flex items-center gap-2'>
            <h1 className='text-heading text-xl font-bold'>Tune up-Scheduled</h1>
            <Badge className={cn('border-none bg-green-500 px-3 py-1 text-white')}>Active</Badge>
          </div>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href='#'>Repairs</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href='#'>General repairs</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        {/* right  */}
        <div className='flex flex-wrap items-center gap-2'>
          <Button variant='ghost' size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
            Create Offer
          </Button>
          <Button variant='outline' size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
            Duplicate
          </Button>
          <Button variant='outline' size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
            Preview
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger className='!border-none'>
              <Button size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
                Share
                <ChevronDown className='ml-2 h-4 w-4' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Facebook</DropdownMenuItem>
              <DropdownMenuItem>Twitter</DropdownMenuItem>
              <DropdownMenuItem>LinkedIn</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className='flex flex-col gap-10 lg:flex-row'>
        {/* left side form input */}
        <div className='flex-1 space-y-11'>
          {/* title, description, media, category  */}
          <div className='createDiscountBoxShadow card-box w-full space-y-6'>
            {/* title  */}
            <div className='relative'>
              <Label
                htmlFor='title'
                className='text-paragraph mb-3.5 !text-base font-medium capitalize'
              >
                Title
              </Label>
              <Input
                id='title'
                type='text'
                defaultValue='Tune up'
                className='text-heading h-[51px] pl-10 !text-base font-bold'
              />
              <span className='absolute bottom-[15px] left-[13px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='18'
                  height='21'
                  viewBox='0 0 18 21'
                  fill='none'
                >
                  <path
                    d='M16.5833 5.62V14.7133C16.5833 16.1067 16.455 17.0967 16.125 17.8025C16.125 17.8117 16.1158 17.83 16.1066 17.8392C15.905 18.0958 15.6392 18.2242 15.3275 18.2242C14.8417 18.2242 14.255 17.9033 13.6225 17.225C12.8709 16.4183 11.7158 16.4825 11.0558 17.3625L10.13 18.5908C9.76335 19.0858 9.2775 19.3333 8.79167 19.3333C8.30583 19.3333 7.81998 19.0858 7.45331 18.5908L6.51835 17.3533C5.86752 16.4825 4.72166 16.4183 3.96999 17.2158L3.96082 17.225C2.92498 18.3342 2.00835 18.4992 1.47668 17.8392C1.46752 17.83 1.45833 17.8117 1.45833 17.8025C1.12833 17.0967 1 16.1067 1 14.7133V5.62C1 4.22667 1.12833 3.23666 1.45833 2.53083C1.45833 2.52166 1.45835 2.5125 1.47668 2.50333C1.99918 1.83417 2.92498 1.99917 3.96082 3.10833L3.96999 3.1175C4.72166 3.915 5.86752 3.85083 6.51835 2.98L7.45331 1.7425C7.81998 1.2475 8.30583 1 8.79167 1C9.2775 1 9.76335 1.2475 10.13 1.7425L11.0558 2.97083C11.7158 3.85083 12.8709 3.915 13.6225 3.10833C14.255 2.43 14.8417 2.10917 15.3275 2.10917C15.6392 2.10917 15.905 2.24667 16.1066 2.50333C16.125 2.5125 16.125 2.52166 16.125 2.53083C16.455 3.23666 16.5833 4.22667 16.5833 5.62Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58398 8.5625H12.9173'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58398 11.7715H11.084'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            {/* description  */}
            <div className='relative'>
              <Label
                htmlFor='Description'
                className='text-paragraph mb-3.5 !text-base font-medium capitalize'
              >
                Description
              </Label>
              <Textarea
                id='Description'
                type='text'
                defaultValue='Replacement of spark plugs, air filter, air con filter for petrol engines'
                className='text-small h-[120px] pt-4 pl-10 !text-sm'
              ></Textarea>
            </div>
            {/* category  */}
            <div>
              <div className='relative'>
                <Label
                  htmlFor='Category'
                  className='text-paragraph mb-3.5 !text-base font-medium capitalize'
                >
                  Category
                </Label>
                <Select defaultValue='mandatory'>
                  <SelectTrigger
                    defaultValue='repair'
                    customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                    className='text-heading !h-[51px] w-full !pl-10 !text-base font-semibold'
                  >
                    <SelectValue placeholder='Repair' />
                  </SelectTrigger>
                  <SelectContent className={'w-full'}>
                    <SelectItem value='repair'>Repair</SelectItem>
                    <SelectItem value='change-of-details'>Change of Details</SelectItem>
                    <SelectItem value='change-of-ownership'>Change of Ownership</SelectItem>
                    <SelectItem value='change-of-vehicle'>Change of Vehicle</SelectItem>
                  </SelectContent>
                </Select>
                <span className='relative bottom-9 left-3'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='20'
                    height='21'
                    viewBox='0 0 20 21'
                    fill='none'
                  >
                    <path
                      d='M16.2656 5.72275C16.3023 6.28192 16.2565 6.91442 16.1465 7.62025L15.4773 11.9194C14.909 15.5036 13.2498 16.7136 9.66564 16.1544L5.36648 15.4761C4.12898 15.2836 3.17564 14.9536 2.47898 14.4586C1.14981 13.5328 0.76481 12.0111 1.13148 9.66442L1.80981 5.36525C2.37814 1.78109 4.03731 0.571086 7.62148 1.13025L11.9206 1.80859C14.799 2.25775 16.1465 3.43109 16.2656 5.72275Z'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M17.9774 11.516L16.6024 15.6502C15.4566 19.0968 13.6232 20.0135 10.1766 18.8677L6.0424 17.4927C3.96156 16.8052 2.80656 15.8518 2.47656 14.4585C3.17323 14.9535 4.12656 15.2835 5.36406 15.476L9.66323 16.1543C13.2474 16.7135 14.9066 15.5035 15.4749 11.9193L16.1441 7.62016C16.2541 6.91432 16.2999 6.28182 16.2632 5.72266C18.4541 6.88682 18.9307 8.64682 17.9774 11.516Z'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M6.74344 7.40094C7.62433 7.40094 8.33844 6.68683 8.33844 5.80594C8.33844 4.92504 7.62433 4.21094 6.74344 4.21094C5.86254 4.21094 5.14844 4.92504 5.14844 5.80594C5.14844 6.68683 5.86254 7.40094 6.74344 7.40094Z'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </div>
              <p className='text-small mt-3 text-xs'>
                Determines tax rates and adds metafields to improve search, filters, and
                cross-channel sales
              </p>
            </div>
          </div>
          {/* items */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='border-border/50 mb-5 flex items-center justify-between border-b pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Items</h6>
            </div>
            {/* content  */}
            <div className='w-full overflow-x-auto'>
              <div className='mx-auto w-full overflow-x-auto'>
                {[{}, {}, {}].map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      'dark:border-input grid grid-cols-7 gap-11 border-[#BEBEBE] py-3',
                      'min-w-[570px] lg:min-w-[370px] xl:min-w-auto',
                    )}
                  >
                    <div className='text-paragraph col-span-2 self-center font-medium whitespace-nowrap'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Item</p>}
                      <Select defaultValue='Spark-Plugs'>
                        <SelectTrigger className='text-paragraph !h-[45px] w-full min-w-fit !text-sm font-medium'>
                          <SelectValue placeholder='Spark-Plugs' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          <SelectItem value='Spark-Plugs'>Spark Plugs</SelectItem>
                          <SelectItem value='Brake-Pads'>Brake Pads</SelectItem>
                          <SelectItem value='Brake-Fluid'>Brake Fluid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='text-paragraph col-span-2 self-center justify-self-center font-medium whitespace-nowrap'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Quantity</p>}
                      <Input
                        defaultValue={12}
                        className={'text-paragraph !h-[45px] min-w-fit text-center text-sm'}
                      />
                    </div>
                    <div className='text-paragraph col-span-2 self-center justify-self-center font-medium whitespace-nowrap'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Amount</p>}
                      <Input
                        defaultValue={1002}
                        className={'text-paragraph !h-[45px] min-w-fit text-center text-sm'}
                      />
                    </div>
                    <Button
                      variant={'ghost'}
                      size={'sm'}
                      className={cn('col-span-1 max-w-fit self-center', index === 0 && 'mt-5')}
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16'
                        height='16'
                        viewBox='0 0 16 16'
                        fill='none'
                      >
                        <path
                          d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M5.66602 3.31398L5.81268 2.44065C5.91935 1.80732 5.99935 1.33398 7.12602 1.33398H8.87268C9.99935 1.33398 10.086 1.83398 10.186 2.44732L10.3327 3.31398'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M6.88672 11H9.10672'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M6.33398 8.33398H9.66732'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </Button>
                  </div>
                ))}
                <div className='mt-4'>
                  <Label className={'text-small mb-2.5 !text-base'}>Package Discount</Label>
                  <Select defaultValue='35%-off'>
                    <SelectTrigger className='text-small !h-[45px] w-[220px] !text-sm'>
                      <SelectValue placeholder='Spark-Plugs' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='35%-off'>35% off</SelectItem>
                      <SelectItem value='50%-off'>50% off</SelectItem>
                      <SelectItem value='75%-off'>75% off</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
          {/* Coverages  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='mb-5 flex items-center justify-between pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Coverages </h6>
            </div>
            {/* content  */}
            <div className='w-full overflow-x-auto'>
              <div className='mx-auto w-full overflow-x-auto'>
                {coverages.map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      'dark:border-input flex items-center justify-between gap-5 border-[#BEBEBE]',
                      'min-w-[340px] md:min-w-auto',
                      index === 0 ? 'border-y' : 'border-b',
                    )}
                  >
                    <p
                      className='text-heading font-medium'
                      onDoubleClick={(e) => e.target.setAttribute('contentEditable', true)}
                    >
                      {item.name}
                    </p>
                    <div className='flex items-center gap-2'>
                      <Select defaultValue='included'>
                        <SelectTrigger className='text-paragraph !h-[45px] max-w-fit border-0 bg-transparent !text-sm font-medium shadow-none dark:bg-transparent'>
                          <SelectValue placeholder='included' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          <SelectItem value='included'>Included</SelectItem>
                          <SelectItem value='not-included'>Not Included</SelectItem>
                          <SelectItem value='optional'>Optional</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        onClick={() => setCoverages(coverages.filter((_, i) => i !== index))}
                        variant={'ghost'}
                        size={'sm'}
                        className={cn()}
                      >
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='16'
                          height='16'
                          viewBox='0 0 16 16'
                          fill='none'
                        >
                          <path
                            d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M5.66602 3.31398L5.81268 2.44065C5.91935 1.80732 5.99935 1.33398 7.12602 1.33398H8.87268C9.99935 1.33398 10.086 1.83398 10.186 2.44732L10.3327 3.31398'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M6.88672 11H9.10672'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M6.33398 8.33398H9.66732'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </Button>{' '}
                    </div>
                  </div>
                ))}
                {/* add Coverages  */}
                <p
                  className='mt-5 flex cursor-pointer items-center gap-1'
                  onClick={() => setModalOpen(true)}
                >
                  <Plus size={16} className='text-small' />
                  <small className='text-paragraph font-medium'>Add coverage</small>
                </p>
              </div>
            </div>
          </div>
          {/* Excess  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='border-border/50 mb-5 flex items-center justify-between border-b pb-1.5'>
              <h6 className='text-heading text-xl font-bold'>Excess</h6>
            </div>
            {/* content  */}
            <div className='w-full overflow-x-auto'>
              <div className='mx-auto overflow-x-auto sm:w-full'>
                {[{}, {}].map((excess, index) => (
                  <div key={index} className='mb-4 flex items-center justify-between gap-5'>
                    {/* excess property and value  */}
                    <div className='grow'>
                      <Select>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                          className='text-paragraph !h-[45px] w-full !text-sm font-medium'
                        >
                          <SelectValue placeholder='10% per Claim' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          <SelectItem value='10%-per-claim'>10% per Claim</SelectItem>
                          <SelectItem value='20%-per-claim'>20% per Claim</SelectItem>
                          <SelectItem value='30%-per-claim'>30% per Claim</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {/* delete button  */}
                    <div className={cn('flex items-center gap-2')}>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16'
                        height='16'
                        viewBox='0 0 16 16'
                        fill='none'
                      >
                        <path
                          d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M5.66406 3.31398L5.81073 2.44065C5.9174 1.80732 5.9974 1.33398 7.12406 1.33398H8.87073C9.9974 1.33398 10.0841 1.83398 10.1841 2.44732L10.3307 3.31398'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M6.88672 11H9.10672'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M6.33594 8.33398H9.66927'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Eligibility   */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='border-border/50 mb-5 flex items-center justify-between border-b pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Eligibility </h6>
              <span
                onClick={() => setEligibilityModel(true)}
                className='text-primary cursor-pointer text-sm'
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <div>
              <p className='text-small text-sm'>Private vehicles </p>
            </div>
          </div>
          {/* Pricing  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='border-border/50 mb-5 flex items-center justify-between border-b pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Pricing</h6>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'ghost'}
                    size={'sm'}
                    className='flex items-center gap-1 !rounded-full bg-gray-100 px-5 !text-xs dark:bg-neutral-900 dark:hover:bg-neutral-900'
                  >
                    <span className='dark:invert'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='14'
                        height='14'
                        viewBox='0 0 16 16'
                        fill='none'
                      >
                        <path
                          d='M11.0207 8.00873L15.0207 8.02145M5.03666 2.98968L1.03668 2.97697M3.00488 12.9833L1.00489 12.9769M1.02079 7.97694L7.02076 7.99602M15.0366 3.02147L9.03664 3.0024M15.0048 13.0214L7.00486 12.996M11.0271 6.00874L11.0144 10.0087M5.04302 0.989693L5.0303 4.98967M3.01124 10.9833L2.99852 14.9833'
                          stroke='black'
                          strokeLinecap='round'
                        />
                      </svg>
                    </span>
                    <span>See Pricing options</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className='border-0 p-4 sm:w-[450px] sm:p-10' align='end'>
                  <p className='text-paragraph mb-6 text-sm'>
                    Enable the items below that you&apos;d like to show as an option when listing an
                    item.
                  </p>

                  <div className='space-y-8'>
                    {/* Immediate Payment Option */}
                    <div className='flex items-center justify-between space-y-2'>
                      <div className=''>
                        <h3 className='text-heading mb-3 text-base font-bold'>Immediate payment</h3>
                        <p className='text-paragraph text-sm'>
                          Require immediate payment for Request For Service purchases
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    {/* Short Period Rates Option */}
                    <div className='flex items-center justify-between space-y-2'>
                      <div className=''>
                        <h3 className='text-heading mb-3 text-base font-bold'>
                          Short Period Rates
                        </h3>
                        <p className='text-paragraph text-sm'>
                          Require immediate payment for Request For Service purchases
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            {/* content  */}
            <div className='space-y-6'>
              {/* Format Section */}
              <div className='space-y-2'>
                <Label htmlFor='format' className='text-small !text-sm font-medium'>
                  Format
                </Label>
                <Select defaultValue='request-for-service'>
                  <SelectTrigger className='w-full'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='request-for-service'>Request-For-Service</SelectItem>
                    <SelectItem value='fixed-price'>Fixed Price</SelectItem>
                    <SelectItem value='hourly-rate'>Hourly Rate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price and Discount Section */}
              <div className='grid grid-cols-2 gap-4'>
                <div className='space-y-2'>
                  <Label htmlFor='price' className='text-small !text-sm font-medium'>
                    Price
                  </Label>
                  <Input id='price' defaultValue='ZMW' />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='discount' className='text-small !text-sm font-medium'>
                    Discount
                  </Label>
                  <Select defaultValue='38-off'>
                    <SelectTrigger className={'w-full'}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='38-off'>38% Off</SelectItem>
                      <SelectItem value='25-off'>25% Off</SelectItem>
                      <SelectItem value='50-off'>50% Off</SelectItem>
                      <SelectItem value='no-discount'>No Discount</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Short Period Rates Section */}
              <div className='border-blue-200'>
                <div className='pt-6'>
                  <div className='flex items-center justify-between'>
                    <div className='space-y-1'>
                      <div className='text-sm font-medium'>Short Period rates</div>
                      <div className='text-sm text-gray-500'>Apply short Period rates</div>
                    </div>
                    <Switch />
                  </div>

                  {/* Periods Dropdown */}
                  <div className='mt-6 space-y-2'>
                    <Label htmlFor='periods' className='text-small !text-sm font-medium'>
                      Periods
                    </Label>
                    <Select defaultValue='quarterly'>
                      <SelectTrigger className='w-full max-w-xs'>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='quarterly'>Quarterly</SelectItem>
                        <SelectItem value='monthly'>Monthly</SelectItem>
                        <SelectItem value='yearly'>Yearly</SelectItem>
                        <SelectItem value='weekly'>Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Period Rows */}
                  <div className='mt-6 space-y-3'>
                    {[{}, {}].map((row) => (
                      <div key={row.id} className='flex items-center gap-3'>
                        <div className='flex-1'>
                          <Select>
                            <SelectTrigger className={'w-full'}>
                              <SelectValue placeholder='Period' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='q1'>Q1</SelectItem>
                              <SelectItem value='q2'>Q2</SelectItem>
                              <SelectItem value='q3'>Q3</SelectItem>
                              <SelectItem value='q4'>Q4</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Input placeholder='Value' />
                        </div>
                        <Button
                          variant='ghost'
                          size='sm'
                          className='text-red-500 hover:bg-red-50 hover:text-red-700'
                        >
                          <Trash2Icon className='h-4 w-4' />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Variants     */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='border-border/50 mb-5 flex items-center justify-between border-b pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Variants </h6>
              <span
                onClick={() => setVariantEditModal(true)}
                className='text-primary cursor-pointer text-sm'
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <div>
              <p className='text-small text-sm'>+ Add option like Vehicle type </p>
            </div>
          </div>
        </div>
        {/* right side form input  */}
        <div className='w-full space-y-11 lg:w-[440px]'>
          {/* type  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Type</h6>
            </div>
            {/* content  */}
            <div>
              <RadioGroup className={'flex items-center gap-10'}>
                <div className='flex items-center gap-5'>
                  <RadioGroupItem
                    id='Single Item'
                    value='Single Item'
                    className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                  />
                  <Label
                    htmlFor='Single Item'
                    className='text-paragraph cursor-pointer text-base font-medium capitalize'
                  >
                    Single Item
                  </Label>
                </div>
                <div className='flex items-center gap-5'>
                  <RadioGroupItem
                    id='Package'
                    value='Package'
                    className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                  />
                  <Label
                    htmlFor='Package'
                    className='text-paragraph cursor-pointer text-base font-medium capitalize'
                  >
                    Package
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          {/* Markets   */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Markets </h6>
            </div>
            {/* content  */}
            <div className='space-y-5'>
              <div className='flex items-center gap-2'>
                <Checkbox id='international-usa-zambia' />
                <Label
                  htmlFor='international-usa-zambia'
                  className='!text-paragraph !text-base font-medium capitalize'
                >
                  International, United and Zambia
                </Label>
              </div>
              <div className='flex items-center gap-2'>
                <Checkbox id='international' />
                <Label
                  htmlFor='international'
                  className='!text-paragraph !text-base font-medium capitalize'
                >
                  International
                </Label>
              </div>
            </div>
          </div>

          {/* Insights   */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Insights </h6>
            </div>
            {/* content  */}
            <div className='space-y-5'>
              <p className='text-small'>
                Insights will display when the product has had recent sales
              </p>
            </div>
          </div>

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
          {/* other pages link */}
          <div className='flex flex-wrap gap-2'>
            <Button>
              <Link href={'/dashboard/products/services/complete'}>Complete Services</Link>
            </Button>
            <Button>
              <Link href={'/dashboard/products/services/variant'}>Services Variant</Link>
            </Button>
            <Button>
              <Link href={'/dashboard/products/services/recovery'}>Vehicle Recovery</Link>
            </Button>
            <Button>
              <Link href={'/dashboard/products/services/compliance'}>Compliance</Link>
            </Button>
            <Button>
              <Link href={'/dashboard/products/services/insurance'}>Insurance</Link>
            </Button>
            <Button>
              <Link href={'/dashboard/products/services/new-variant'}>New Variant</Link>
            </Button>
          </div>
          {/* bulk edit modal  */}
          <BulkModal />
        </div>
      </div>
      {/* add coverage modal  */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        contentClassName={'w-full sm:!max-w-[640px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Select Coverage'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='relative'>
            <Search className='text-primary absolute top-2.5 left-4 h-4 w-4' />
            <Input
              type='text'
              placeholder='Search'
              className='mb-5 w-full rounded-md py-4.5 pr-9 pl-10'
            />
          </div>
          {[{}, {}, {}].map((item, index) => (
            <div
              key={index}
              className='dark:border-input mb-6 flex items-center gap-5 border-b border-[#BEBEBE] pb-3'
            >
              <Checkbox
                onClick={() =>
                  setCoverages((prev) => {
                    return [...prev, { id: `${index}`, name: `Lorem Ipsum is dummy text` }];
                  })
                }
              />
              <div>
                <Image
                  src={carImage}
                  alt={'car image'}
                  className='bg-primary/10 !w-16 rounded-md object-contain p-2 dark:bg-gray-900'
                />
              </div>
              <h4 className='text-heading font-bold'>Lorem Ipsum is dummy text</h4>
            </div>
          ))}
        </ModalBody>
        <ModalFooter className={'flex items-center justify-center gap-8'}>
          <Button className={'w-full sm:w-1/2'} onClick={() => setModalOpen(false)}>
            Add Coverage
          </Button>
          <Button variant={'ghost'} className={'w-full sm:w-1/2'}>
            Create Coverage
          </Button>
        </ModalFooter>
      </Modal>
      {/* add eligibility modal  */}
      <Modal
        isOpen={eligibilityModel}
        onClose={() => setEligibilityModel(false)}
        contentClassName={'w-full md:!max-w-[768px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Eligibility'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='mt-3 mb-8 flex items-center gap-10'>
            <p className='text-paragraph text-sm'>Vehicles must match</p>
            <RadioGroup className={'flex items-center gap-5'}>
              <div className='flex items-center gap-3'>
                <RadioGroupItem
                  id='new-condition'
                  value='new-condition'
                  className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                />
                <Label
                  htmlFor='new-condition'
                  className='text-paragraph cursor-pointer !text-sm capitalize'
                >
                  New Conditions
                </Label>
              </div>
              <div className='flex items-center gap-3'>
                <RadioGroupItem
                  id='any-condition'
                  value='any-condition'
                  className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                />
                <Label
                  htmlFor='any-condition'
                  className='text-paragraph cursor-pointer !text-sm capitalize'
                >
                  Any Conditions
                </Label>
              </div>
            </RadioGroup>
          </div>
          {[{}, {}, {}].map((item, index) => (
            <div className='mb-6 flex items-center gap-5' key={index}>
              <Select defaultValue='none' key={index} className={'mb-5'}>
                <SelectTrigger
                  className={
                    'dark:border-b-input max-w-32 min-w-32 !rounded-none border-0 border-b border-b-[#BEBEBE] shadow-none'
                  }
                >
                  <SelectValue placeholder='None' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='none'>None</SelectItem>
                  <SelectItem value='excess1'>Excess 1</SelectItem>
                  <SelectItem value='excess2'>Excess 2</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='none' key={index} className={'mb-5'}>
                <SelectTrigger
                  className={
                    'dark:border-b-input max-w-32 min-w-32 !rounded-none border-0 border-b border-b-[#BEBEBE] shadow-none'
                  }
                >
                  <SelectValue placeholder='None' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='none'>None</SelectItem>
                  <SelectItem value='excess1'>Excess 1</SelectItem>
                  <SelectItem value='excess2'>Excess 2</SelectItem>
                </SelectContent>
              </Select>
              <Input />
              <span className='cursor-pointer'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='16'
                  height='16'
                  viewBox='0 0 16 16'
                  fill='none'
                >
                  <path
                    d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.66602 3.31398L5.81268 2.44065C5.91935 1.80732 5.99935 1.33398 7.12602 1.33398H8.87268C9.99935 1.33398 10.086 1.83398 10.186 2.44732L10.3327 3.31398'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.88672 11H9.10672'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.33398 8.33398H9.66732'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          ))}
        </ModalBody>
        <ModalFooter className={'justify-start'}>
          <Button onClick={() => setEligibilityModel(false)} className={'px-10'}>
            save
          </Button>
        </ModalFooter>
      </Modal>
      {/* edit variant modal  */}
      <Modal
        isOpen={variantEditModal}
        onClose={() => setVariantEditModal(false)}
        contentClassName={'w-full md:!max-w-[768px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Medium / Black'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='space-y-6'>
            {/* Create Variant Checkbox */}
            <div className='flex items-center space-x-2'>
              <Checkbox
                id='create-variant'
                onCheckedChange={(value) => setCreateThisVariant(value)}
                checked={createThisVariant}
              />
              <Label htmlFor='create-variant' className='text-base font-medium'>
                Create this variant
              </Label>
            </div>
            {!createThisVariant && (
              <div className='text-small text-sm'>
                This variant will not be created when you save this product.
              </div>
            )}
            {createThisVariant && (
              <div className='space-y-6'>
                {/* Price Section */}
                <div className='space-y-2'>
                  <Label htmlFor='price' className='text-small text-sm font-medium'>
                    Price
                  </Label>
                  <div className='relative'>
                    <span className='text-small absolute top-1/2 left-3 -translate-y-1/2 transform'>
                      $
                    </span>
                    <Input
                      id='price'
                      type='number'
                      defaultValue='0.00'
                      className='max-w-xs pl-8'
                      step='0.01'
                      min='0'
                    />
                  </div>
                </div>
                {/* Cost, Profit, Margin Row */}
                <div className='grid grid-cols-3 gap-4'>
                  <div className='space-y-2'>
                    <div className='flex items-center gap-1'>
                      <Label htmlFor='cost' className='text-small text-sm font-medium'>
                        Cost per item
                      </Label>
                      <HelpCircle className='text-small h-4 w-4' />
                    </div>
                    <div className='relative'>
                      <span className='text-small absolute top-1/2 left-3 -translate-y-1/2 transform'>
                        $
                      </span>
                      <Input
                        id='cost'
                        type='number'
                        defaultValue='0.00'
                        className='pl-8'
                        step='0.01'
                        min='0'
                      />
                    </div>
                  </div>
                  <div className='space-y-2'>
                    <Label className='text-small text-sm font-medium'>Profit</Label>
                    <Input defaultValue='--' />
                  </div>
                  <div className='space-y-2'>
                    <Label className='text-small text-sm font-medium'>Margin</Label>
                    <Input defaultValue='--' />
                  </div>
                </div>
                {/* Inventory Section */}
                <div className='space-y-4'>
                  <h3 className='text-heading text-base font-medium'>Inventory</h3>
                  <div className='grid grid-cols-2 gap-4'>
                    <div className='space-y-2'>
                      <Label htmlFor='sku' className='text-small text-sm font-medium'>
                        SKU (Stock Keeping Unit)
                      </Label>
                      <Input id='sku' />
                    </div>
                    <div className='space-y-2'>
                      <Label htmlFor='barcode' className='text-small text-sm font-medium'>
                        Barcode (ISBN, UPC, GTIN, etc.)
                      </Label>
                      <Input id='barcode' />
                    </div>
                  </div>
                </div>
                {/* Customs Information Section */}
                <div className='space-y-4'>
                  <h3 className='text-heading text-base font-medium'>Customs information</h3>
                  <div className='space-y-2'>
                    <Label htmlFor='hs-code' className='text-small text-sm font-medium'>
                      Harmonized System (HS) code
                    </Label>
                    <div className='relative'>
                      <Search className='text-small absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform' />
                      <Input
                        id='hs-code'
                        placeholder='Search or enter a HS code'
                        className='pl-10'
                      />
                    </div>
                  </div>
                </div>
                {/* Footer Text */}
                <div className='mt-4 border-y py-4'>
                  <p className='text-small text-sm'>
                    Save the product to edit more variant details.
                  </p>
                </div>
              </div>
            )}
          </div>
        </ModalBody>
        <ModalFooter>
          <Button
            variant={'outline'}
            onClick={() => setVariantEditModal(false)}
            className={'px-10'}
          >
            Cancel
          </Button>
          <Button onClick={() => setVariantEditModal(false)} className={'px-10'}>
            Done
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
