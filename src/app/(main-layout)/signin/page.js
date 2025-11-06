'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import useAxios from '@/hooks/useAxios';
import { setAccessToken, setRefreshToken, setUser } from '@/store/features/user-slice';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';

export default function SigninPage() {
  const axios = useAxios();
  const router = useRouter();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    credential: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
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

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const res = await axios.post('/auth/login/seller', {
        email: formData.credential,
        password: formData.password,
      });

      const data = res.data?.data;
      dispatch(setUser(data?.user));
      dispatch(setAccessToken(data?.accessToken));
      dispatch(setRefreshToken(data?.refreshToken));
      toast.success('Logged in successfully');
      router.replace(`/dashboard`);
    } catch (error) {
      console.log(error);
      toast.error('Invalid email or password');
    } finally {
      setIsLoading(false);
    }

    // Simulate API call
    // await new Promise((resolve) => setTimeout(resolve, 1000));
    // localStorage.setItem('isLoggedIn', true);
    // Navigate to phone verification with email as parameter
  };

  return (
    <div className='container flex min-h-screen flex-col py-12'>
      {/* <div className='mb-10 lg:mb-16'>
        <div className='mb-6 flex flex-col items-center justify-center gap-6 space-x-2 sm:flex-row'>
          <Image src={logoImg} width={160} height={60} alt='logo' />
          <h2 className='text-red mb-2 text-center text-3xl font-bold md:text-4xl lg:text-5xl'>
            Seller Central
          </h2>
        </div>
      </div> */}
      <h3 className='mb-8 text-center text-3xl font-bold'>Sign In</h3>

      <div className='mx-auto border-t lg:w-[600px]'>
        <div className='px-4 py-12 sm:px-20'>
          <form className='space-y-6' onSubmit={handleSubmit}>
            <div className='space-y-6'>
              <div>
                <Label htmlFor='credential' className='text-paragraph !pb-1 !text-sm'>
                  Email address or phone number
                </Label>
                <Input
                  id='credential'
                  name='credential'
                  type='text'
                  placeholder='Enter your email or phone number'
                  value={formData.credential}
                  onChange={handleInputChange}
                  className={`mt-1 h-11 px-6 ${errors.credential ? 'border-primary' : ''}`}
                />
                {errors.credential && (
                  <p className='text-primary mt-1 flex items-center gap-2 text-sm'>
                    {' '}
                    <AlertCircle className='h-4 w-4' />
                    {errors.credential}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor='password' className='text-paragraph !pb-1 !text-sm'>
                  Password
                </Label>
                <div className='relative'>
                  <Input
                    id='password'
                    name='password'
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Enter your password'
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`mt-1 h-11 px-6 pr-14 ${errors.password ? 'border-primary' : ''}`}
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword((prev) => !prev)}
                    className='text-primary absolute top-1/2 right-3 -translate-1/2 transform'
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
                <Link
                  href='/forget-password'
                  className='text-primary hover:text-underline mt-1 flex items-center gap-2 text-sm'
                >
                  Forget Password?
                </Link>
                {errors.password && (
                  <p className='text-primary mt-1 flex items-center gap-2 text-sm'>
                    {' '}
                    <AlertCircle className='h-4 w-4' />
                    {errors.password}
                  </p>
                )}
              </div>
            </div>

            <div className='mt-10 space-y-3'>
              <div className='text-sm text-gray-500'>
                Lorem Ipsum is simply dummy text of the{' '}
                <span className='text-primary font-medium'>printing</span> and{' '}
                <span className='text-primary font-medium'>typesetting industry</span>.
              </div>
              <Button
                type='submit'
                disabled={isLoading}
                className='bg-primary hover:bg-primary/90 w-full !py-5 text-white'
              >
                {isLoading ? 'Verifying...' : 'Continue'}
              </Button>
              <p className='text-center text-sm text-gray-600'>
                Don't have an account?{' '}
                <Link href='/signup' className='text-primary hover:text-primary font-medium'>
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
