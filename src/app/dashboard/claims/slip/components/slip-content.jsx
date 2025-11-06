import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronsUpDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function SlipContent() {
  return (
    <div>
      <div className='flex flex-wrap items-center justify-between gap-5 rounded-lg border p-2 px-4'>
        <div>
          <h2 className='text-heading text-lg font-bold'>LCUZMCAS11</h2>
          <p className='text-small'>June 10, 2024 at 10:45 am form draft requests</p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <Link href={'/slip-printing'} className='text-small cursor-pointer whitespace-nowrap'>
            Print Packing Ship
          </Link>
        </div>
      </div>
      {/* job details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* Fulfilled  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Partially Fulfilled #1004</h6>
              <p className='text-small text-sm'>P. O Box 30537</p>
            </div>
            {/* content  */}
            <div>
              <h6 className='text-heading bg-primary/10 mb-5 rounded-xl px-8 py-5 font-bold'>
                Billy Smith
              </h6>
              {[{}, {}].map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-wrap items-center justify-between gap-5 ${index === 0 ? 'border-t' : 'border-y'} py-5`}
                >
                  <div className='flex items-center gap-5'>
                    <Image
                      src={carImage}
                      alt='car image'
                      width={100}
                      height={70}
                      className='bg-primary/10 h-16 w-20 rounded-xl p-2'
                    />
                    <h1 className='text-heading text-md max-w-96 truncate font-semibold'>
                      2024 Toyota Hilux
                    </h1>
                  </div>
                  <div className='text-heading text-md font-semibold whitespace-nowrap'>0 Kg</div>
                  <div className='text-heading text-md flex h-fit w-32 items-center justify-between rounded-md border px-3 py-1 font-semibold'>
                    <span>1</span> of <span>1</span>
                  </div>
                </div>
              ))}
              <h6 className='text-heading my-4 text-lg font-bold'>Tracking information</h6>
              <div className='mb-4 flex gap-2 self-center sm:col-span-2'>
                <Checkbox id='trackInfo' defaultChecked />
                <Label htmlFor='trackInfo' className={'text-small !text-sm'}>
                  Add Tracking Information
                </Label>
              </div>
              <div className='mt-8'>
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
                  <p className='text-primary'>Add Another Tracking Number</p>
                </div>
              </div>
            </div>
          </div>
          {/* Notify Customer  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Notify Customer of shipment</h6>
            </div>
            {/* content  */}
            <div className='mb-6 flex gap-2'>
              <Checkbox id='checkbox' defaultChecked />
              <Label htmlFor='checkbox' className={'text-small'}>
                Send delivery details to your customer now
              </Label>
            </div>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* Summary  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Summary</h6>
            </div>
            {/* content  */}
            <div className='space-y-5'>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-16'>Address</span>
                <span className='flex-1 text-end font-semibold'>
                  Fulfilling from P. O Box 30537
                </span>
              </p>
              <p className='text-small flex gap-10 text-sm'>
                <span className='inline-block min-w-16'>Items</span>
                <span className='flex-1 text-end font-semibold'>2 of 2 Items</span>
              </p>
              <Button className={'mt-5 w-full py-5'}>Slip</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
