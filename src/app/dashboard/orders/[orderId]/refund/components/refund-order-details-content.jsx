import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import Link from 'next/link';

export function RefundOrderDetailsContent({ orderId }) {
  return (
    <div>
      {/* job details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* Fulfilled  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Fulfilled #1004</h6>
              <p className='text-small text-sm'>P. O Box 30537</p>
            </div>
            {/* content  */}
            <div>
              <h6 className='text-heading bg-primary/10 mb-5 rounded-xl px-8 py-5 font-bold'>
                Billy Smith
              </h6>
              {[{}].map((item, index) => (
                <div
                  key={index}
                  className={`border-border/50 flex flex-wrap items-center justify-between gap-5 ${index === 0 ? 'border-t' : ''} border-b py-5`}
                >
                  <div className='flex items-center gap-5'>
                    <Image
                      src={carImage}
                      alt='car image'
                      width={100}
                      height={70}
                      className='bg-primary/10 h-16 w-20 rounded-xl p-2'
                    />
                    <div>
                      <h1 className='text-heading text-md max-w-96 truncate font-semibold'>
                        2024 Toyota Hilux
                      </h1>
                      <p className='text-small text-sm'>BMW x3 BAG 63</p>
                    </div>
                  </div>
                  <div className='text-heading text-md border-border/50 flex h-fit w-32 items-center justify-between rounded-md border px-3 py-1 font-semibold'>
                    <span>1</span> of <span>1</span>
                  </div>
                  <div className='text-heading text-md font-semibold whitespace-nowrap'>
                    ZK 0.00
                  </div>
                </div>
              ))}
              <p className='text-small mt-3 text-sm'>
                Refunded items wil be removed from the order
              </p>
            </div>
          </div>
          {/* Reason For Refund  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Reason For Refund</h6>
            </div>
            {/* content  */}
            <div className=''>
              <div className='relative'>
                <Label htmlFor='Reason For Refund' className='text-small !text-sm'>
                  Reason For Refund
                </Label>
                <Input
                  id='Reason For Refund'
                  placeholder='Customer Changed or Canceled Request'
                  className={'font-sm border-border/50 my-2 h-[45px] border pl-10 text-base'}
                />
                <span className='absolute top-[35px] left-2.5'>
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
              <p className='text-small !text-xs'>Only you and your staff can see this reason.</p>
            </div>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* Summary  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Summary</h6>
            </div>
            {/* content  */}
            <div className='space-y-4'>
              <p className='text-small text-sm'>No Items Selected</p>
              <p className='text-paragraph text-sm font-semibold'>Amount to collect</p>
              <div className='relative w-full'>
                <Label htmlFor='Manual' className={'text-small mb-2 !text-sm'}>
                  Manual
                </Label>
                <Input
                  id='Manual'
                  className={'text-heading h-[45px] pl-10'}
                  placeholder='Type here'
                />
                <span className='absolute top-[35px] left-[13px]'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='21'
                    height='21'
                    viewBox='0 0 21 21'
                    fill='none'
                  >
                    <path
                      d='M7.11719 12.2981C7.11719 13.4806 8.02469 14.434 9.15219 14.434H11.453C12.4339 14.434 13.2314 13.5998 13.2314 12.5731C13.2314 11.4548 12.7455 11.0606 12.0214 10.804L8.32719 9.52063C7.60302 9.26396 7.11719 8.86979 7.11719 7.75146C7.11719 6.72479 7.91469 5.89062 8.89552 5.89062H11.1964C12.3239 5.89062 13.2314 6.84396 13.2314 8.02646'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M10.1641 4.66406V15.6641'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M10.1667 19.3333C15.2293 19.3333 19.3333 15.2293 19.3333 10.1667C19.3333 5.10406 15.2293 1 10.1667 1C5.10406 1 1 5.10406 1 10.1667C1 15.2293 5.10406 19.3333 10.1667 19.3333Z'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
                <p className='text-small mt-2 text-sm'>ZK 4,007.80 available for refund</p>
              </div>

              <div className='mt-8 flex items-center gap-2'>
                <Checkbox id='sendEstimate' defaultChecked />
                <Label htmlFor='sendEstimate' className='!text-small !text-sm'>
                  Send estimate to customer
                </Label>
              </div>

              <Link href={`/dashboard/orders/${orderId}/fulfillments?search=refund`}>
                <Button className={'mt-2 w-full'}>Refund ZK 0.00</Button>
              </Link>
            </div>
          </div>
          <Button>
            <Link href={`/dashboard/orders/${orderId}/refund-exchange`}>Refund and Exchange</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
