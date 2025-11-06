'use client';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Eye } from 'lucide-react';
import { useState } from 'react';

const page = () => {
  const [selectedPosition, setSelectedPosition] = useState('bottom-center');
  return (
    <div>
      <BasicDashboardHeader title={'Cookie Banner'} backBtn/>
      <div className='mb-6 rounded-lg bg-white dark:bg-gray-900'>
        <div className='card-box mb-6'>
          <h3 className='mb-4 font-medium'>Regions and content</h3>
          <div className='border-border mb-4 rounded-lg border bg-white p-4 dark:bg-gray-800'>
            <div className='mb-2 flex items-center justify-between'>
              <div>
                <h4 className='font-medium'>Use automated settings</h4>
                <p className='text-paragraph text-sm'>
                  Keep regions and content in sync with latest recommendations
                </p>
              </div>
              <Switch />
            </div>
          </div>
          <div className='bg-primary/5 flex items-center rounded-lg p-4'>
            <Eye className='text-paragraph mr-3 h-5 w-5' />
            <p className='text-paragraph text-sm'>
              The cookie banner will be visible when you add regions that require it
            </p>
          </div>
        </div>

        <div className='card-box mb-6'>
          <Tabs defaultValue='banner'>
            <TabsList className='bg-primary/5'>
              <TabsTrigger value='banner' className='data-[state=active]:bg-white'>
                Cookie banner
              </TabsTrigger>
              <TabsTrigger value='preferences' className='data-[state=active]:bg-white'>
                Cookie preferences
              </TabsTrigger>
            </TabsList>
            <TabsContent value='banner' className='border-border mt-4 rounded-lg border p-4'>
              <div className='space-y-4'>
                <div>
                  <h4 className='mb-2 font-medium'>We value your privacy</h4>
                  <p className='text-paragraph text-sm'>
                    We use cookies and other technologies to personalize your experience, perform
                    marketing, and collect analytics. Learn more in our Privacy Policy.
                  </p>
                </div>
                <div className='flex items-center gap-2'>
                  <button className='text-paragraph text-sm underline'>Manage preferences</button>
                  <div className='flex-1'></div>
                  <button className='border-border rounded border px-4 py-2'>Accept</button>
                  <button className='border-border rounded border px-4 py-2'>Decline</button>
                </div>
              </div>
            </TabsContent>
            <TabsContent value='preferences' className='mt-4'>
              <div className='border-border rounded-lg border'>
                <div className='border-border flex items-center justify-between border-b p-4'>
                  <h4 className='font-medium'>Cookie preferences</h4>
                  <button className=''>&times;</button>
                </div>
                <div className='p-4'>
                  <div className='mb-4 flex justify-between'>
                    <button className='border-border rounded border px-4 py-2'>Accept all</button>
                    <button className='border-border rounded border px-4 py-2'>Decline all</button>
                    <button className='border-border rounded border px-4 py-2'>
                      Save my choices
                    </button>
                  </div>
                  <div className='mb-4'>
                    <h5 className='mb-2 font-medium'>You control your data</h5>
                    <p className='text-paragraph text-sm'>
                      Learn more about the cookies we use, and choose which cookies to allow.
                    </p>
                  </div>
                  <div className='space-y-4'>
                    <div className='flex items-start gap-3'>
                      <Checkbox id='required' checked disabled />
                      <div>
                        <Label htmlFor='required' className='font-medium'>
                          Required
                        </Label>
                        <p className='text-paragraph text-sm'>
                          These cookies are necessary for the site to function properly, including
                          capabilities like logging in and adding items to the cart.
                        </p>
                      </div>
                    </div>
                    <div className='flex items-start gap-3'>
                      <Checkbox id='personalization' />
                      <div>
                        <Label htmlFor='personalization' className='font-medium'>
                          Personalization
                        </Label>
                        <p className='text-paragraph text-sm'>
                          These cookies store details about your actions to personalize your next
                          visit to the website.
                        </p>
                      </div>
                    </div>
                    <div className='flex items-start gap-3'>
                      <Checkbox id='marketing' />
                      <div>
                        <Label htmlFor='marketing' className='font-medium'>
                          Marketing
                        </Label>
                        <p className='text-paragraph text-sm'>
                          These cookies are used to optimize marketing communications and show you
                          ads on other sites.
                        </p>
                      </div>
                    </div>
                    <div className='flex items-start gap-3'>
                      <Checkbox id='analytics' />
                      <div>
                        <Label htmlFor='analytics' className='font-medium'>
                          Analytics
                        </Label>
                        <p className='text-paragraph text-sm'>
                          These cookies help us understand how you interact with the site. We use
                          this data to identify areas to improve.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className='card-box mb-6'>
          <h3 className='mb-4 font-medium'>Colors</h3>
          <RadioGroup defaultValue='light' className='space-y-2'>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='light' value='light' />
              <Label htmlFor='light' className=''>
                Light
              </Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='dark' value='dark' />
              <Label htmlFor='dark' className=''>
                Dark
              </Label>
            </div>
            <div className='flex items-center space-x-2'>
              <RadioGroupItem id='custom' value='custom' />
              <Label htmlFor='custom' className=''>
                Custom
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className='card-box mb-6'>
          <div className='mb-4 flex items-center justify-between'>
            <h3 className='font-medium'>Position</h3>
            <button className='flex items-center'>
              <Eye className='mr-1 h-5 w-5' />
              View
            </button>
          </div>
          <p className='text-paragraph mb-4'>
            Choose how the cookie banner should be positioned in the online store
          </p>
          <div className='grid grid-cols-3 gap-4'>
            <div className={cn('border-border flex flex-col items-center rounded-lg border p-4 cursor-pointer', selectedPosition === 'center' && 'bg-primary/5')} onClick={() => setSelectedPosition('center')}>
              <div className='bg-primary/10 mb-2 h-4 w-16'></div>
              <span className='text-paragraph text-sm'>Center</span>
            </div>
            <div className={cn('border-border flex flex-col items-center rounded-lg border p-4 cursor-pointer', selectedPosition === 'bottom-full' && 'bg-primary/5')} onClick={() => setSelectedPosition('bottom-full')}>
              <div className='bg-primary/10 mb-2 h-4 w-full'></div>
              <span className='text-paragraph text-sm'>Bottom full-width</span>
            </div>
            <div className={cn('border-border flex flex-col items-center rounded-lg border p-4 cursor-pointer', selectedPosition === 'bottom-center' && 'bg-primary/5')} onClick={() => setSelectedPosition('bottom-center')}>
              <div className='bg-primary/20 mb-2 h-4 w-16'></div>
              <span className='text-paragraph text-sm'>Bottom center</span>
            </div>
            <div className={cn('border-border flex flex-col items-center rounded-lg border p-4 cursor-pointer', selectedPosition === 'bottom-left' && 'bg-primary/5')} onClick={() => setSelectedPosition('bottom-left')}>
              <div className='bg-primary/10 mb-2 h-4 w-16 self-start'></div>
              <span className='text-paragraph text-sm'>Bottom left</span>
            </div>
            <div className={cn('border-border flex flex-col items-center rounded-lg border p-4 cursor-pointer', selectedPosition === 'bottom-right' && 'bg-primary/5')} onClick={() => setSelectedPosition('bottom-right')}>
              <div className='bg-primary/10 mb-2 h-4 w-16 self-end'></div>
              <span className='text-paragraph text-sm'>Bottom right</span>
            </div>
          </div>
        </div>

        <div className='card-box'>
          <div className='mb-4 flex items-center justify-between'>
            <h3 className='font-medium'>Checkout</h3>
            <button className='flex items-center'>
              <Eye className='mr-1 h-5 w-5' />
              View
            </button>
          </div>
          <div className='mb-4 flex items-center justify-between'>
            <p className='text-paragraph'>Show cookie banner in checkout</p>
            <Switch />
          </div>
          <div className='bg-primary/5 flex items-center rounded-lg border-l-4 border-amber-500 p-4'>
            <p className='text-paragraph text-sm'>This may reduce checkout conversion rate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
