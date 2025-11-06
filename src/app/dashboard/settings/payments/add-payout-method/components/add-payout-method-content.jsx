'use client';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Building2 } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export function SettingsPayoutMethodAddContent() {
  const [step, setStep] = React.useState(1);
  return (
    <div className='space-y-8'>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href='/'>Account</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Payments & payouts</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {step === 1 && (
        <div className='card-box space-y-8'>
          <div className=''>
            <h3 className='text-heading mb-2 text-lg font-semibold'>Let's add a payout method</h3>
            <p className='text-paragraph mb-6 text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          <div className='w-full sm:w-[500px]'>
            <Label className='!mb-2 !text-sm'>Billing Country/reason</Label>
            <Select defaultValue='zb'>
              <SelectTrigger className='!h-[41px] w-full pl-10'>
                <SelectValue placeholder='Select country' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='us'>United States</SelectItem>
                <SelectItem value='zb'>Zambia</SelectItem>
                <SelectItem value='ca'>Canada</SelectItem>
                <SelectItem value='uk'>United Kingdom</SelectItem>
                <SelectItem value='au'>Australia</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className=''>
            <h3 className='text-heading mb-1 text-sm font-semibold'>Let's add a payout method</h3>
            <p className='text-paragraph mb-6 text-xs'>Lorem Ipsum is simply dummy text</p>
          </div>

          <RadioGroup defaultValue='option-one'>
            <div className='flex w-full items-center justify-between space-x-2 rounded-xl border p-5 sm:w-[500px]'>
              <Label htmlFor='option-one'>
                <Building2 className='bg-primary/10 text-primary h-14 w-14 rounded-lg p-3.5' />
                <div>
                  <h6 className='text-sm font-medium'>International wire transfer</h6>
                  <ul className='text-paragraph ml-4 list-disc text-xs'>
                    <li>3-7 business days</li>
                    <li>Fees may apply</li>
                  </ul>
                </div>
              </Label>
              <RadioGroupItem value='option-one' id='option-one' />
            </div>
          </RadioGroup>

          <Button className={'sm:w-40'} onClick={() => setStep(2)}>
            Continue
          </Button>
        </div>
      )}
      {step === 2 && (
        <div className='card-box space-y-8'>
          <div className=''>
            <h3 className='text-heading mb-2 text-lg font-semibold'>Add the bank account holder</h3>
            <p className='text-paragraph mb-6 text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          <div className='w-full sm:w-[500px]'>
            <Label className='!mb-2 !text-sm'>Whose bank account is it?</Label>
            <Select defaultValue='Davy-Nanduba'>
              <SelectTrigger className='!h-[41px] w-full pl-10'>
                <SelectValue placeholder='Select country' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Davy-Nanduba'>Davy Nanduba</SelectItem>
                <SelectItem value='John-Doe'>John Doe</SelectItem>
              </SelectContent>
            </Select>
            <p className='text-small mt-1 text-xs'>Lorem, ipsum dolor sit amet consectetur</p>
          </div>

          <div className='flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'} variant={'outline'} onClick={() => setStep(1)}>
              Back
            </Button>
            <Button className={'sm:w-40'} onClick={() => setStep(3)}>
              Next
            </Button>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className='card-box space-y-8'>
          <div className=''>
            <h3 className='text-heading mb-2 text-lg font-semibold'>Add some more information</h3>
            <p className='text-paragraph mb-6 text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          <div className='w-full lg:w-[1024px]'>
            <div className=''>
              <div className='mb-4 flex flex-col items-center gap-4 md:flex-row'>
                <div className='w-full md:w-1/2'>
                  <Label className='!mb-2 !text-sm'>Street Address</Label>
                  <Input />
                </div>
                <div className='w-full md:w-1/2'>
                  <Label className='!mb-2 !text-sm'>Street Address 2 (Optional)</Label>
                  <Input />
                </div>
              </div>
              <div className='flex flex-col items-center gap-4 md:flex-row'>
                <div className='w-full md:w-1/2'>
                  <Label className='!mb-2 !text-sm'>City</Label>
                  <Input />
                </div>
                <div className='flex w-full flex-col items-center gap-4 md:w-1/2 md:flex-row'>
                  <div className='w-full md:w-1/2'>
                    <Label className='!mb-2 !text-sm'>State</Label>
                    <Input />
                  </div>
                  <div className='w-full md:w-1/2'>
                    <Label className='!mb-2 !text-sm'>Zip Code</Label>
                    <Input />
                  </div>
                </div>
              </div>
            </div>
            <p className='text-small mt-2 text-xs'>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Temporibus, placeat
              doloribus culpa nulla laudantium maxime,
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'} variant={'outline'} onClick={() => setStep(2)}>
              Back
            </Button>
            <Button className={'sm:min-w-40'}>Continue with world pay</Button>
          </div>
        </div>
      )}
    </div>
  );
}
