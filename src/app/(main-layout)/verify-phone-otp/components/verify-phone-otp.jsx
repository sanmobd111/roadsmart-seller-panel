'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RotateCw } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export function VerifyPhoneOTP() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const phone = searchParams.get('phone');

  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    // Redirect if no email or phone parameter
    if (!email || !phone) {
      router.push('/signup');
    }
  }, [email, phone, router]);

  const handleContinue = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Navigate to email verification
    router.push(`/`);
  };

  const handleResend = async () => {
    setIsResending(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsResending(false);
  };

  const handleCancel = () => {
    router.push(`/verify-phone?email=${encodeURIComponent(email)}`);
  };

  const handleChangeNumber = () => {
    router.push(`/verify-phone?email=${encodeURIComponent(email)}`);
  };

  if (!email || !phone) {
    return null; // Will redirect
  }

  return (
    <div className='flex min-h-screen flex-col'>
      <div className='mx-auto max-w-xl py-12 lg:py-20'>
        <h2 className='mb-8 text-center text-3xl font-bold lg:text-4xl'>Two-Step Verification</h2>

        <div className='px-4 py-8'>
          <div className='space-y-6'>
            <div>
              <div className='text-paragraph mb-2 text-sm font-medium'>Mobile number</div>
              <div className='flex items-center gap-4'>
                <span className='bg-primary/5 text-paragraph rounded-md px-6 py-2 text-lg font-medium'>
                  {phone}
                </span>
                <button
                  onClick={handleChangeNumber}
                  className='text-primary hover:text-primary/90 text-sm font-medium'
                >
                  Change mobile number
                </button>
              </div>
            </div>

            <div className='text-paragraph text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry's standard dummy text ever since
            </div>

            <div>
              <div className='mb-4 flex items-center space-x-2'>
                <Input
                  type='text'
                  className='h-11 max-w-[320px] font-semibold'
                  onChange={(e) => setOtp(e.target.value)}
                  value={otp}
                />
                <button
                  onClick={handleResend}
                  disabled={isResending}
                  className='text-primary bg-primary/5 flex cursor-pointer items-center space-x-2 rounded-md p-3 text-sm'
                >
                  <RotateCw className={`h-5 w-5 ${isResending ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
              <Button
                onClick={handleContinue}
                disabled={isLoading}
                className='bg-primary !py-5 text-white hover:bg-red-700'
              >
                {isLoading ? 'Verifying...' : 'Continue'}
              </Button>

              <Button variant='outline' onClick={handleCancel} className='border-border !py-5'>
                Cancel
              </Button>
            </div>

            <div className='text-sm font-medium text-gray-500'>Message and data rate may apply</div>
          </div>
        </div>
      </div>
    </div>
  );
}
