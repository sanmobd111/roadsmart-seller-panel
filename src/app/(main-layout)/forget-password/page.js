'use client';

import appleLogo from '@/assets/icons/apple.svg';
import facebookLogo from '@/assets/icons/fb.svg';
import googleLogo from '@/assets/icons/google.svg';
import logoImg from '@/assets/logo.png';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import useAxios from '@/hooks/useAxios';
import { getMessage } from '@/utils/getMessage';
import { Check, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function ResetPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const axios = useAxios();
  const router = useRouter();
  const [formData, setFormData] = useState({
    emailOrPhone: '',
    code: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      await axios.post('/auth/forgot-password', {
        email: formData.emailOrPhone,
      });
      toast.success('Verification link sent to your email');
      router.replace('/');
    } catch (error) {
      toast.error(getMessage(error.response.data.message));
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className='mx-auto w-full max-w-md'>
            <div className='mb-8'>
              <h1 className='mb-8 text-center text-2xl font-bold md:text-3xl'>
                Reset your password
              </h1>
              <p className='text-paragraph text-sm'>
                Please enter your email address or phone number to get code.
              </p>
            </div>

            <div className='space-y-4'>
              <div>
                <Label className='text-paragraph mb-2 text-sm'>Email address or phone number</Label>
                <Input
                  type='text'
                  placeholder='Email address or phone number'
                  className='h-11 w-full'
                  value={formData.emailOrPhone}
                  onChange={(e) => handleInputChange('emailOrPhone', e.target.value)}
                />
              </div>

              <Button onClick={handleSendOtp} className='h-11 w-full' disabled={loading}>
                {loading ? 'Sending...' : 'Get code'}
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className='mx-auto w-full max-w-md'>
            <div className='mb-8 text-center'>
              <h1 className='mb-20 text-2xl font-bold md:text-3xl'>Reset your password</h1>
            </div>

            <div className='space-y-6'>
              <div>
                <p className='text-paragraph mb-3 text-sm'>Please enter the code</p>
                <Input
                  type='text'
                  className='h-11 w-full'
                  value={formData.code}
                  onChange={(e) => handleInputChange('code', e.target.value)}
                />
              </div>

              <Button onClick={handleNext} className='h-11 w-full'>
                Reset password
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className='mx-auto w-full max-w-md'>
            <div className='mb-8 text-center'>
              <h1 className='mb-20 text-2xl font-bold md:text-3xl'>Reset your password</h1>
            </div>

            <div className='space-y-6'>
              <div>
                <p className='text-paragraph mb-3 text-sm'>Please enter new password</p>
                <div className='relative'>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    className='h-11 w-full'
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                  />
                  <button
                    type='button'
                    className='text-primary absolute inset-y-0 right-0 flex items-center pr-3'
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className='h-4 w-4' /> : <Eye className='h-4 w-4' />}
                  </button>
                </div>
              </div>

              <div>
                <p className='text-paragraph mb-3 text-sm'>Confirm new password</p>
                <div className='relative'>
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    className='h-11 w-full'
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  />
                  <button
                    type='button'
                    className='text-primary absolute inset-y-0 right-0 flex items-center pr-3'
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className='h-4 w-4' />
                    ) : (
                      <Eye className='h-4 w-4' />
                    )}
                  </button>
                </div>
              </div>

              <Button onClick={handleNext} className='h-11 w-full'>
                Done
              </Button>

              <div className='flex items-center gap-5'>
                <p className='text-paragraph text-sm'>Or continue with</p>
                <div className='flex justify-start space-x-5'>
                  <button className='h-8 w-8'>
                    <Image src={googleLogo} alt='google logo' width={32} height={32} />
                  </button>
                  <button className='h-8 w-8'>
                    <Image src={facebookLogo} alt='facebook logo' width={32} height={32} />
                  </button>
                  <button className='h-[30px] w-[30px]'>
                    <Image src={appleLogo} alt='apple logo' width={30} height={30} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className='mx-auto w-full max-w-md'>
            <div className='text-center'>
              <h1 className='mb-20 text-2xl font-bold md:text-3xl'>Congratulations</h1>

              <div className='mb-10 flex items-center justify-center'>
                <div className='bg-primary flex h-12 w-12 items-center justify-center rounded-full'>
                  <Check className='h-6 w-6 text-white' />
                </div>
                <span className='text-paragraph ml-3'>You have changed password successfully.</span>
              </div>

              <button
                onClick={() => {
                  // Handle sign in navigation
                  console.log('Navigate to sign in');
                }}
                className='bg-primary hover:bg-primary/90 w-full rounded-md py-3 font-medium text-white transition-colors'
              >
                Sign In
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className='container flex min-h-screen flex-col py-12'>
      <div className=''>
        <div className='mb-10 flex flex-col items-center justify-center gap-6 space-x-2 sm:flex-row lg:mb-28'>
          <Image src={logoImg} width={160} height={60} alt='logo' />
          <h2 className='text-red mb-2 text-center text-3xl font-bold md:text-4xl lg:text-5xl'>
            Seller Central
          </h2>
        </div>
        <div>{renderStepContent()}</div>
      </div>
    </div>
  );
}
