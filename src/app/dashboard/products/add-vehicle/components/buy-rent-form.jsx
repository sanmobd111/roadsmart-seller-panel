'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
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
import { Separator } from '@/components/ui/separator';
import { format } from 'date-fns';
import ToggleCard from './toggle-card';
import { DatePicker } from '@/components/ui/date-inputs';
import RentItForm from './rent-it-form';
const BuyRentForm = ({ next = true, onNext = () => {} }) => {
  const [listingFormat, setListingFormat] = useState('buy-it-now');
  const [duration, setDuration] = useState('30-days');
  const [price, setPrice] = useState('200');
  const [offerFinance, setOfferFinance] = useState(true);
  const [period, setPeriod] = useState('12-months');
  const [interestRate, setInterestRate] = useState('18');
  const [scheduleListingEnabled, setScheduleListingEnabled] = useState(true);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'MM/dd/yyyy'));
  const [selectedHour, setSelectedHour] = useState('12');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedPeriod, setSelectedPeriod] = useState('AM');

  return (
    <div className='p-6'>
      <div className='space-y-6'>
        <div>
          <h2 className='text-foreground text-2xl font-semibold'>
            {listingFormat === 'buy-it-now' ? 'Pricing' : 'Listing format and pricing'}
          </h2>
          <Separator className='mt-2' />
        </div>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <div className='space-y-2'>
            <Label htmlFor='format' className='text-paragraph text-sm font-medium'>
              Format
            </Label>
            <Select value={listingFormat} onValueChange={setListingFormat}>
              <SelectTrigger id='format' className='!h-10 w-full rounded-lg py-3 shadow-none'>
                <SelectValue placeholder='Select format' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='buy-it-now'>Buy It Now</SelectItem>
                <SelectItem value='rent-it-now'>Rent It Now</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='space-y-2'>
            <Label htmlFor='duration' className='text-paragraph text-sm font-medium'>
              Duration
            </Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger id='duration' className='!h-10 w-full rounded-lg py-3 shadow-none'>
                <SelectValue placeholder='Select duration' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='7-days'>7 Days</SelectItem>
                <SelectItem value='14-days'>14 Days</SelectItem>
                <SelectItem value='30-days'>30 Days</SelectItem>
                <SelectItem value='60-days'>60 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-4 space-y-2 md:grid-cols-2'>
          <div>
            <Label htmlFor='price' className='text-paragraph text-sm font-medium'>
              Price per day
            </Label>
            <div className='border-input flex rounded-lg border py-0.5'>
              <div className='flex items-center rounded-l-md px-3'>
                <span className='text-paragraph text-sm'>ZMW</span>
              </div>
              <Input
                id='price'
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className='rounded-l-none border-none'
                placeholder='0'
              />
            </div>
          </div>
          {listingFormat === 'rent-it-now' && (
            <button className='text-primary cursor-pointer'>Check Availability</button>
          )}
        </div>
        {listingFormat === 'buy-it-now' ? (
          <div className='space-y-6'>
            <ToggleCard
              title='Offer finance'
              checked={offerFinance}
              onChecked={setOfferFinance}
              description='Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
            >
              <div className='space-y-4 pt-4'>
                <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                  <div className='space-y-2'>
                    <Label htmlFor='period' className='text-paragraph text-sm font-medium'>
                      Period
                    </Label>
                    <Select value={period} onValueChange={setPeriod}>
                      <SelectTrigger
                        id='period'
                        className='!h-10 w-full rounded-lg py-3 shadow-none'
                      >
                        <SelectValue placeholder='Select period' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='6-months'>6 Months</SelectItem>
                        <SelectItem value='12-months'>12 Months</SelectItem>
                        <SelectItem value='18-months'>18 Months</SelectItem>
                        <SelectItem value='24-months'>24 Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='interest-rate' className='text-paragraph text-sm font-medium'>
                      Interest rate
                    </Label>
                    <div className='flex'>
                      <Input
                        id='interest-rate'
                        value={interestRate}
                        onChange={(e) => setInterestRate(e.target.value)}
                        className='border-input h-10 rounded-r-none border-r-0 shadow-none'
                        placeholder='0'
                      />
                      <div className='border-input flex items-center rounded-r-md border border-l-0 px-3'>
                        <span className='text-paragraph text-sm'>%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Button variant='ghost' className='text-paragraph hover:text-foreground text-sm'>
                  <Plus className='mr-2 h-4 w-4' />
                  Add period
                </Button>
              </div>
            </ToggleCard>
          </div>
        ) : (
          <div>
            <RentItForm />
          </div>
        )}

        <ToggleCard
          title='Schedule listing'
          checked={scheduleListingEnabled}
          onChecked={setScheduleListingEnabled}
          description='Your listing goes live immediately, unless you select a time and date you want it to
              start.'
        >
          <div className='space-y-4 pt-4'>
            <div className='flex flex-wrap gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='day' className='text-paragraph text-sm font-medium'>
                  Day
                </Label>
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
                    <SelectTrigger className='!h-10 w-full rounded-lg py-3 shadow-none'>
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
                  <span className='text-paragraph'>:</span>
                  <Select value={selectedMinute} onValueChange={setSelectedMinute}>
                    <SelectTrigger className='!h-10 w-full rounded-lg py-3 shadow-none'>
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
                    <SelectTrigger className='!h-10 w-full rounded-lg py-3 shadow-none'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='AM'>AM</SelectItem>
                      <SelectItem value='PM'>PM</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className='text-paragraph text-sm'>PDT</span>
                </div>
              </div>
            </div>
          </div>
        </ToggleCard>

        {next && (
          <div className=''>
            <Button className='sm:px-14' onClick={()=>onNext()}>Next</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyRentForm;
