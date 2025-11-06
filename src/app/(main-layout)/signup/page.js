'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import useAxios from '@/hooks/useAxios';
import { AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function SignupPage() {
  const router = useRouter();
  const axios = useAxios();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await axios.post('/auth/send-code', {
        legalName: formData.name,
        email: formData.email,
        platformRoles: ['seller'],
        accountType: 'individual',
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        tosConsent: true,
        privacyConsent: true,
      });
      router.replace(
        `/verify-email?email=${encodeURIComponent(formData.email)}&legalName=${encodeURIComponent(formData.name)}&password=${encodeURIComponent(formData.password)}`,
      );
      toast.success('Verification email sent');
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }finally{
      setIsLoading(false);
    }
  };

  return (
    <div className='container flex min-h-screen flex-col py-12'>
      {/* <div className='mb-10 lg:mb-16'>
        <div className='mb-6 flex flex-col sm:flex-row items-center justify-center gap-6 space-x-2'>
          <Image src={logoImg} width={160} height={60} alt='logo' />
          <h2 className='text-red mb-2 text-center text-3xl font-bold md:text-4xl lg:text-5xl'>
            Seller Central
          </h2>
        </div>
      </div> */}
      <h3 className='mb-8 text-center text-3xl font-bold'>Create account</h3>

      <div className='mx-auto border-t lg:w-3xl'>
        <div className='px-4 py-12 sm:px-10'>
          <form className='space-y-6' onSubmit={handleSubmit}>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
              <div>
                <Label htmlFor='name' className='text-paragraph !pb-1 !text-sm'>
                  Your name
                </Label>
                <Input
                  id='name'
                  name='name'
                  type='text'
                  placeholder='Enter your first and last name'
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`mt-1 h-11 px-6 ${errors.name ? 'border-primary' : ''}`}
                />
                {errors.name && (
                  <p className='text-primary mt-1 flex items-center gap-2 text-sm'>
                    {' '}
                    <AlertCircle className='h-4 w-4' />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor='email' className='text-paragraph !pb-1 !text-sm'>
                  Email
                </Label>
                <Input
                  id='email'
                  name='email'
                  type='email'
                  placeholder='Enter your email'
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`mt-1 h-11 px-6 ${errors.email ? 'border-primary' : ''}`}
                />
                {errors.email && (
                  <p className='text-primary mt-1 flex items-center gap-2 text-sm'>
                    {' '}
                    <AlertCircle className='h-4 w-4' />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
              <div>
                <Label htmlFor='password' className='text-paragraph !pb-1 !text-sm'>
                  Password
                </Label>
                <Input
                  id='password'
                  name='password'
                  type='password'
                  placeholder='Enter password'
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`mt-1 h-11 px-6 ${errors.password ? 'border-primary' : ''}`}
                />
                {errors.password && (
                  <p className='text-primary mt-1 flex items-center gap-2 text-sm'>
                    {' '}
                    <AlertCircle className='h-4 w-4' />
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor='confirmPassword' className='text-paragraph !pb-1 !text-sm'>
                  Re-enter password
                </Label>
                <Input
                  id='confirmPassword'
                  name='confirmPassword'
                  type='password'
                  placeholder='Re-enter password'
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`mt-1 h-11 px-6 ${errors.confirmPassword ? 'border-primary' : ''}`}
                />
                {errors.confirmPassword && (
                  <p className='text-primary mt-1 flex items-center gap-2 text-sm'>
                    {' '}
                    <AlertCircle className='h-4 w-4' />
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            <div className='grid grid-cols-1 items-center gap-6 sm:grid-cols-2'>
              <Button
                type='submit'
                disabled={isLoading}
                className='bg-primary hover:bg-primary/90 w-full !py-5 text-white'
              >
                {isLoading ? 'Creating account...' : 'Next'}
              </Button>
              <span className='text-sm text-gray-600'>
                Already have an account?{' '}
                <Link href='/signin' className='text-primary hover:text-primary font-medium'>
                  Next
                </Link>
              </span>
            </div>

            <div className='text-center'></div>

            <div className='text-center text-sm text-gray-500'>
              Lorem Ipsum is simply dummy text of the <span className='text-primary'>printing</span>{' '}
              and <span className='text-primary'>typesetting industry</span>.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
