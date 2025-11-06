'use client';

import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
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
import { ChevronDown, Info } from 'lucide-react';
import { useState } from 'react';

export default function CompleteCheckout() {
  const [formData, setFormData] = useState({
    email: 'davidmukuka@hotmail.com',
    paymentMethod: 'cod',
    address: '22 Mencheni Road, Lusaka, Zambia (Billy Stark)',
    country: 'zambia',
    firstName: 'Billy',
    lastName: 'Stark',
    streetAddress: '22 Mencheni Road',
    apartment: '',
    postalCode: '',
    city: 'Lusaka',
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <BasicDashboardHeader title={'Checkout'} backBtn />
      <div className=''>
        <div className=''>
          <div className='grid gap-8 lg:grid-cols-2'>
            {/* Left Column - Checkout Form */}
            <div className='space-y-6 card-box'>
              {/* Account Section */}
              <div className='space-y-4'>
                <div className='flex items-center justify-between'>
                  <h2 className='text-lg font-medium'>Account</h2>
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </div>
                <div className='text-sm text-paragraph'>{formData.email}</div>
              </div>

              {/* Payment Section */}
              <div className='space-y-4'>
                <h2 className='text-lg font-medium'>Payment</h2>
                <p className='text-sm text-paragraph'>All transactions are secure and encrypted.</p>

                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(value) => handleInputChange('paymentMethod', value)}
                >
                  <div className='rounded-lg border p-4'>
                    <div className='flex items-center space-x-2'>
                      <RadioGroupItem value='cod' id='cod' />
                      <Label htmlFor='cod' className='font-medium'>
                        Cash on Delivery (COD)
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              {/* Billing Address Section */}
              <div className='space-y-4'>
                <h2 className='text-lg font-medium'>Billing address</h2>

                <div className='space-y-4'>
                  {/* Saved Address */}
                  <div>
                    <Label className='text-sm text-paragraph'>Saved addresses</Label>
                    <Select value='saved' onValueChange={() => {}}>
                      <SelectTrigger className='mt-1 w-full shadow-none border-border'>
                        <SelectValue placeholder={formData.address} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='saved'>{formData.address}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Country/Region */}
                  <div>
                    <Label className='text-sm text-paragraph'>Country/Region</Label>
                    <Select
                      value={formData.country}
                      onValueChange={(value) => handleInputChange('country', value)}
                    >
                      <SelectTrigger className='mt-1 w-full shadow-none border-border'>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='zambia'>Zambia</SelectItem>
                        <SelectItem value='zimbabwe'>Zimbabwe</SelectItem>
                        <SelectItem value='botswana'>Botswana</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Name Fields */}
                  <div className='grid grid-cols-2 gap-4'>
                    <div>
                      <Label className='text-sm text-paragraph'>First name (optional)</Label>
                      <Input
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className='mt-1'
                      />
                    </div>
                    <div>
                      <Label className='text-sm text-paragraph'>Last name</Label>
                      <Input
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className='mt-1'
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <Label className='text-sm text-paragraph'>Address</Label>
                    <Input
                      value={formData.streetAddress}
                      onChange={(e) => handleInputChange('streetAddress', e.target.value)}
                      className='mt-1'
                    />
                  </div>

                  {/* Apartment */}
                  <div>
                    <Label className='text-sm text-paragraph'>
                      Apartment, suite, etc. (optional)
                    </Label>
                    <Input
                      value={formData.apartment}
                      onChange={(e) => handleInputChange('apartment', e.target.value)}
                      className='mt-1'
                    />
                  </div>

                  {/* Postal Code and City */}
                  <div className='grid grid-cols-2 gap-4'>
                    <div>
                      <Label className='text-sm text-paragraph'>Postal code (optional)</Label>
                      <Input
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange('postalCode', e.target.value)}
                        className='mt-1'
                      />
                    </div>
                    <div>
                      <Label className='text-sm text-paragraph'>City</Label>
                      <Input
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className='mt-1'
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Complete Order Button */}
              <Button className='w-full'>
                Complete order
              </Button>
            </div>

            {/* Right Column - Order Summary */}
            <div className='card-box'>
              <div>
                <div className='p-6'>
                  {/* Order Item */}
                  <div className='mb-6 flex items-start justify-between'>
                    <div className='flex items-start space-x-3'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-white'>
                        <div className='flex h-6 w-6 items-center justify-center rounded-full bg-gray-800'>
                          <Info className='h-3 w-3 text-white' />
                        </div>
                      </div>
                      <div>
                        <h3 className='text-heading font-medium'>Brake Pad Replacement</h3>
                        <p className='text-paragraph text-sm'>Rear + Vehicle Weight</p>
                      </div>
                    </div>
                    <div className='text-right'>
                      <p className='font-medium'>ZK 2,600.00</p>
                    </div>
                  </div>

                  {/* Divider */}
                  <hr className='mb-4 border-gray-300' />

                  {/* Total */}
                  <div className='flex items-center justify-between'>
                    <span className='text-lg font-medium'>Total</span>
                    <div className='text-right'>
                      <p className='text-sm text-paragraph'>ZMW</p>
                      <p className='text-lg font-bold'>ZK 2,600.00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
