'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Info, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export const CheckoutSettingsContent = () => {
  const [contactMethod, setContactMethod] = useState('phone');
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [regionOption, setRegionOption] = useState('recommended');

  const [showTippingOptions, setShowTippingOptions] = useState(true);
  const [hideTippingUntilChosen, setHideTippingUntilChosen] = useState(true);
  const [preset1, setPreset1] = useState('10');
  const [preset2, setPreset2] = useState('15');
  const [preset3, setPreset3] = useState('20');

  // State for address collection
  const [addressOption, setAddressOption] = useState('different');

  // State for validation options
  const [validateShippingAddress, setValidateShippingAddress] = useState(true);
  const [dontUseShippingAsBilling, setDontUseShippingAsBilling] = useState(false);

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='card-box'>
        {/* Top section */}
        <div className='mb-2 flex items-center gap-3'>
          <h1 className='text-heading text-lg font-medium'>Configurations</h1>
          <Badge
            variant='secondary'
            className='bg-gray-100 text-xs font-medium text-gray-700 hover:bg-gray-100'
          >
            New
          </Badge>
          <div className='flex h-4 w-4 items-center justify-center rounded-full bg-gray-200'>
            <span className='text-xs font-bold text-gray-500'>i</span>
          </div>
        </div>

        {/* Subtitle */}
        <p className='text-small mb-6 text-gray-500'>Customize checkout and customer accounts</p>

        {/* Main configuration section */}
        <div className='mb-3 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <h2 className='text-heading text-base font-medium'>My Store configuration</h2>
            <Badge
              variant='secondary'
              className='bg-green-100 px-2 py-1 text-xs font-semibold text-green-800 hover:bg-green-100'
            >
              Live
            </Badge>
          </div>

          <div className='flex items-center gap-2'>
            <Button variant='ghost' size='sm' className='h-8 w-8 p-0 hover:bg-gray-100'>
              <MoreHorizontal className='h-4 w-4 text-gray-500' />
            </Button>
            <Button
              variant='outline'
              size='sm'
              className='border-gray-200 text-sm font-medium hover:bg-gray-50'
            >
              Duplicate
            </Button>
            <Button
              size='sm'
            >
              Customize
            </Button>
          </div>
        </div>

        {/* Last saved timestamp */}
        <p className='text-small text-gray-500'>Last saved: Dec 27 at 8:38 am</p>
      </div>

      <div className='space-y-8'>
        {/* Customer Contact Method */}
        <div className='card-box'>
          <div>
            <h4 className='text-heading mb-4 text-lg font-medium'>
              Customer contact method
            </h4>
            <p className='text-small mb-2'>
              The contact method customers enter at checkout and receive order and shipping{' '}
              <Link href={''} className='text-primary underline'>
                notifications
              </Link>
            </p>
          </div>
          <div className='space-y-4 mb-2'>
            <RadioGroup value={contactMethod} onValueChange={setContactMethod}>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='phone' id='phone' />
                <Label htmlFor='phone' className='text-paragraph'>
                  Phone number or email
                </Label>
              </div>
              <p className='text-small text-muted-foreground ml-6 mb-2'>
                To send SMS Update. You need install an{' '}
                <span className='text-primary underline'>SMS App</span>
              </p>

              <div className='flex items-center space-x-2 mb-1'>
                <RadioGroupItem value='email' id='email' />
                <Label htmlFor='email' className='text-paragraph'>
                  Email
                </Label>
              </div>

              <div className='ml-6 space-y-2'>
                <div className='flex items-center space-x-2'>
                  <Checkbox id='link' className='rounded' />
                  <Label htmlFor='link' className='text-small'>
                    Show a link for customers to track their order with{' '}
                    <span className='text-primary underline'>Shop</span>
                  </Label>
                </div>
                <p className='text-small text-muted-foreground pl-8 text-sm'>
                  Customers will be able to track their order from their email inbox
                </p>
                <div className='flex items-center space-x-2'>
                  <Checkbox id='help' className='rounded' />
                  <Label htmlFor='help' className='text-small'>
                    Require customers to log in to their account before checkout
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>
        </div>

        {/* Customer Information */}
        <div className='card-box space-y-3'>
          <div>
            <CardTitle className='text-heading text-lg font-medium'>Customer information</CardTitle>
          </div>
          <div className='space-y-6'>
            <div className='space-y-4'>
              <h4 className='text-paragraph font-medium'>Full name</h4>
              <RadioGroup className='space-y-2'>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='nameReq' id='nameReq' defaultChecked />
                  <Label htmlFor='nameReq' className='text-paragraph'>
                    Only require first name
                  </Label>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='nameReq1' id='nameReq1' />
                  <Label htmlFor='nameReq1' className='text-paragraph'>
                    Only require first and last name
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className='space-y-4'>
              <h4 className='text-paragraph font-medium'>Company name</h4>
              <RadioGroup className='space-y-2'>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyDont1' id='companyDont1' defaultChecked />
                  <Label htmlFor='companyDont1' className='text-paragraph'>
                    Don't include
                  </Label>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyOptional1' id='companyOptional1' />
                  <Label htmlFor='companyOptional1' className='text-paragraph'>
                    Optional
                  </Label>
                  <Badge variant='outline' className='text-xs'>
                    Recommended
                  </Badge>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyRequired1' id='companyRequired1' />
                  <Label htmlFor='companyRequired1' className='text-paragraph'>
                    Required
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className='space-y-4'>
              <h4 className='text-paragraph font-medium'>Address line 2 (apartment, unit, etc.)</h4>
              <RadioGroup className='space-y-2'>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyDont2' id='companyDont2' defaultChecked />
                  <Label htmlFor='companyDont2' className='text-paragraph'>
                    Don't include
                  </Label>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyOptional2' id='companyOptional2' />
                  <Label htmlFor='companyOptional2' className='text-paragraph'>
                    Optional
                  </Label>
                  <Badge variant='outline' className='text-xs'>
                    Recommended
                  </Badge>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyRequired2' id='companyRequired2' />
                  <Label htmlFor='companyRequired2' className='text-paragraph'>
                    Required
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className='space-y-4'>
              <h4 className='text-paragraph font-medium'>Shipping address phone number</h4>
              <RadioGroup className='space-y-2'>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyDont3' id='companyDont3' defaultChecked />
                  <Label htmlFor='companyDont3' className='text-paragraph'>
                    Don't include
                  </Label>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyOptional3' id='companyOptional3' />
                  <Label htmlFor='companyOptional3' className='text-paragraph'>
                    Optional
                  </Label>
                  <Badge variant='outline' className='text-xs'>
                    Recommended
                  </Badge>
                </div>
                <div className='flex items-center space-x-2'>
                  <RadioGroupItem value='companyRequired3' id='companyRequired3' />
                  <Label htmlFor='companyRequired3 ' className='text-paragraph'>
                    Required
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </div>

        {/* Marketing Options */}
        <div className='card-box space-y-4'>
          <div className='pb-4'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <CardTitle className='text-lg font-medium '>
                  Marketing options
                </CardTitle>
                <Info className='h-4 w-4 text-gray-400' />
              </div>
              <Button variant='outline' size='sm'>
                Customize labels
              </Button>
            </div>
            <p className='mt-1 text-sm text-paragraph'>
              Display a checkbox for customers to sign up for email or SMS marketing
            </p>
          </div>

          <div className='space-y-8'>
            {/* Email Section */}
            <div className='space-y-4'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-6 w-6 items-center justify-center rounded bg-gray-100'>
                    <svg
                      className='h-3.5 w-3.5 text-paragraph'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path d='M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z' />
                      <path d='M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z' />
                    </svg>
                  </div>
                  <span className='font-medium '>Email</span>
                </div>
                <Switch
                  checked={emailEnabled}
                  onCheckedChange={setEmailEnabled}
                  className='data-[state=checked]:bg-primary'
                />
              </div>

              {emailEnabled && (
                <div className='ml-9 space-y-4'>
                  <p className='text-sm text-paragraph'>
                    You can choose to display a preselected checkbox in certain regions
                  </p>

                  <RadioGroup
                    value={regionOption}
                    onValueChange={setRegionOption}
                    className='space-y-3'
                  >
                    <div className='flex items-start space-x-3'>
                      <RadioGroupItem
                        value='recommended'
                        id='recommended'
                        className='mt-0.5 border-gray-300 text-black focus:ring-black'
                      />
                      <div className='grid gap-1.5 leading-none'>
                        <Label
                          htmlFor='recommended'
                          className='cursor-pointer font-medium '
                        >
                          Regions recommended by Shopify
                        </Label>
                        <p className='text-sm text-paragraph'>United States only</p>
                      </div>
                    </div>

                    <div className='flex items-start space-x-3'>
                      <RadioGroupItem
                        value='custom'
                        id='custom'
                        className='mt-0.5 border-gray-300 text-black focus:ring-black'
                      />
                      <div className='grid gap-1.5 leading-none'>
                        <Label
                          htmlFor='custom'
                          className='cursor-pointer font-medium '
                        >
                          Regions you choose
                        </Label>
                        <div className='flex items-center gap-2'>
                          <p className='text-sm text-paragraph'>None selected</p>
                          <Button
                            variant='ghost'
                            size='sm'
                            className='h-auto p-0 text-sm font-normal text-primary hover:bg-blue-50 hover:text-blue-700'
                          >
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              )}
            </div>

            {/* SMS Section */}
            <div className='space-y-4 border-t border-gray-100 pt-6'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-6 w-6 items-center justify-center rounded bg-gray-100'>
                    <svg
                      className='h-3.5 w-3.5 text-paragraph'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path
                        fillRule='evenodd'
                        d='M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z'
                        clipRule='evenodd'
                      />
                    </svg>
                  </div>
                  <span className='font-medium '>SMS</span>
                </div>
                <Switch
                  checked={smsEnabled}
                  onCheckedChange={setSmsEnabled}
                  className='data-[state=checked]:bg-primary'
                />
              </div>

              <div className='ml-9'>
                <p className='text-sm text-paragraph'>
                  To launch SMS campaigns, you need to install an{' '}
                  <Link
                    href='#'
                    className='h-auto p-2 text-sm font-normal text-primary underline hover:text-primary'
                  >
                    SMS App
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2nd section  */}
        <div className='space-y-6'>
          {/* Tipping Section */}
          <div className='card-box space-y-6'>
            <div className='pb-3'>
              <div className='flex items-center gap-2 pb-2'>
                <CardTitle className='text-base font-medium'>Tipping</CardTitle>
                <Info className='h-4 w-4 text-gray-500' />
              </div>
              <CardDescription>
                Customers can choose between 3 presets or enter a custom amount
              </CardDescription>
            </div>
            <div className='space-y-4'>
              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='show-tipping'
                  checked={showTippingOptions}
                  onCheckedChange={(checked) => setShowTippingOptions(checked)}
                />
                <label
                  htmlFor='show-tipping'
                  className='text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
                >
                  Show tipping options at checkout
                </label>
              </div>

              <div className='grid grid-cols-3 gap-4'>
                <div>
                  <p className='mb-2 text-sm'>Preset 1</p>
                  <div className='relative'>
                    <Input
                      type='text'
                      value={preset1}
                      onChange={(e) => setPreset1(e.target.value)}
                      className='pr-8'
                    />
                    <span className='absolute top-1/2 right-3 -translate-y-1/2 text-gray-500'>
                      %
                    </span>
                  </div>
                </div>
                <div>
                  <p className='mb-2 text-sm'>Preset 2</p>
                  <div className='relative'>
                    <Input
                      type='text'
                      value={preset2}
                      onChange={(e) => setPreset2(e.target.value)}
                      className='pr-8'
                    />
                    <span className='absolute top-1/2 right-3 -translate-y-1/2 text-gray-500'>
                      %
                    </span>
                  </div>
                </div>
                <div>
                  <p className='mb-2 text-sm'>Preset 3</p>
                  <div className='relative'>
                    <Input
                      type='text'
                      value={preset3}
                      onChange={(e) => setPreset3(e.target.value)}
                      className='pr-8'
                    />
                    <span className='absolute top-1/2 right-3 -translate-y-1/2 text-gray-500'>
                      %
                    </span>
                  </div>
                </div>
              </div>

              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='hide-tipping'
                  checked={hideTippingUntilChosen}
                  onCheckedChange={(checked) => setHideTippingUntilChosen(checked)}
                />
                <label
                  htmlFor='hide-tipping'
                  className='text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
                >
                  Hide tipping options until customers choose to add a tip
                </label>
              </div>
            </div>
          </div>

          {/* Address Collection Preferences */}
          <div className='card-box'>
            <div className='pb-3'>
              <div className='flex items-center gap-2'>
                <CardTitle className='text-base mb-2 font-medium'>
                  Address collection preferences
                </CardTitle>
                <Info className='h-4 w-4 text-gray-500' />
              </div>
            </div>
            <div>
              <RadioGroup
                value={addressOption}
                onValueChange={setAddressOption}
                className='space-y-4'
              >
                <div className='flex items-start space-x-2'>
                  <RadioGroupItem value='different' id='different' className='mt-1' />
                  <div className='grid gap-1.5'>
                    <div className='flex items-center gap-2'>
                      <label htmlFor='different' className='text-sm leading-none font-medium'>
                        Allow shipping and billing address to be different
                      </label>
                      <Badge
                        variant='outline'
                        className='bg-gray-200 text-xs text-gray-700 hover:bg-gray-200'
                      >
                        Recommended
                      </Badge>
                    </div>
                    <p className='text-sm text-gray-500'>
                      Uses shipping address as billing address by default for faster checkout
                    </p>
                  </div>
                </div>

                <div className='flex items-start space-x-2'>
                  <RadioGroupItem value='match' id='match' className='mt-1' />
                  <div className='grid gap-1.5'>
                    <label htmlFor='match' className='text-sm leading-none font-medium'>
                      Require shipping and billing address to match
                    </label>
                    <p className='text-sm text-gray-500'>
                      Only recommended for stores with a high amount of fraudulent orders, and is
                      best paired with Address Verification Services.
                      <Link href='#' className='ml-1 text-primary hover:underline'>
                        Learn more about AVS
                      </Link>
                    </p>
                  </div>
                </div>
              </RadioGroup>

              <div className='mt-4 space-y-4'>
                <div className='flex items-start space-x-2'>
                  <Checkbox
                    id='validate-shipping'
                    checked={validateShippingAddress}
                    onCheckedChange={(checked) => setValidateShippingAddress(checked)}
                    className='mt-1'
                  />
                  <div className='grid gap-1.5'>
                    <label htmlFor='validate-shipping' className='text-sm leading-none font-medium'>
                      Validate shipping address
                    </label>
                    <p className='text-sm text-gray-500'>
                      Minimize failed deliveries by offering suggestions when customers enter an
                      invalid shipping address.
                      <Link href='#' className='ml-1 text-primary hover:underline'>
                        View coverage
                      </Link>
                    </p>
                  </div>
                </div>

                <div className='flex items-start space-x-2'>
                  <Checkbox
                    id='dont-use-shipping'
                    checked={dontUseShippingAsBilling}
                    onCheckedChange={(checked) => setDontUseShippingAsBilling(checked)}
                    className='mt-1'
                  />
                  <div className='grid gap-1.5'>
                    <label htmlFor='dont-use-shipping' className='text-sm leading-none font-medium'>
                      Don't use shipping address as billing address by default
                    </label>
                    <p className='text-sm text-gray-500'>
                      Only recommended for stores that sell mostly gifts
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Language */}
          <div className='card-box'>
            <div className='pb-3'>
              <CardTitle className='text-base font-medium'>Checkout language</CardTitle>
            </div>
            <div className='flex items-center justify-between'>
              <span className='text-sm'>English</span>
              <Button variant='outline' size='sm'>
                Edit checkout content
              </Button>
            </div>
          </div>

          {/* Checkout Rules */}
          <div className='card-box'>
            <div className='pb-3'>
              <div className='flex items-center gap-2'>
                <CardTitle className='text-base font-medium'>Checkout rules</CardTitle>
                <Info className='h-4 w-4 text-gray-500' />
              </div>
            </div>
            <div className='space-y-4'>
              <p className='text-sm text-paragraph'>
                Rules set parameters for how the cart or checkout responds to different customer
                scenarios. You can set product limits, perform age verification and more.
              </p>
              <p className='text-sm text-paragraph'>
                There are no apps installed with rules for checkout or cart. Visit the
                <Link href='#' className='mx-1 text-primary hover:underline'>
                  Shopify App Store
                </Link>
                to install one.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className='mt-8 flex justify-end'>
        <Button size='lg'>
          <Link href={'/dashboard/settings/checkout/view'}>Save</Link>
        </Button>
      </div>
    </div>
  );
};
