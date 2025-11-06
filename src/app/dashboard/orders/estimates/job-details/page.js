import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronLeft, ChevronRight, Plus, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function EstimateJobDetails() {
  return (
    <div>
      <BasicDashboardHeader title='Job' />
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
          {/* Scope  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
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
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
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
                  <p className={'text-heading text-sm font-semibold'}>Intake date</p>
                  <small className='text-small'>30 April, 2020</small>
                </div>
                <div className='mb-6 w-full'>
                  <p className={'text-heading text-sm font-semibold'}>Arrival Method</p>
                  <small className='text-small'>Pick Up</small>
                </div>
              </div>
              <div className='flex gap-5'>
                <div className='mb-6 w-full'>
                  <p className={'text-heading text-sm font-semibold'}>Findings/Notes </p>
                  <ul className='list-disc pl-5'>
                    <li className='text-small text-sm'>Scratches on left fender</li>
                    <li className='text-small text-sm'>Roof is sagging</li>
                  </ul>
                </div>
                <div className='mb-6 w-full'>
                  <p className={'text-heading text-sm font-semibold'}>Pre-job Inspection</p>
                  <small className='text-primary font-bold underline'>1600I</small>
                </div>
              </div>
            </div>
          </div>
          {/* Work Done & Recommendations  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 pb-0 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Work Done & Recommendations</h6>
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
              <div className='mb-6 w-full lg:w-1/2'>
                <p className={'text-small mb-2 font-bold'}>Recommendations</p>
                <ul className='list-disc pl-5'>
                  <li className='text-small'>Resolve sound on hubs</li>
                  <li className='text-small'>Resolve sound on hubs</li>
                  <li className='text-small'>Resolve sound on hubs</li>
                </ul>
              </div>
            </div>
          </div>
          {/* Completion and Handover */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Completion and Handover</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div className='space-y-6'>
              <div className='flex flex-col gap-5 lg:flex-row'>
                <div className='w-full lg:w-1/2'>
                  <p className={'text-small font-bold'}>Job Outcome</p>
                  <small className='text-small'>Completed</small>
                </div>
                <div className='w-full lg:w-1/2'>
                  <p className={'text-small font-bold'}>Date Completed</p>
                  <small className='text-small'>30 Apr 2025</small>
                </div>
              </div>
              <div className='flex flex-col gap-5 lg:flex-row'>
                <div className='w-full lg:w-1/2'>
                  <p className={'text-small font-bold'}>Return Method</p>
                  <small className='text-small'>Client pick up from office</small>
                </div>
                <div className='w-full lg:w-1/2'>
                  <p className={'text-small font-bold'}>Received by</p>
                  <small className='text-small'>Martin Phiri</small>
                </div>
              </div>
            </div>
          </div>
          {/* Next Service/ Follow up */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 pb-5 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Next Service/ Follow up</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div>
              <div className='flex flex-col gap-5 lg:flex-row'>
                <div className='w-full lg:w-1/2'>
                  <p className={'text-small font-bold'}>Next Service Mileage </p>
                  <small className='text-small'>113,000 KM</small>
                </div>
                <div className='w-full lg:w-1/2'>
                  <p className={'text-small font-bold'}>Next Service Check</p>
                  <small className='text-small'>30 Nov, 2025</small>
                </div>
              </div>
            </div>
          </div>
          {/* Items  */}
          <div className='createDiscountBoxShadow flex w-full flex-col justify-between overflow-x-auto rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex flex-wrap gap-4 items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Items</h6>
              <div className='flex flex-wrap items-center gap-8'>
                <Link href={'#'} className='text-primary'>
                  Add Product
                </Link>
                <Link href={'#'} className='text-primary'>
                  Add Custom Item
                </Link>
              </div>
            </div>
            {/* content  */}
            <Table>
              <TableHeader>
                <TableRow className={'bg-primary/10 hover:bg-primary/10 !rounded-xl'}>
                  <TableHead className='text-left font-semibold'>Product</TableHead>
                  <TableHead className='text-left font-semibold'>Note</TableHead>
                  <TableHead className='text-left font-semibold'>Code</TableHead>
                  <TableHead className='text-left font-semibold'>Qty</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[{}, {}, {}, {}].map((_, index) => (
                  <TableRow key={index}>
                    <TableCell className='text-left'>Tangenda Brake Dsics</TableCell>
                    <TableCell className='text-left'>Front</TableCell>
                    <TableCell className='text-left'>919003-450060</TableCell>
                    <TableCell className='text-left'>1</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {/* Delivery   */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-1 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Delivery </h6>
            </div>
            {/* content  */}
            <div className='w-full overflow-x-auto'>
              {[{}, {}].map((_, index) => (
                <div
                  className='text-small mb-2 flex items-center justify-between gap-7 border-b border-b-[#BEBEBE] py-4'
                  key={index}
                >
                  <span className='text-primary whitespace-nowrap'>D705</span>
                  <span className='whitespace-nowrap'>Pick Up</span>
                  <span className='whitespace-nowrap'>30 Apr, 2025</span>
                  <span className='whitespace-nowrap'>Client office, Kabulonga</span>
                  <span className='whitespace-nowrap'>Martin lungu</span>
                  <span className='whitespace-nowrap'>Completed</span>
                </div>
              ))}
              <p className='text-paragraph mt-3 flex cursor-pointer items-center gap-1 text-sm font-semibold'>
                <Plus size={16} /> Add Delivery
              </p>
            </div>
          </div>
          {/* Documents & Uploads  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-1 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Documents & Uploads</h6>
              <PlusCircle className='text-primary' />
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
              <p className='text-paragraph mt-3 flex cursor-pointer items-center gap-1 text-sm font-semibold'>
                <Plus size={16} /> Add Documents
              </p>
            </div>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* Job  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-7 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Job Information</h6>
            </div>
            {/* content  */}
            <div className='space-y-3'>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Type</span>
                <span className='text-paragraph text-end font-bold'>Service</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Name</span>
                <span className='text-paragraph text-end font-bold'>Tune Up</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Description/Note</span>
                <span className='text-paragraph text-end font-bold'>Vehicle is not mobile</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Estimate</span>
                <span className='text-primary text-end font-bold'>#EST-123</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Order</span>
                <span className='text-primary text-end font-bold'>#ORD-231</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Claim</span>
                <span className='text-primary text-end font-bold'>#CLM-321</span>
              </p>
            </div>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input my-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Vehicle Information</h6>
            </div>
            {/* content  */}
            <div className='space-y-3'>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Vehicle </span>
                <span className='text-paragraph text-end font-bold'>Toyota HIlux ALC1800</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Mileage</span>
                <span className='text-paragraph text-end font-bold'>113,508 KM</span>
              </p>
            </div>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input my-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Customer Information</h6>
            </div>
            {/* content  */}
            <div className='space-y-3'>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Name</span>
                <span className='text-paragraph text-end font-bold'>Perry Fink</span>
              </p>
            </div>
          </div>
          {/* Booking Info  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Booking Info</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div className='space-y-3'>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Date</span>
                <span className='text-paragraph text-end font-bold'>May 30, 2025</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Time</span>
                <span className='text-paragraph text-end font-bold'>09:30 AM</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Pick up required</span>
                <span className='text-paragraph text-end font-bold'>Yes</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Pick up address</span>
                <span className='text-paragraph text-end font-bold'>CFAO Zambia</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Assigned to</span>
                <span className='text-paragraph text-end font-bold'>Martin Glaze</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Drop off</span>
                <span className='text-paragraph text-end font-bold'>Yes - same address</span>
              </p>
              <p className='text-small grid grid-cols-2 gap-5 text-sm'>
                <span className='inline-block min-w-32'>Notes</span>
                <span className='text-paragraph text-end font-bold'>
                  Customer prefers return by 4:30PM
                </span>
              </p>
            </div>
          </div>
          {/* Job owner  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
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
          {/* Notes  */}
          <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-10 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Notes</h6>
              <span className='text-primary'>Edit</span>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>Client Happy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
