'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import zambiaFlag from '@/assets/images/zambia.png';
import Image from 'next/image';

export function VerifyPhone() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');

  const [formData, setFormData] = useState({
    countryCode: '+260',
    phoneNumber: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Redirect if no email parameter
    if (!email) {
      router.push('/signup');
    }
  }, [email, router]);

  const countries = [
    { code: '+260', name: 'Zambia', flag: zambiaFlag },
    { code: '+1', name: 'United States', flag: zambiaFlag },
    { code: '+44', name: 'United Kingdom', flag: zambiaFlag },
    { code: '+91', name: 'India', flag: zambiaFlag },
    { code: '+234', name: 'Nigeria', flag: zambiaFlag },
  ];

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    setFormData((prev) => ({
      ...prev,
      phoneNumber: value,
    }));
  };

  const handleSendOTP = async () => {
    if (!formData.phoneNumber) return;

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Navigate to OTP verification with phone and email
    const fullPhone = `${formData.countryCode}${formData.phoneNumber}`;
    router.push(
      `/verify-phone-otp?email=${encodeURIComponent(email)}&phone=${encodeURIComponent(fullPhone)}`,
    );
  };

  const handleCancel = () => {
    router.push('/signup');
  };

  if (!email) {
    return null; // Will redirect
  }

  return (
    <div className='flex min-h-screen flex-col'>
      <div className='mx-auto max-w-xl py-12 lg:py-20'>
        <h2 className='mb-8 text-center text-3xl font-bold lg:text-4xl'>Two-Step Verification</h2>

        <div className='px-4 py-8 sm:px-10'>
          <div className='space-y-6'>
            <div className='text-paragraph text-center text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry's standard dummy text ever since
            </div>

            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
              <div>
                <Label htmlFor='country' className='text-paragraph !pb-1 !text-sm font-medium'>
                  Country
                </Label>
                <Select
                  value={formData.countryCode}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, countryCode: value }))
                  }
                >
                  <SelectTrigger className='border-border mt-1 !h-11 w-full shadow-none'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.code} value={country.code}>
                        <div className='flex items-center space-x-2'>
                          <Image src={country?.flag} alt={country?.name} width={20} height={20} className='rounded-full aspect-square' />
                          <span>{country.code}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor='phone' className='text-paragraph !pb-1 !text-sm font-medium'>
                  Mobile number
                </Label>
                <Input
                  id='phone'
                  type='tel'
                  placeholder='0123456789'
                  value={formData.phoneNumber}
                  onChange={handlePhoneChange}
                  className='border-border mt-1 !h-11'
                  maxLength={10}
                />
              </div>
            </div>

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
              <Button
                onClick={handleSendOTP}
                disabled={!formData.phoneNumber || isLoading}
                className='bg-primary hover:bg-primary/90 !py-5 text-white'
              >
                {isLoading ? 'Sending...' : 'Send OTP'}
              </Button>

              <Button variant='outline' onClick={handleCancel} className='border-border !py-5'>
                Cancel
              </Button>
            </div>

            <div className='text-paragraph -mt-2 text-sm'>Message and data rate may apply</div>
          </div>
        </div>
      </div>
    </div>
  );
}
