"use client";

import Image from 'next/image';
import React from 'react';
import logoIcon from '@/assets/logo-icon.png';
import { Button } from '@/components/ui/button';
import BannerImg from '@/assets/images/banner-img.png';
import Link from 'next/link';
import { useSelector } from 'react-redux';

const HomePage = () => {
  const user = useSelector((state) => state.user?.user);
  console.log(user)
  return (
    <div className='container py-16 md:py-28'>
      <div className='flex flex-col gap-10 md:flex-row xl:gap-24'>
        <div className='flex-1 justify-between space-y-4'>
          <h4 className='text-primary text-lg font-semibold'>Welcome to selling with</h4>
          <div className='flex items-center gap-2'>
            <Image src={logoIcon} width={40} height={40} alt='logo' />
            <h1 className='text-2xl font-bold sm:text-3xl lg:text-4xl xl:text-5xl'>
              Roadsmart Solutions
            </h1>
          </div>
          <div className='border-input my-10 flex w-fit flex-col gap-2 rounded-xl border px-6 py-3 text-lg sm:flex-row sm:gap-4 lg:px-14'>
            <span className='text-paragraph font-medium'>Registered email</span>
            <span className='text-primary font-bold'>{ user?.email }</span>
          </div>
          <div className='space-y-4 lg:space-y-8'>
            {Array.from({ length: 3 }).map((_, idx) => (
              <div className='flex items-start gap-8'>
                <div className='bg-primary flex aspect-square h-10 w-10 items-center justify-center rounded-md p-2 text-xl font-semibold text-white'>
                  {idx + 1}
                </div>
                <div>
                  <h3 className='mb-2.5 font-bold lg:text-xl'>Lorem Ipsum is simply dummy text</h3>
                  <p className='text-paragraph text-sm lg:text-base'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore fuga totam
                    doloribus accusamus voluptatibus quis atque.
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className='mt-12 space-y-4'>
            <div>
              <Link href='/verification/business-information'>
                <Button className='px-10 py-5 text-lg font-semibold md:px-28 md:py-7'>
                  Get Started
                </Button>
              </Link>
            </div>
            <p className='text-paragraph'>
              Lorem ipsum is simply dummy text of the printing and typescript industry
            </p>
          </div>
        </div>
        <div className='flex flex-1 justify-end'>
          <Image
            src={BannerImg}
            alt='Banner image'
            width='560'
            height='800'
            className='h-full rounded-4xl object-cover object-center'
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
