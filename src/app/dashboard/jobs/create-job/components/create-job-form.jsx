import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ChevronDown, ChevronsUpDown, PlusCircle, Search } from 'lucide-react';
import Image from 'next/image';

export function CreateJobForm() {
  return (
    <div>
      {/* controls  */}
      <div className='flex flex-wrap items-center gap-3 sm:justify-end'>
        <Button className={'sm:w-40'}>Save</Button>
        <Button className={'sm:w-40'} variant={'outline'}>
          Discard
        </Button>
      </div>
      {/* form  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* job type, title and description  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
                  specifications and require replacement 2. Window Washer - Window washer level is
                  below minimum and requires top up 3. Combination Switch - Internal contacts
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
        <div className='w-full space-y-11 xl:w-[30%]'>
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
                      <h6 className='text-heading font-bold'>Tune up - scheduled maintenance </h6>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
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
    </div>
  );
}
