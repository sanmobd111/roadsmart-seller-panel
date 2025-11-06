'use client';

import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className='flex min-h-screen flex-col items-center justify-center px-4 py-8 text-center'>
      <div className='mb-8 w-full max-w-xs sm:max-w-md'>
        <svg
          viewBox='0 0 200 200'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
          className='h-40 w-full sm:h-auto'
        >
          {/* Face */}
          <circle cx='100' cy='100' r='70' fill='#FBBF24' />

          {/* Eyes */}
          <circle cx='70' cy='80' r='10' fill='#0F172A' />
          <circle cx='130' cy='80' r='10' fill='#0F172A' />

          {/* Confused mouth */}
          <path
            d='M70 130C70 130 85 120 100 130C115 140 130 130 130 130'
            stroke='#0F172A'
            strokeWidth='6'
            strokeLinecap='round'
          />

          {/* Question marks */}
          <path
            d='M40 40C40 40 30 30 40 20C50 10 60 20 60 30C60 40 50 40 50 50'
            stroke='#E11D48'
            strokeWidth='5'
            strokeLinecap='round'
          />
          <circle cx='50' cy='60' r='2.5' fill='#E11D48' />

          <path
            d='M160 40C160 40 150 30 160 20C170 10 180 20 180 30C180 40 170 40 170 50'
            stroke='#2563EB'
            strokeWidth='5'
            strokeLinecap='round'
          />
          <circle cx='170' cy='60' r='2.5' fill='#2563EB' />
        </svg>
      </div>

      <h1 className='mb-2 text-2xl font-bold sm:text-4xl'>Oops! Page Not Found</h1>
      <p className='text-muted-foreground mb-8 max-w-xs text-base sm:max-w-lg sm:text-xl'>
        Looks like this page is playing hide and seek, and it's winning! Let's go somewhere we know.
      </p>

      <Button
        onClick={() => router.back()}
        size='lg'
        className='flex items-center gap-2 rounded-full px-4 py-2 text-base sm:px-6 sm:text-lg'
      >
        <RotateCcw className='h-4 w-4' />
        Let's Go Back
      </Button>
    </div>
  );
}
