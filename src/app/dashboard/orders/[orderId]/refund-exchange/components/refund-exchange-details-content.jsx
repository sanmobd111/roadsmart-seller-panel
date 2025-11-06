import carImage from '@/assets/images/carImage.svg';
import refundImage from '@/assets/images/refund-side.png';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { PlusCircle } from 'lucide-react';
import Image from 'next/image';

export function RefundExchangeDetailsContent() {
  return (
    <div>
      {/* job details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* return banner  */}
          <div className='flex items-center gap-5'>
            <div className='space-y-5'>
              <h2 className='flex items-center gap-3'>
                <span className='text-heading text-xl font-semibold'>Self-serve returns</span>
                <Badge className={'bg-green-500'}>New</Badge>
              </h2>
              <p className='text-small'>
                Customers can now submit return requests from their accounts without having to email
                or call you. It streamlines your returns process and saves you time.
              </p>
              <Button variant={'outline'}>Go To Self-Serve Returns</Button>
            </div>
            <Image
              src={refundImage}
              alt='refund image'
              width={600}
              height={600}
              className='hidden min-w-[300px] object-cover xl:block'
            />
          </div>
          {/* Select Returns Items  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Select Returns Items</h6>
            </div>
            {/* content  */}
            <div>
              <div className='mb-4 flex items-center justify-between'>
                <h6 className='text-heading font-bold'>#1001</h6>
                <p className='text-small text-sm'>P. O Box 30537</p>
              </div>
              {[{}, {}].map((item, index) => (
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
                  <div className='text-heading text-md font-semibold whitespace-nowrap'>0 Kg</div>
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
          {/* Exchange Items  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Exchange Items</h6>
              <PlusCircle className='text-primary' />
            </div>
            {/* content  */}
            <div className=''>
              <p className='text-small text-sm'>Items to be sent to the customer</p>
            </div>
          </div>
          {/* Return Shipping Options  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Return Shipping Options</h6>
              <PlusCircle className='text-primary' />
            </div>
            {/* content  */}
            <div className=''>
              <div>
                <RadioGroup defaultValue='option-one'>
                  <div className='flex items-center space-x-2'>
                    <RadioGroupItem value='option-one' id='option-one' />
                    <Label htmlFor='option-one' className={'!text-sm !font-medium'}>
                      Upload a Return level
                    </Label>
                  </div>
                </RadioGroup>
                <div className='relative mt-5'>
                  <Input id='Media' type='file' hidden></Input>
                  <Label
                    htmlFor='Media'
                    className={
                      'bg-primary/10 border-primary/50 dark:border-primary/30 dark:bg-primary/5 flex h-[150px] cursor-pointer items-center justify-center rounded border-2 border-dashed'
                    }
                  >
                    <div className='flex flex-col items-center justify-center gap-3'>
                      <span>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='38'
                          height='38'
                          viewBox='0 0 48 46'
                          fill='none'
                        >
                          <path
                            d='M11.8889 16.8197V14.3474C11.8889 7.5206 17.4232 1.98633 24.25 1.98633C31.0768 1.98633 36.6111 7.5206 36.6111 14.3474V16.8197C42.0725 16.8197 46.5 21.2472 46.5 26.7086C46.5 30.3689 44.5113 33.6515 41.5556 35.3613M11.8889 16.8197C6.4274 16.8197 2 21.2472 2 26.7086C2 30.3689 3.98866 33.6515 6.94444 35.3613M11.8889 16.8197C12.959 16.8197 13.9894 16.9898 14.9546 17.304M24.25 21.7641V44.0141M24.25 21.7641L31.6667 29.1808M24.25 21.7641L16.8333 29.1808'
                            stroke='#CA2026'
                            strokeWidth='2.47222'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </span>
                      <p className='text-small hidden text-xs sm:block'>
                        Drag and drop or <span className='text-primary'>browse</span> to choose file
                      </p>
                    </div>
                  </Label>
                  <p className='text-heading mt-2 text-sm'>Or add a return label url</p>
                </div>
              </div>
              <div className='mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2'>
                <div className='relative w-full'>
                  <Label htmlFor='Tracking Number' className={'text-small mb-2 !text-sm'}>
                    Tracking Number
                  </Label>
                  <Input
                    id='Tracking Number'
                    className={'text-heading h-[45px] pl-16'}
                    placeholder='type here'
                  />
                  <span className='absolute top-[35px] left-[28px]'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='21'
                      height='18'
                      viewBox='0 0 21 18'
                      fill='none'
                    >
                      <path
                        d='M14.75 16.5833H5.58333C2.83333 16.5833 1 15.2083 1 12V5.58333C1 2.375 2.83333 1 5.58333 1H14.75C17.5 1 19.3333 2.375 19.3333 5.58333V12C19.3333 15.2083 17.5 16.5833 14.75 16.5833Z'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-miterlimit='10'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M4.67188 5.125V12.4583'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-miterlimit='10'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M7.42188 5.125V8.79167'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-miterlimit='10'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M7.42188 11.5391V12.4557'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-miterlimit='10'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M12.9219 5.125V6.04167'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-miterlimit='10'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M10.1719 5.125V12.4583'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-miterlimit='10'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M12.9219 8.78906V12.4557'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-miterlimit='10'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M15.6719 5.125V12.4583'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-miterlimit='10'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                    </svg>
                  </span>
                </div>
                <div className='relative w-full'>
                  <Label htmlFor='Shipping Carrier' className={'text-small mb-2 !text-sm'}>
                    Shipping Carrier
                  </Label>
                  <Input
                    id='Shipping Carrier'
                    className={'text-heading h-[45px] pl-16'}
                    placeholder='type here'
                  />
                  <span className='absolute top-[35px] left-[28px]'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='21'
                      height='21'
                      viewBox='0 0 21 21'
                      fill='none'
                    >
                      <path
                        d='M7.41667 19.3333H12.9167C17.5 19.3333 19.3333 17.5 19.3333 12.9167V7.41667C19.3333 2.83333 17.5 1 12.9167 1H7.41667C2.83333 1 1 2.83333 1 7.41667V12.9167C1 17.5 2.83333 19.3333 7.41667 19.3333Z'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M5.3125 7.65625L10.1708 10.4704L14.9925 7.67458'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M10.1719 15.4568V10.4609'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                      <path
                        d='M9.02616 4.93335L6.09282 6.56501C5.43282 6.93168 4.88281 7.85751 4.88281 8.61834V11.7258C4.88281 12.4867 5.42365 13.4125 6.09282 13.7792L9.02616 15.4108C9.6495 15.7592 10.6762 15.7592 11.3087 15.4108L14.242 13.7792C14.902 13.4125 15.452 12.4867 15.452 11.7258V8.60918C15.452 7.84835 14.9112 6.92251 14.242 6.55584L11.3087 4.92418C10.6762 4.57584 9.6495 4.57585 9.02616 4.93335Z'
                        stroke='#CA2026'
                        stroke-width='1.5'
                        stroke-linecap='round'
                        stroke-linejoin='round'
                      />
                    </svg>
                  </span>
                </div>
              </div>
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
              <Button className={'mt-2 w-full'}>Create Return</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
