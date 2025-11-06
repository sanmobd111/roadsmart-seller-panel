'use client';
import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { ChevronDown, Clock4 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export function FulFillOrderContent() {
  const { orderId } = useParams();
  return (
    <div>
      <div className='flex flex-wrap items-center justify-between gap-5 rounded-lg border p-2 px-4'>
        <div>
          <h2 className='text-heading flex flex-wrap items-center gap-2 text-lg font-bold'>
            #1001{' '}
            <span className={'mr-5 inline-block text-sm font-semibold text-red-600'}>
              Payment Pending
            </span>
            <span className={'text-sm font-semibold text-red-600'}>Partially fulfilled </span>
          </h2>
          <p className='text-small'>November 25, 2024 at 8:59 from requests </p>
        </div>

        <div className='flex flex-wrap items-center gap-8'>
          <span className='text-small whitespace-nowrap'>Restock</span>
          <Link
            href={`
            /dashboard/orders/edit/${orderId}
            `}
            className='text-small whitespace-nowrap'
          >
            Edit
          </Link>
          <span className='text-small whitespace-nowrap'>More Action</span>
          {/* <div className='space-x-1'>
            <Button variant={'outline'} size={'icon'} className={'size-6 cursor-pointer'}>
              <ChevronLeft />
            </Button>
            <Button size={'icon'} className={'size-6 cursor-pointer'}>
              <ChevronRight />
            </Button>
          </div> */}
        </div>
      </div>
      {/* policy details  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11'>
          {/* Fulfilled  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Fulfilled (1)</h6>
              <Popover>
                <PopoverTrigger>
                  <span className='cursor-pointer'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='24'
                      height='24'
                      viewBox='0 0 24 24'
                      fill='none'
                    >
                      <path
                        d='M5 10C3.9 10 3 10.9 3 12C3 13.1 3.9 14 5 14C6.1 14 7 13.1 7 12C7 10.9 6.1 10 5 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M19 10C17.9 10 17 10.9 17 12C17 13.1 17.9 14 19 14C20.1 14 21 13.1 21 12C21 10.9 20.1 10 19 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                    </svg>
                  </span>
                </PopoverTrigger>
                <PopoverContent align='end' className={'w-fit rounded-2xl border-0 px-6'}>
                  <div className='flex flex-col gap-4'>
                    <div className='flex items-center gap-4'>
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
                      <span className='text-paragraph text-sm'>Print packing slip</span>
                    </div>
                    <div className='flex items-center gap-4'>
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
                      <span className='text-paragraph text-sm'>Cancel filament </span>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            {/* content  */}
            <div>
              <div className='bg-primary/5 flex flex-col gap-5 rounded-xl p-4 px-7'>
                <p className='flex flex-col gap-1'>
                  <span className='text-small text-sm'>Location</span>
                  <span className='text-paragraph font-medium'>Tyre King Chifinga Road</span>
                </p>
                <p className='flex flex-col gap-1'>
                  <span className='text-small text-sm'>Fulfilled</span>
                  <span className='text-paragraph font-medium'>April 16, 2025</span>
                </p>
              </div>
              <div className='my-8 space-y-5'>
                {[{}, {}].map((item, index) => (
                  <div
                    key={index}
                    className='border-border/50 flex flex-wrap items-center justify-between gap-4 border-b pb-3.5'
                  >
                    <div className='flex items-center gap-4'>
                      <Image
                        src={carImage}
                        width={100}
                        height={70}
                        className='bg-primary/10 h-16 w-28 rounded-xl'
                      />
                      <div className='flex flex-col gap-1'>
                        <h6 className='text-heading text-md font-semibold'>
                          Third Party Bodily Injury
                        </h6>
                        <p className='text-small flex items-center gap-4 text-sm'>
                          <span className='font-semibold'>Toyota Land cruises ALP 1612</span>
                        </p>
                      </div>
                    </div>
                    <div className='flex flex-wrap items-center gap-8'>
                      <p className='text-paragraph font-bold whitespace-nowrap'>
                        ZK 34,000.00 x 1{' '}
                      </p>
                      <p className='text-paragraph font-bold'>ZK 34,000.00</p>
                    </div>
                  </div>
                ))}
              </div>
              <Select>
                <SelectTrigger
                  customArrow={<ChevronDown className='text-white' />}
                  className='bg-primary w-fit border-0 !text-white shadow-none'
                >
                  <SelectValue placeholder='Add' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='tracking'>Tracking</SelectItem>
                  <SelectItem value='job'>Job</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* repeat  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Fulfilled (1)</h6>
              <Popover>
                <PopoverTrigger>
                  <span className='cursor-pointer'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='24'
                      height='24'
                      viewBox='0 0 24 24'
                      fill='none'
                    >
                      <path
                        d='M5 10C3.9 10 3 10.9 3 12C3 13.1 3.9 14 5 14C6.1 14 7 13.1 7 12C7 10.9 6.1 10 5 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M19 10C17.9 10 17 10.9 17 12C17 13.1 17.9 14 19 14C20.1 14 21 13.1 21 12C21 10.9 20.1 10 19 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                      <path
                        d='M12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z'
                        stroke='#9F9F9F'
                        strokeWidth='1.5'
                      />
                    </svg>
                  </span>
                </PopoverTrigger>
                <PopoverContent align='end' className={'w-fit rounded-2xl border-0 px-6'}>
                  <div className='flex flex-col gap-4'>
                    <div className='flex items-center gap-4'>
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
                      <span className='text-paragraph text-sm'>Edit Job</span>
                    </div>
                    <div className='flex items-center gap-4'>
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
                      <span className='text-paragraph text-sm'>Edit Tracking</span>
                    </div>
                    <div className='flex items-center gap-4'>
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
                      <span className='text-paragraph text-sm'>Print packing slip</span>
                    </div>
                    <div className='flex items-center gap-4'>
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
                      <span className='text-primary text-sm'>Cancel fulfillment</span>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            {/* content  */}
            <div>
              <div className='bg-primary/5 grid grid-cols-1 gap-5 rounded-xl p-4 px-7 lg:grid-cols-3'>
                <p className='flex flex-col gap-1'>
                  <span className='text-small text-sm'>Location</span>
                  <span className='text-paragraph font-medium'>Tyre King Chifinga Road</span>
                </p>
                <p className='flex flex-col gap-1'>
                  <span className='text-small text-sm'>Yango tracking number</span>
                  <span className='text-paragraph font-medium'>AS120353597 RPJ </span>
                </p>
                <p className='flex flex-col gap-1'>
                  <span className='text-small text-sm'>Job </span>
                  <span className='text-paragraph font-medium'>J60956-001</span>
                </p>
                <p className='flex flex-col gap-1'>
                  <span className='text-small text-sm'>Fulfilled</span>
                  <span className='text-paragraph font-medium'>April 16, 2025</span>
                </p>
              </div>
              <div className='my-8 space-y-5'>
                {[{}].map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      'flex flex-wrap items-center justify-between gap-4 border-b pb-3.5',
                      index === 0 && 'border-t pt-3.5',
                    )}
                  >
                    <div className='flex items-center gap-4'>
                      <Image
                        src={carImage}
                        width={100}
                        height={70}
                        className='bg-primary/10 h-16 w-28 rounded-xl'
                      />
                      <div className='flex flex-col gap-1'>
                        <h6 className='text-heading text-md font-semibold'>
                          Third Party Bodily Injury
                        </h6>
                        <p className='text-small flex items-center gap-4 text-sm'>
                          <span className='font-semibold'>Toyota Land cruises ALP 1612</span>
                        </p>
                      </div>
                    </div>
                    <div className='flex flex-wrap items-center gap-8'>
                      <p className='text-paragraph font-bold whitespace-nowrap'>ZK 1500.00 x 2 </p>
                      <p className='text-paragraph font-bold'>ZK 3,000.00</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* remove  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Removed (1) </h6>
            </div>
            {/* content  */}
            <div className='space-y-5'>
              {[{}].map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex flex-wrap items-center justify-between gap-4 border-b pb-3.5',
                    index === 0 && 'pt-3.5',
                  )}
                >
                  <div className='flex items-center gap-4'>
                    <Image
                      src={carImage}
                      width={100}
                      height={70}
                      className='bg-primary/10 h-16 w-28 rounded-xl'
                    />
                    <div className='flex flex-col gap-1'>
                      <h6 className='text-heading text-md font-semibold'>
                        Third Party Bodily Injury
                      </h6>
                      <p className='text-small flex items-center gap-4 text-sm'>
                        <span className='font-semibold'>Toyota Land cruises ALP 1612</span>
                      </p>
                    </div>
                  </div>
                  <div className='flex flex-wrap items-center gap-8'>
                    <p className='text-paragraph font-bold whitespace-nowrap'>ZK 1500.00 x 2 </p>
                    <p className='text-paragraph font-bold'>ZK 3,000.00</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Payment pending  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Payment Pending</h6>
            </div>
            {/* content  */}
            <div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Subtotal</p>
                <p className='text-small justify-self-center text-sm'>3 Items</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 37,455.00</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Excess</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Contribution</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Estimated Tax</p>
                <p className='text-small justify-self-center text-sm'>Vat 16%</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='dark:'></div>
              <div className='flex items-center justify-between gap-4'>
                <p className='text-heading font-bold'>Total (ZMW)</p>
                <p className='text-primary font-bold'>ZK 43449.80</p>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Paid</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 43449.80</p>
              </div>
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Balance</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 43449.80</p>
              </div>
              <div className='flex flex-wrap gap-3'>
                <Button className='sm:w-40'>Send Invoice</Button>
                <Button className='sm:w-40' variant={'outline'}>
                  Collect Payment
                </Button>
              </div>
            </div>
          </div>

          {/* Timeline  */}
          <div className='card-box w-full'>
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
          <div className='card-box w-full'>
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
          {/* notes  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Notes</h6>
              <span
                className='text-primary cursor-pointer text-sm'
                onClick={() => setNoteModal(true)}
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>No notes from customer</p>
            </div>
          </div>
          {/* customer, contact, shipping address, billing address  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* customer head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Customer</h6>
            </div>
            {/* customer content  */}
            <div className='space-y-2'>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Name</span>
                <span className='text-heading justify-self-end text-sm font-bold'>Billy Smith</span>
              </p>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Order</span>
                <span className='text-heading justify-self-end text-sm font-bold'>2 Orders</span>
              </p>
              <p className='text-small text-sm'>Customer is irate with the speed of delivery</p>
            </div>
            {/* contact head  */}
            <div className='dark:border-input dark:border-b-input mt-6 mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Contact Information</h6>
              <span
                className='text-primary cursor-pointer text-sm'
                onClick={() => setContactEditModal(true)}
              >
                Edit
              </span>
            </div>
            {/* contact content  */}
            <div className='space-y-2'>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Email</span>
                <span className='text-heading justify-self-end text-sm font-bold'>
                  billysmith@gmail.com
                </span>
              </p>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Phone</span>
                <span className='text-heading justify-self-end text-sm font-bold'>
                  +97149837487
                </span>
              </p>
            </div>
            {/* shipping head  */}
            <div className='dark:border-input dark:border-b-input mt-6 mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Shipping Address</h6>
              <span
                onClick={() => setShippingAddressModal(true)}
                className='text-primary cursor-pointer text-sm'
              >
                Edit
              </span>
            </div>
            {/* contact content  */}
            <div className='space-y-2'>
              <p className='grid grid-cols-2 gap-5'>
                <span className='text-small text-sm'>Address</span>
                <span className='text-heading justify-self-end text-end text-sm font-bold'>
                  Billy Smith <br /> CFAO <br /> Zambia
                </span>
              </p>
            </div>
            {/* billing address head  */}
            <div className='dark:border-input dark:border-b-input mt-6 mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Billing Address</h6>
              <Link href={'#'} className='text-primary cursor-pointer text-sm'>
                Edit
              </Link>
            </div>
            {/* billing address content  */}
            <div className='space-y-2'>
              <p className='text-small text-sm'>No billing address provide</p>
            </div>
          </div>
          {/* Tags  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Tags</h6>
              <spa
                onClick={() => setAddTagModal(true)}
                className='text-primary cursor-pointer text-sm'
              >
                Add
              </spa>
            </div>
            {/* content  */}
            <div>
              <p className='text-small text-sm'>No tags</p>
            </div>
          </div>
          {/* Bookings  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Bookings</h6>
              <Link href={'#'} className='text-primary cursor-pointer text-sm'>
                Add
              </Link>
            </div>
            {/* content  */}
            <div>
              <p className='text-small text-sm'>No bookings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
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
