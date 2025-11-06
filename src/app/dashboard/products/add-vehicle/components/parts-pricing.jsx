'use client';

import { useState } from 'react';
import { CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { DatePicker } from '@/components/ui/date-inputs';

const PartsPricing = ({onNext}) => {
  const [format, setFormat] = useState('BuyitNow');
  const [itemPrice, setItemPrice] = useState('Lorem');
  const [requireImmediatePayment, setRequireImmediatePayment] = useState(true);
  const [scheduleListingEnabled, setScheduleListingEnabled] = useState(true);
  const [selectedDate, setSelectedDate] = useState('03/04/2025');
  const [selectedHour, setSelectedHour] = useState('12');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedPeriod, setSelectedPeriod] = useState('AM');

  return (
    <div className='bg-background min-h-screen p-6'>
      <div className='mx-auto max-w-5xl'>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>
          {/* Left Column - Main Form */}
          <div className='space-y-6 lg:col-span-2'>
            <div>
              <h2 className='text-foreground text-2xl font-medium'>Pricing</h2>
              <Separator className='mt-2' />
            </div>
            <div className='mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2'>
              <div className='space-y-6'>
                {/* Format Section */}
                <div className='space-y-2'>
                  <Label htmlFor='format' className='text-paragraph text-base font-normal'>
                    Format
                  </Label>
                  <Select value={format} onValueChange={setFormat}>
                    <SelectTrigger
                      id='format'
                      className='!h-10 w-full rounded-lg py-3 font-semibold shadow-none'
                    >
                      <SelectValue placeholder='Select format' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='BuyitNow'>BuyitNow</SelectItem>
                      <SelectItem value='Auction'>Auction</SelectItem>
                      <SelectItem value='FixedPrice'>Fixed Price</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Item Price Section */}
                <div className='space-y-2'>
                  <Label htmlFor='item-price' className='text-paragraph text-base'>
                    Item price
                  </Label>
                  <Input
                    id='item-price'
                    value={itemPrice}
                    onChange={(e) => setItemPrice(e.target.value)}
                    className='border-input h-10 w-full rounded-lg font-semibold'
                    placeholder='Enter price'
                  />
                </div>

                {/* Require Immediate Payment */}
                <div className='flex items-center space-x-2'>
                  <Checkbox
                    id='require-payment'
                    checked={requireImmediatePayment}
                    onCheckedChange={setRequireImmediatePayment}
                    className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
                  />
                  <Label htmlFor='require-payment' className='text-paragraph text-base font-normal'>
                    Require immediate payment
                  </Label>
                </div>
              </div>
              <div>
                <Card className='bg-primary/5 mt-3 border-0 shadow-none'>
                  <CardContent className='space-y-3'>
                    <h3 className='text-paragraph text-base font-semibold'>
                      Sold listings in the last 90 days
                    </h3>
                    <div className='flex items-center justify-between'>
                      <span className='text-paragraph text-sm font-semibold'>
                        Median sold price
                      </span>
                      <span className='text-paragraph text-sm font-medium'>ZMW 130</span>
                    </div>
                    <div className='flex items-center justify-between'>
                      <span className='text-paragraph text-sm font-semibold'>Free postage</span>
                      <span className='text-paragraph text-sm font-medium'>85%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Schedule Listing Section */}
            <Card className='border-border rounded-lg border-2'>
              <CardHeader className='pb-3'>
                <div className='flex items-center justify-between'>
                  <CardTitle className='text-foreground text-base font-medium'>
                    Schedule your listing
                  </CardTitle>
                  <Switch
                    checked={scheduleListingEnabled}
                    onCheckedChange={setScheduleListingEnabled}
                    className='data-[state=checked]:bg-red-600'
                  />
                </div>
                <p className='text-paragraph mt-2 text-sm'>
                  Your listing goes live immediately, unless you select a time and date you want it
                  to start
                </p>
              </CardHeader>
              {scheduleListingEnabled && (
                <CardContent className='space-y-4'>
                  <div className='flex gap-4 flex-wrap'>
                    <div className='space-y-2'>
                      <Label className='text-paragraph text-sm font-medium'>Day</Label>
                      <DatePicker
                        id='Delivery Date'
                        defaultValue='Pick Up'
                        buttonClassName={'h-10 border-input shadow-none pl-5 w-full font-bold'}
                        initialDate={new Date()}
                      />
                    </div>

                    <div className='space-y-2'>
                      <Label className='text-paragraph text-sm font-medium'>Time</Label>
                      <div className='flex items-center space-x-2'>
                        <Select value={selectedHour} onValueChange={setSelectedHour}>
                          <SelectTrigger className='!h-10 w-16 rounded-lg border border-input py-3 font-semibold shadow-none'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 12 }, (_, i) => (
                              <SelectItem key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                {String(i + 1).padStart(2, '0')}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <Select value={selectedMinute} onValueChange={setSelectedMinute}>
                          <SelectTrigger className='!h-10 w-16 rounded-lg border border-input py-3 font-semibold shadow-none'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='00'>00</SelectItem>
                            <SelectItem value='15'>15</SelectItem>
                            <SelectItem value='30'>30</SelectItem>
                            <SelectItem value='45'>45</SelectItem>
                          </SelectContent>
                        </Select>

                        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                          <SelectTrigger className='!h-10 w-16 rounded-lg border border-input py-3 font-semibold shadow-none'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='AM'>AM</SelectItem>
                            <SelectItem value='PM'>PM</SelectItem>
                          </SelectContent>
                        </Select>

                        <span className='text-paragraph text-sm font-medium'>GMT+2</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Next Button */}
            <div className='pt-4'>
              <Button onClick={()=>onNext()} className='rounded-md bg-red-600 lg:px-16 py-2 font-medium text-white hover:bg-red-700'>
                Next
              </Button>
            </div>
          </div>

          {/* Right Column - Market Data */}
          <div className='lg:col-span-1'></div>
        </div>
      </div>
    </div>
  );
};
export default PartsPricing;
