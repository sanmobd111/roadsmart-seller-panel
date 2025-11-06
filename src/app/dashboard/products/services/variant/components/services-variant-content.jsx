'use client';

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
import { CollapsibleTable } from '@/components/ui/collapsible-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { ChevronDown, ChevronsUpDown, GripVertical, Plus, Search } from 'lucide-react';
import Link from 'next/link';

export function ServicesVariantContent() {
  return (
    <div>
      {/* page header  */}
      <div className='mt-6 mb-10 flex flex-wrap items-center justify-between gap-5'>
        {/* left */}
        <div className='space-y-2'>
          <div className='flex items-center gap-2'>
            <h1 className='text-heading text-xl font-bold'>Vehicle Finance</h1>
            <Badge className={cn('border-none bg-green-500 px-3 py-1 text-white')}>Active</Badge>
          </div>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href='#'>Finance</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href='#'>Vehicle Finance</Link>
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
          {/* title, description, category  */}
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
                      stroke-width='1.5'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M17.9774 11.516L16.6024 15.6502C15.4566 19.0968 13.6232 20.0135 10.1766 18.8677L6.0424 17.4927C3.96156 16.8052 2.80656 15.8518 2.47656 14.4585C3.17323 14.9535 4.12656 15.2835 5.36406 15.476L9.66323 16.1543C13.2474 16.7135 14.9066 15.5035 15.4749 11.9193L16.1441 7.62016C16.2541 6.91432 16.2999 6.28182 16.2632 5.72266C18.4541 6.88682 18.9307 8.64682 17.9774 11.516Z'
                      stroke='#D93243'
                      stroke-width='1.5'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                    />
                    <path
                      d='M6.74344 7.40094C7.62433 7.40094 8.33844 6.68683 8.33844 5.80594C8.33844 4.92504 7.62433 4.21094 6.74344 4.21094C5.86254 4.21094 5.14844 4.92504 5.14844 5.80594C5.14844 6.68683 5.86254 7.40094 6.74344 7.40094Z'
                      stroke='#D93243'
                      stroke-width='1.5'
                      stroke-linecap='round'
                      stroke-linejoin='round'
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
          {/* variants  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Variants</h6>
              <Button variant='outline'>
                <Plus />
                <span className='text-paragraph text-sm font-medium'>Add Variant</span>
              </Button>
            </div>
            {/* content  */}
            <div>
              <div className='mb-5'>
                <VariantRow title='Credit Score' variant={['A', 'A', 'A', 'A', 'A', 'A']} />
              </div>
              <div className='border-border/50 flex flex-wrap items-center gap-5 border-t pt-4 lg:justify-end'>
                <div className='flex items-center gap-2'>
                  <Label className={'text-paragraph !text-sm font-medium whitespace-nowrap'}>
                    Billing period
                  </Label>
                  <Select defaultValue='monthly'>
                    <SelectTrigger className={'text-paragraph !text-sm font-medium'}>
                      <SelectValue placeholder='Quarterly' />
                    </SelectTrigger>
                    <SelectContent className={'w-full'}>
                      <SelectItem value='quarterly'>Quarterly</SelectItem>
                      <SelectItem value='monthly'>Monthly</SelectItem>
                      <SelectItem value='yearly'>Yearly</SelectItem>
                      <SelectItem value='one-time'>One-time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4">
                  <Search />
                </div>
                <Select defaultValue='all-location'>
                  <SelectTrigger className={'text-paragraph !text-sm font-medium'}>
                    <SelectValue placeholder='All Location' />
                  </SelectTrigger>
                  <SelectContent className={'w-full'}>
                    <SelectItem value='all-location'>All Location</SelectItem>
                    <SelectItem value='zambia'>Zambia</SelectItem>
                    <SelectItem value='international'>International</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <CollapsibleTable data={quarterlyPricingData} />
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
        </div>
      </div>
    </div>
  );
}

const quarterlyPricingData = {
  columns: [
    { key: 'variant', label: 'Variant', type: 'text' },
    { key: 'q1Price', label: 'Q1 Price', type: 'input' },
    { key: 'q2Price', label: 'Q2 Price', type: 'input' },
    { key: 'q3Price', label: 'Q3 Price', type: 'input' },
    { key: 'q4Price', label: 'Q4 Price', type: 'input' },
  ],
  rows: [
    {
      id: 'a',
      variant: 'A',
      q1Price: '5%',
      q2Price: '6%',
      q3Price: '3%',
      q4Price: '2%',
      hasCheckbox: true,
      // variantCount: 3,
      children: [
        // {
        //   id: "under-1500cc",
        //   variant: "<1500cc",
        //   q1Price: "ZMW 500",
        //   q2Price: "ZMW 250",
        //   q3Price: "ZMW 180",
        //   q4Price: "ZMW 400",
        //   hasCheckbox: true,
        // }
      ],
    },
    {
      id: 'b',
      variant: 'B',
      q1Price: 'ZMW 150-500',
      q2Price: 'ZMW 150-500',
      q3Price: 'ZMW 150-500',
      q4Price: 'ZMW 150-500',
      hasCheckbox: true,
    },
    {
      id: 'c',
      variant: 'C',
      q1Price: 'ZMW 150-500',
      q2Price: 'ZMW 150-500',
      q3Price: 'ZMW 150-500',
      q4Price: 'ZMW 150-500',
      hasCheckbox: true,
    },
    {
      id: 'd',
      variant: 'D',
      q1Price: 'ZMW 150-500',
      q2Price: 'ZMW 150-500',
      q3Price: 'ZMW 150-500',
      q4Price: 'ZMW 150-500',
      hasCheckbox: true,
    },
    {
      id: 'e',
      variant: 'E',
      q1Price: 'ZMW 150-500',
      q2Price: 'ZMW 150-500',
      q3Price: 'ZMW 150-500',
      q4Price: 'ZMW 150-500',
      hasCheckbox: true,
    },
  ],
};

export function VariantRow({ title = 'Title', variant = ['A'] }) {
  return (
    <div>
      <h3 className='text-heading ml-6 font-bold'>{title}</h3>
      <div className='my-2 flex gap-2'>
        <GripVertical className='text-muted-foreground mt-2.5 size-6 min-w-6 cursor-grab' />
        <div className='my-2 flex flex-wrap items-center gap-2'>
          {variant.map((item, index) => (
            <Badge
              key={index}
              className={
                'text-heading rounded-full bg-neutral-300 px-5 py-1 text-base select-none dark:bg-neutral-700'
              }
            >
              {item}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
