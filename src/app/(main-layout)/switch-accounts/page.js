'use client';
import logoImg from '@/assets/logo.png';
import Image from 'next/image';
import { Plus, UserRound } from 'lucide-react';

export default function SigninPage() {
  return (
    <div className='container flex min-h-screen flex-col py-12'>
      <div className='mb-10 lg:mb-16'>
        <div className='mb-6 flex flex-col items-center justify-center gap-6 space-x-2 sm:flex-row'>
          <Image src={logoImg} width={160} height={60} alt='logo' />
          <h2 className='text-red mb-2 text-center text-3xl font-bold md:text-4xl lg:text-5xl'>
            Seller Central
          </h2>
        </div>
      </div>
      <div className='mx-auto md:w-2xl'>
        <h3 className='border-border mb-8 border-b pb-2.5 text-center text-3xl font-bold'>
          Switch Accounts
        </h3>
        <div className='space-y-8 w-fit mx-auto'>
          <div className='flex items-center gap-4'>
            <UserRound className='bg-primary h-16 w-16 rounded-full p-1.5 text-white' />
            <div>
              <div className='flex items-center gap-5'>
                <h4 className='text-2xl font-semibold'>NanDuba</h4>
                <button className='text-primary text-sm'>Sign out</button>
              </div>
              <p className='text-paragraph text-sm'>dainnanduba@yahoo.com</p>
            </div>
          </div>
          <div className='flex items-center gap-4 cursor-pointer'>
            <Plus className='bg-primary h-16 w-16 rounded-full p-1.5 text-white stroke-1' />
            <h4 className='text-[22px] font-medium'>Add Account</h4>
          </div>
          <p className='pt-6 text-paragraph text-sm'> Learn more about switching account</p>
        </div>
      </div>
    </div>
  );
}
