import appleIcon from '@/assets/icons/apple.png';
import facebookIcon from '@/assets/icons/facebook.png';
import googleIcon from '@/assets/icons/google.png';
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

export function AccountContent() {
  return (
    <div>
      {/* details  */}
      <div className='border-border/50 flex flex-col gap-10 border-b py-10 lg:flex-row'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading text-xl font-bold'>Details</h2>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <div className='border-border/50 flex items-center gap-4 border-b pb-4'>
            <div className='bg-primary/10 h-14 w-14 rounded-lg'></div>
            <p className='text-small'>Upload Photo</p>
          </div>
          {/* input  */}
          <div className='border-border/50 border-b pb-4'>
            <div className='flex flex-col gap-4 lg:flex-row'>
              <div className='w-full lg:w-1/2'>
                <Label htmlFor='fname' className='text-small mb-2.5'>
                  First Name
                </Label>
                <Input id='fname' className={'h-[45px]'} />
              </div>
              <div className='w-full lg:w-1/2'>
                <Label htmlFor='lname' className='text-small mb-2.5'>
                  Last Name
                </Label>
                <Input id='lname' className={'h-[45px]'} />
              </div>
            </div>
            <p className='text-small mt-3'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          {/* email verification update  */}
          <div className='border-border/50 flex flex-wrap items-start justify-between gap-5 border-b pb-4'>
            <div>
              <span className='text-small text-sm'>Email</span>
              <p className='text-paragraph mt-2 text-sm font-bold'>loremipsum@rss.com</p>
            </div>
            <div className='flex items-start gap-10 md:gap-16'>
              <div className='flex items-center gap-2'>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='21'
                    height='21'
                    viewBox='0 0 21 21'
                    fill='none'
                  >
                    <circle cx='10.5' cy='10.5' r='10.5' fill='#007F5F' />
                    <path
                      d='M14.3416 7.67969L8.70746 13.3138L6.14648 10.7529'
                      stroke='white'
                      strokeWidth='1.53659'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
                <span className='text-[#007F5F]'>Verified</span>
              </div>
              <div className='text-small'>Update</div>
            </div>
          </div>
          {/* phone number  */}
          <div className='flex flex-wrap items-start justify-between gap-5'>
            <div>
              <span className='text-small text-sm'>Phone Number (Optional)</span>
              <p className='text-paragraph mt-2 text-sm font-bold'>+883043294872472</p>
            </div>
            <div className='text-small'>Add</div>
          </div>
        </div>
      </div>
      {/* login service  */}
      <div className='border-border/50 flex flex-col gap-10 border-b py-10 lg:flex-row'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 text-xl font-bold'>Login Service</h2>
          <p className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <div className='w-full'>
            <h2 className='text-paragraph mb-1 text-lg font-bold'>Connected Login Service</h2>
            <p className='text-small text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          {/* services list  */}
          <div className='divide-border/50 divide-y'>
            <div className='flex items-center gap-4 py-4'>
              <Image
                src={appleIcon}
                width={100}
                height={100}
                alt='apple-icon'
                className='w-6.5 dark:invert'
              />
              <span className='text-small text-sm'>Connect to Apple</span>
            </div>
            <div className='flex items-center gap-4 py-4'>
              <Image
                src={facebookIcon}
                width={100}
                height={100}
                alt='facebook-icon'
                className='w-6.5'
              />
              <span className='text-small text-sm'>Connect to Facebook</span>
            </div>
            <div className='flex items-center gap-4 py-4'>
              <Image
                src={googleIcon}
                width={100}
                height={100}
                alt='google-icon'
                className='w-6.5'
              />
              <span className='text-small text-sm'>Connect to Google</span>
            </div>
          </div>
        </div>
      </div>
      {/* stores */}
      <div className='border-border/50 flex flex-col gap-10 border-b py-10 lg:flex-row'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 text-xl font-bold'>Stores</h2>
          <p className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <div className='w-full'>
            <h2 className='text-paragraph mb-1 text-lg font-bold'>View All Stores</h2>
          </div>
        </div>
      </div>
      {/* Preferred Language */}
      <div className='border-border/50 flex flex-col gap-10 border-b py-10 lg:flex-row'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 text-xl font-bold'>Preferred Language</h2>
          <p className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <div className='w-full'>
            <Label htmlFor='language' className='text-small mb-2.5'>
              Language
            </Label>
            <Select defaultValue='en'>
              <SelectTrigger
                customArrow={<ChevronsUpDown className='opacity-50' />}
                className='!h-[45px] w-full pl-10 font-medium'
              >
                <SelectValue placeholder='Select Language' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='en'>English</SelectItem>
                <SelectItem value='fr'>French</SelectItem>
                <SelectItem value='es'>Spanish</SelectItem>
                <SelectItem value='de'>German</SelectItem>
                <SelectItem value='zh'>Chinese</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='w-full'>
            <h2 className='text-paragraph mb-1 text-lg font-bold'>Regional Format</h2>
            <p className='text-small mb-1 text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <p className='text-primary text-sm'>Lorem Ipsum is simply dummy text of the</p>
          </div>
        </div>
      </div>
      {/* Timezone */}
      <div className='flex flex-col gap-10 py-10 lg:flex-row'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 text-xl font-bold'>Timezone</h2>
          <p className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <div className='w-full'>
            <Label htmlFor='Timezone' className='text-small mb-2.5'>
              Timezone
            </Label>
            <Select>
              <SelectTrigger
                customArrow={<ChevronsUpDown className='opacity-50' />}
                className='!h-[45px] w-full pl-10 font-medium'
              >
                <SelectValue placeholder='(UTC-04:00)Georgetown, La Paz, Manaus, San Juan' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='utc-04'>
                  UTC-04:00 Georgetown, La Paz, Manaus, San Juan
                </SelectItem>
                <SelectItem value='utc-05'>UTC-05:00 New York, Toronto, Lima</SelectItem>
                <SelectItem value='utc-06'>UTC-06:00 Mexico City, Guatemala City</SelectItem>
                <SelectItem value='utc-07'>UTC-07:00 Denver, Phoenix</SelectItem>
                <SelectItem value='utc-08'>UTC-08:00 Los Angeles, Vancouver</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p className='text-small mt-6 text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
      </div>
    </div>
  );
}
