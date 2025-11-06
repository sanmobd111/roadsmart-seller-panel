'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useAxios from '@/hooks/useAxios';
import { setAccessToken, setRefreshToken, setUser } from '@/store/features/user-slice';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';

export function VerifyEmail() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const phone = searchParams.get('phone');
  const legalName = searchParams.get('legalName');
  const password = searchParams.get('password');

  const axios = useAxios();
  const dispatch = useDispatch();

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    // Redirect if no email parameter
    if (!email) {
      router.push('/signup');
    }
  }, [email, router]);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleOtpChange = (index, value) => {
    // Only allow single digit
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;

    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    const newOtp = [...otp];

    for (let i = 0; i < pastedData.length && i < 6; i++) {
      if (/\d/.test(pastedData[i])) {
        newOtp[i] = pastedData[i];
      }
    }

    setOtp(newOtp);

    // Focus next empty input or last input
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) return;

    setIsLoading(true);

    try {
      const res = await axios.post('/auth/signup', {
        legalName,
        email,
        platformRoles: [
          "seller"
        ],
        accountType: "individual",
        password,
        confirmPassword: password,
        tosConsent: true,
        privacyConsent: true,
        code: otpString,
      });
      const resData = res.data?.data;
      dispatch(setUser(resData?.user))
      dispatch(setAccessToken(resData?.accessToken))
      dispatch(setRefreshToken(resData?.refreshToken))
      toast.success('Account created');
      // router.replace('/verify-phone?email=' + encodeURIComponent(email));
      router.replace('/');
    } catch (error) {
      console.log(error);
    }finally{
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsResending(false);
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const handleCancel = () => {
    router.push('/signup');
  };

  const handleWrongEmail = () => {
    router.push('/signup');
  };

  if (!email) {
    return null; // Will redirect
  }

  return (
    <div className='flex min-h-screen flex-col'>
      <div className='mx-auto max-w-xl py-12 lg:py-20'>
        <h2 className='text-heading mb-8 text-center text-3xl font-bold lg:text-4xl'>
          Verify your email address
        </h2>

        <div className='rounded-2xl bg-white px-4 sm:px-10 dark:bg-gray-900'>
          <div className='space-y-6 p-5'>
            <div className='text-center'>
              <p className='text-paragraph mb-1.5 text-sm'>We emailed a security code to</p>
              <p className='text-paragraph mb-1.5 text-sm font-medium'>{email}</p>
              <p className='text-paragraph text-sm'>
                If you can't find it, check your spam folder.{' '}
                <button
                  onClick={handleWrongEmail}
                  className='text-primary hover:text-primary font-semibold'
                >
                  Wrong email?
                </button>
              </p>
            </div>

            <div>
              <div className='mb-4 flex justify-center space-x-2'>
                {otp.map((digit, index) => (
                  <Input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type='text'
                    inputMode='numeric'
                    pattern='[0-9]'
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    className='bg-primary/5 focus:border-primary focus:bg-background h-12 w-12 border-transparent text-center text-lg font-semibold'
                  />
                ))}
              </div>
            </div>

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
              <Button onClick={handleCancel} className='!py-5'>
                Cancel
              </Button>

              <Button
                onClick={handleVerify}
                disabled={otp.join('').length !== 6 || isLoading}
                className='border-border !py-5'
                variant='outline'
              >
                {isLoading ? 'Verifying...' : 'Verify'}
              </Button>
            </div>

            <div className='text-center'>
              <span className='text-paragraph text-sm'>
                Still no code?{' '}
                <button
                  onClick={handleResend}
                  disabled={isResending}
                  className='text-primary hover:text-primary font-semibold'
                >
                  {isResending ? 'Sending...' : 'Get another one'}
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
