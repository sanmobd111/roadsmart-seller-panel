'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, Plus } from 'lucide-react';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';

const page = () => {
  return (
    <>
      <BasicDashboardHeader title={'Return Rules'} backBtn />
      {/* Return Rules Management Detail View */}
      <div className='card-box mb-6 rounded-lg'>
        <div className='border-border border-b p-5'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center'>
              <h2 className='text-lg font-medium'>Manage return rules</h2>
            </div>
            <Button className=''>Turn on</Button>
          </div>
        </div>

        <div className='border-border border-b p-5'>
          <h3 className='mb-4 font-medium'>Return window</h3>
          <RadioGroup defaultValue='custom' className='space-y-3'>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='14days' value='14days' />
              <Label htmlFor='14days'>14 days</Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='30days' value='30days' />
              <Label htmlFor='30days'>30 days</Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='90days' value='90days' />
              <Label htmlFor='90days'>90 days</Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='unlimited' value='unlimited' />
              <Label htmlFor='unlimited'>Unlimited</Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='custom' value='custom' />
              <Label htmlFor='custom'>Custom days</Label>
            </div>
          </RadioGroup>
          <div className='mt-3 ml-6'>
            <Input className='border-border w-48' placeholder='Enter custom days' />
          </div>
        </div>

        <div className='border-border border-b p-5'>
          <h3 className='mb-2 font-medium'>Return shipping cost</h3>
          <p className='text-paragraph mb-4 text-sm'>
            Does not apply to returns using Point of Sale
          </p>
          <RadioGroup defaultValue='flat-rate' className='space-y-3'>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='customer-provides' value='customer-provides' />
              <Label htmlFor='customer-provides'>Customer provides return shipping</Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='free-return' value='free-return' />
              <Label htmlFor='free-return'>Free return shipping</Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='flat-rate' value='flat-rate' />
              <Label htmlFor='flat-rate'>Flat rate return shipping</Label>
            </div>
          </RadioGroup>
          <div className='mt-3 ml-6 flex items-center gap-2'>
            <span className='text-sm'>ZK</span>
            <Input className='border-border w-20' defaultValue='0.00' />
            <span className='text-sm'>ZMW</span>
          </div>
          <p className='text-paragraph mt-2 ml-6 text-sm'>Amount charged once per return.</p>
        </div>

        <div className='border-border border-b p-5'>
          <h3 className='mb-4 font-medium'>Restocking fee</h3>
          <div className='mb-3 flex items-center space-x-2'>
            <Checkbox id='restocking-fee' defaultChecked />
            <Label htmlFor='restocking-fee'>Charge restocking fee</Label>
          </div>
          <div className='ml-6 flex items-center gap-2'>
            <Input className='border-border w-20' defaultValue='0' />
            <span className='text-sm'>%</span>
          </div>
          <p className='text-paragraph mt-2 ml-6 text-sm'>
            Does not apply to returns using Point of Sale
          </p>
          <p className='text-paragraph mt-4 text-sm'>
            Return rules will only apply to items purchased after the return rules were turned on or
            updated.
          </p>
        </div>

        <div className='p-5'>
          <h3 className='mb-2 font-medium'>Final sale items</h3>
          <p className='text-paragraph mb-4 text-sm'>
            Customers can't request returns for products set as final sale
          </p>
          <RadioGroup defaultValue='specific-products' className='space-y-3'>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='specific-collections' value='specific-collections' />
              <Label htmlFor='specific-collections'>Specific collections</Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='specific-products' value='specific-products' />
              <Label htmlFor='specific-products'>Specific products</Label>
            </div>
          </RadioGroup>
          <Button variant='outline' className='border-border mt-4'>
            <Plus className='mr-2 h-4 w-4' />
            Add final sale product
          </Button>
        </div>

        <div className='border-border border-t p-5'>
          <div className='flex justify-end'>
            <Button>Save</Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
