'use client';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker, TimePicker } from '@/components/ui/date-inputs';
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
import { ChevronsUpDown, Search } from 'lucide-react';
import React from 'react';

export function CreateDiscountForm() {
  const [date, setDate] = React.useState(null);
  const [time, setTime] = React.useState(null);
  const [discountMethod, setDiscountMethod] = React.useState('dc');
  return (
    <form className='w-full space-y-11 lg:w-[821px]'>
      {/* amount off discount */}
      <div className='createDiscountBoxShadow card-box w-full'>
        {/* head  */}
        <div className='flex flex-wrap items-center justify-between gap-5'>
          <h6 className='text-paragraph text-base font-semibold'>Amount Off Discount</h6>
          <p className='text-small'>Product Discount</p>
        </div>
        {/* content  */}
        <div>
          <h6 className='text-heading mt-5 border-b border-[#BEBEBE] pb-2.5 text-base font-bold dark:border-[#707070]'>
            Method
          </h6>
          <RadioGroup
            defaultValue='dc'
            className={'mt-5 mb-11 flex flex-wrap items-center gap-6 sm:gap-16'}
            onValueChange={setDiscountMethod}
          >
            <div className='flex items-center space-x-2'>
              <RadioGroupItem value='dc' id='r1' />
              <Label htmlFor='r1' className={'text-small text-sm capitalize'}>
                Discount Code
              </Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem value='ad' id='r2' />
              <Label htmlFor='r2' className={'text-small text-sm capitalize'}>
                Automatic Discount
              </Label>
            </div>
          </RadioGroup>
          {discountMethod === 'dc' && (
            <div>
              <Label htmlFor='discountCode' className={'text-small mb-3.5 text-sm capitalize'}>
                Discount Code
              </Label>
              <Input id='discountCode' />
            </div>
          )}
          {discountMethod === 'ad' && (
            <div>
              <Label htmlFor='discountTitle' className={'text-small mb-3.5 text-sm capitalize'}>
                Title
              </Label>
              <Input id='discountTitle' />
            </div>
          )}
        </div>
      </div>
      {/* Discount value */}
      <div className='createDiscountBoxShadow card-box w-full'>
        {/* head  */}
        <div className='mb-5 flex items-center justify-between'>
          <h6 className='text-paragraph text-lg font-semibold'>Discount value</h6>
        </div>
        {/* content  */}
        <div>
          <div className='flex flex-col items-center justify-between gap-2.5 sm:flex-row'>
            <Select defaultValue='Percentage'>
              <SelectTrigger
                customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                className={'text-paragraph !h-14 w-full py-4 font-medium sm:w-1/2 2xl:pl-16'}
              >
                <SelectValue placeholder='Percentage' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Percentage'>Percentage</SelectItem>
                <SelectItem value='Amount'>Amount</SelectItem>
              </SelectContent>
            </Select>
            <div className='relative w-full sm:w-1/2'>
              <Input className={'!h-14 pr-[40px]'} />
              <span className='text-small absolute top-[14px] right-[14px] text-lg font-extrabold'>
                %
              </span>
            </div>
          </div>
          <div>
            <Label htmlFor={'appliesTo'} className='text-small mt-[25px] mb-[15px]'>
              Applies To
            </Label>
            <Select defaultValue='lorem-ipsum'>
              <SelectTrigger
                customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                className={'text-paragraph !h-14 w-full py-4 pl-16 font-medium'}
              >
                <SelectValue placeholder='Lorem Ipsum' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='lorem-ipsum'>Lorem Ipsum</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='relative mt-[25px]'>
            <Search className='absolute top-3 left-4 h-4 w-4 text-gray-500' />
            <Input
              type='text'
              placeholder='Search'
              className='w-full rounded-xl py-4.5 pr-9 pl-10'
            />
            <span className='absolute top-px right-3.5 h-6 w-6 rounded-md p-1 dark:brightness-80'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='28'
                height='28'
                viewBox='0 0 28 28'
                fill='none'
              >
                <rect width='28' height='28' rx='7.33' fill='#FCF2F2' />
                <path
                  d='M19.1656 11.5434H16.0656C15.849 11.5434 15.6768 11.3712 15.6768 11.1545C15.6768 10.9378 15.849 10.7656 16.0656 10.7656H19.1656C19.3823 10.7656 19.5545 10.9378 19.5545 11.1545C19.5545 11.3712 19.3823 11.5434 19.1656 11.5434Z'
                  fill='#CA2026'
                />
                <path
                  d='M10.8979 11.5434H8.83127C8.61461 11.5434 8.44238 11.3712 8.44238 11.1545C8.44238 10.9378 8.61461 10.7656 8.83127 10.7656H10.8979C11.1146 10.7656 11.2868 10.9378 11.2868 11.1545C11.2868 11.3712 11.109 11.5434 10.8979 11.5434Z'
                  fill='#CA2026'
                />
                <path
                  d='M12.965 13.3498C14.1769 13.3498 15.1594 12.3673 15.1594 11.1554C15.1594 9.94342 14.1769 8.96094 12.965 8.96094C11.753 8.96094 10.7705 9.94342 10.7705 11.1554C10.7705 12.3673 11.753 13.3498 12.965 13.3498Z'
                  fill='#CA2026'
                />
                <path
                  d='M19.1684 17.2309H17.1018C16.8851 17.2309 16.7129 17.0587 16.7129 16.842C16.7129 16.6253 16.8851 16.4531 17.1018 16.4531H19.1684C19.3851 16.4531 19.5573 16.6253 19.5573 16.842C19.5573 17.0587 19.3851 17.2309 19.1684 17.2309Z'
                  fill='#CA2026'
                />
                <path
                  d='M11.9313 17.2309H8.83127C8.61461 17.2309 8.44238 17.0587 8.44238 16.842C8.44238 16.6253 8.61461 16.4531 8.83127 16.4531H11.9313C12.1479 16.4531 12.3202 16.6253 12.3202 16.842C12.3202 17.0587 12.1424 17.2309 11.9313 17.2309Z'
                  fill='#CA2026'
                />
                <path
                  d='M15.0323 19.0373C16.2443 19.0373 17.2268 18.0548 17.2268 16.8429C17.2268 15.6309 16.2443 14.6484 15.0323 14.6484C13.8204 14.6484 12.8379 15.6309 12.8379 16.8429C12.8379 18.0548 13.8204 19.0373 15.0323 19.0373Z'
                  fill='#CA2026'
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
      {/* Minimum Purchase Requirements  */}
      <div className='createDiscountBoxShadow card-box w-full'>
        {/* head  */}
        <div className='mb-5 flex items-center justify-between'>
          <h6 className='text-paragraph text-lg font-semibold'>Minimum Purchase Requirements</h6>
        </div>
        {/* content  */}
        <div>
          <RadioGroup defaultValue='le1' className='space-y-4'>
            <div className='flex items-center gap-5'>
              <RadioGroupItem value='le1' id='le1' />
              <Label htmlFor='le1' className='text-paragraph cursor-pointer font-semibold'>
                Lorem Ipsum
              </Label>
            </div>
            <div className='flex items-center gap-5'>
              <RadioGroupItem value='le2' id='le2' />
              <Label htmlFor='le2' className='text-paragraph cursor-pointer font-semibold'>
                Lorem Ipsum
              </Label>
            </div>
          </RadioGroup>
        </div>
      </div>
      {/* Eligibility  */}
      <div className='createDiscountBoxShadow card-box w-full'>
        {/* head  */}
        <div className='mb-5 flex flex-col gap-2'>
          <h6 className='text-paragraph text-lg font-semibold'>Eligibility</h6>
          <small className='text-paragraph'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </small>
        </div>
        {/* content  */}
        <div>
          <RadioGroup defaultValue='le1' className='space-y-4'>
            <div className='flex items-center gap-5'>
              <RadioGroupItem value='le1' id='le1' />
              <Label htmlFor='le1' className='text-paragraph cursor-pointer font-semibold'>
                Lorem Ipsum
              </Label>
            </div>
            <div className='flex items-center gap-5'>
              <RadioGroupItem value='le2' id='le2' />
              <Label htmlFor='le2' className='text-paragraph cursor-pointer font-semibold'>
                Lorem Ipsum
              </Label>
            </div>
          </RadioGroup>
        </div>
      </div>
      {/* Maximum Discount Uses */}
      <div className='createDiscountBoxShadow card-box w-full'>
        <h6 className='text-paragraph text-lg font-semibold'>Maximum Discount Uses</h6>
        <div>
          {[{}, {}].map((item, index) => (
            <div key={index} className='mt-5 flex items-center'>
              <Checkbox
                id={`cchheecckk${index}`}
                iconClass={'size-3'}
                className={'size-3 rounded-[3px]'}
              />
              <Label htmlFor={`cchheecckk${index}`} className='text-small ml-3 !text-sm'>
                Lorem Ipsum
              </Label>
            </div>
          ))}
        </div>
      </div>
      {/* Combinations  */}
      <div className='createDiscountBoxShadow card-box w-full'>
        {/* head  */}
        <div className='mb-5 flex flex-col gap-2'>
          <h6 className='text-paragraph text-lg font-semibold'>Combinations</h6>
          <small className='text-paragraph'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </small>
        </div>
        {/* content  */}
        <div>
          {[{}, {}].map((item, index) => (
            <div key={index} className='mt-5 flex items-center'>
              <Checkbox
                id={`checkcombinations${index}`}
                iconClass={'size-3'}
                className={'size-3 rounded-[3px]'}
              />
              <Label htmlFor={`checkcombinations${index}`} className='text-small ml-3 !text-sm'>
                Lorem Ipsum
              </Label>
            </div>
          ))}
        </div>
      </div>
      {/* Active Dates  */}
      <div className='createDiscountBoxShadow card-box w-full'>
        {/* head  */}
        <div className='mb-5 flex flex-col gap-2'>
          <h6 className='text-paragraph text-lg font-semibold'>Active Dates</h6>
        </div>
        {/* content  */}
        <div>
          {/* date */}
          <div className='flex flex-col gap-6 sm:flex-row'>
            <div className='w-full sm:w-1/2'>
              <Label htmlFor='startDate' className='text-small mb-3.5 !text-sm capitalize'>
                Start Date
              </Label>
              <DatePicker
                id='startDate'
                placeholder='Select a date'
                onChange={setDate}
                buttonClassName={'w-full'}
              />
            </div>
            <div className='w-full sm:w-1/2'>
              <Label htmlFor='startTime' className='text-small mb-3.5 !text-sm capitalize'>
                Start Time (CAT)
              </Label>
              <TimePicker
                placeholder='Select a time'
                onChange={setTime}
                buttonClassName={'w-full'}
              />
            </div>
          </div>
          <div className='mt-5 flex items-center'>
            <Checkbox
              id={`checkActiveDates`}
              iconClass={'size-3'}
              className={'size-3 rounded-[3px]'}
            />
            <Label htmlFor={`checkActiveDates`} className='text-small ml-3 !text-sm'>
              Set End Date
            </Label>
          </div>
        </div>
      </div>
      {/* buttons  */}
      <div className='flex flex-wrap gap-5'>
        <Button className={'w-[169px]'}>Save</Button>
        <Button className={'w-[169px]'} variant={'outline'}>
          Discard
        </Button>
      </div>
    </form>
  );
}
