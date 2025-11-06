import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronDown, ChevronLeft, ChevronRight, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function JobDetailsContents() {
  return (
    <div>
      <div className='flex flex-wrap items-center justify-between gap-5 rounded-lg border p-2 px-4'>
        <div>
          <h2 className='text-heading text-lg font-bold'>#89YUI</h2>
          <p className='text-small'>November 25, 2024 at 8:59 from orders </p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <div className='mr-10 flex items-center gap-8'>
            <span className='text-small whitespace-nowrap'>Mark as Complete</span>
            <span className='text-small'>Edit</span>
            <span className='text-small'>Duplicate</span>
          </div>
          <Button size='icon' variant={'outline'} className={'size-6'}>
            <ChevronLeft />
          </Button>
          <Button size='icon' className={'size-6'}>
            <ChevronRight />
          </Button>
        </div>
      </div>
      {/* job details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* Vehicle details  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Vehicle Details</h6>
              <Link href={'#'} className='text-primary'>
                View inspection
              </Link>
            </div>
            {/* content  */}
            <div className='flex gap-5'>
              <Image
                src={carImage}
                alt='car image'
                width={100}
                height={70}
                className='bg-primary/10 w-26 rounded-xl p-2'
              />
              <div>
                <h1 className='text-heading text-xl font-bold'>2024 Toyota Hilux</h1>
                <p className='text-paragraph'>ALC 1800</p>
                <p className='text-paragraph text-sm font-medium'>
                  <span className='mr-5'>Mileage</span>
                  <span>23,489 km</span>
                </p>
                <p className='text-paragraph text-sm font-medium'>
                  <span className='mr-5'>Fuel</span>
                  <span>1/2 tank</span>
                </p>
              </div>
            </div>
          </div>
          {/* Scope  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Scopes</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div>
              {[{}, {}, {}].map((_, index) => (
                <div key={index} className='mb-5 flex items-center gap-3'>
                  <Checkbox id={index} defaultChecked />
                  <Label htmlFor={index} className={'text-small'}>
                    Repair Gear box
                  </Label>
                </div>
              ))}
            </div>
          </div>
          {/* Arrival & Intake */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Arrival & Intake</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div>
              <div className='flex gap-5'>
                <div className='mb-6 w-full'>
                  <p className={'text-heading text-sm font-semibold'}>Arrival Method</p>
                  <small className='text-small'>Pick Up</small>
                </div>
                <div className='mb-6 w-full'>
                  <p className={'text-heading text-sm font-semibold'}>Intake date</p>
                  <small className='text-small'>30 April, 2020</small>
                </div>
              </div>
              <div className='mb-6 w-full'>
                <p className={'text-heading text-sm font-semibold'}>Pre-job Inspection</p>
                <small className='text-primary font-bold underline'>1600I</small>
              </div>
            </div>
          </div>
          {/* Job Execution  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Job Execution</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div className='flex flex-col gap-5 md:flex-row'>
              <div className='mb-6 w-full lg:w-1/2'>
                <p className={'text-small mb-3 font-bold'}>Work Done</p>
                {[{}, {}].map((_, index) => (
                  <div key={index} className='mb-2 flex items-center gap-3'>
                    <Checkbox id={index} defaultChecked />
                    <Label htmlFor={index} className={'text-small'}>
                      Brake pads replaced
                    </Label>
                  </div>
                ))}
              </div>
              <div className='w-full lg:w-1/2'>
                <div className='mb-6'>
                  <p className={'text-small font-bold'}>Date Completed</p>
                  <small className='text-small'>30 April, 2020</small>
                </div>
                <div className='mb-6'>
                  <p className={'text-small font-bold'}>Technician</p>
                  <small className='text-small'>Alex Welch</small>
                </div>
              </div>
            </div>
          </div>
          {/* Completion and Handover */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Completion and Handover</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div>
              <div className='flex flex-col gap-5 lg:flex-row'>
                <div className='w-full lg:w-1/2'>
                  <p className={'text-small font-bold'}>Return Method</p>
                  <small className='text-small'>Client pick up from office</small>
                </div>
                <div className='w-full lg:w-1/2'>
                  <p className={'text-small font-bold'}>Job Outcome</p>
                  <small className='text-small'>Completed</small>
                </div>
              </div>
              <div className='my-6'>
                <p className={'text-small font-bold'}>Recommendations</p>
                <p className='text-small text-sm'>
                  Resolve sound on hubs <br />
                  Resolve sound on hubs <br />
                  Resolve sound on hubs <br />
                </p>
              </div>
              <div className='mb-6 flex gap-2'>
                <Checkbox id='checkbox' defaultChecked />
                <Label htmlFor='checkbox' className={'text-small'}>
                  Add next service info
                </Label>
              </div>
              <div className='flex flex-col gap-5 md:flex-row'>
                <div className='w-full'>
                  <Label htmlFor='Next-Service-mileage' className={'mb-3 !text-sm'}>
                    Next Service mileage
                  </Label>
                  <Input id='Next-Service-mileage' defaultValue='23,000Km' />
                </div>
                <div className='w-full'>
                  <Label htmlFor='Next-Service-check' className={'mb-3 !text-sm'}>
                    Next Service Check
                  </Label>
                  <Input id='Next-Service-check' defaultValue='30 April, 2020' />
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
              <p className='text-small'>
                <span className='mr-5'>I6001</span>
                <span>Vehicle Pick up Inspection ALC3418</span>
              </p>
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
            <div className='w-full overflow-x-auto'>
              {[{}, {}].map((_, index) => (
                <div
                  className='text-small mb-2 flex items-center justify-between gap-7'
                  key={index}
                >
                  <span className='whitespace-nowrap'>D705</span>
                  <span className='whitespace-nowrap'>Pick Up</span>
                  <span className='whitespace-nowrap'>30 Apr, 2025</span>
                  <span className='whitespace-nowrap'>Client office, Kabulonga</span>
                  <span className='font-semibold whitespace-nowrap'>Martin lungu</span>
                  <span className='whitespace-nowrap'>Completed</span>
                </div>
              ))}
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
            {[{}, {}, {}].map((_, index) => (
              <div className='text-small mb-2 flex items-center gap-7' key={index}>
                <span>Toyota Air Filter </span>
                <span>93125-904560</span>
              </div>
            ))}
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* request  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Request</h6>
            </div>
            {/* content  */}
            <div>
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
          {/* Delivery Info  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Delivery Info</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div className='space-y-5'>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-32'>Delivery method</span>
                <span className='font-medium'>Pickup: drop off</span>
              </p>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-32'>Date started </span>
                <span className='font-medium'>11 Nov 2024</span>
              </p>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-32'>Date completed </span>
                <span className='font-medium'>11 Nov 2024</span>
              </p>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-32'>Delivery Location </span>
                <span className='font-medium'>23 Milkyway ashrock street Lusaka, ZM </span>
              </p>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-32'>Date Delivered</span>
                <span className='font-medium'>24 Jun 2025</span>
              </p>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-32'>Delivery by </span>
                <span className='font-medium'>Erick Grey</span>
              </p>
            </div>
          </div>
          {/* Job owner  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Job Owner</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div>
              <p className='text-small flex items-center justify-between gap-10 text-sm'>
                <span>Name</span>
                <span className='font-medium'>Peter Touch</span>
              </p>
            </div>
          </div>
          {/* tag  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Tags</h6>
              <p className='text-primary'>Edit</p>
            </div>
            {/* content  */}
            <div>
              <h6 className='text-small mb-5'>No tag</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
