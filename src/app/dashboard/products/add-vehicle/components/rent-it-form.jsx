'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarIcon, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  addMonths,
  subMonths,
  getYear,
  getMonth,
  isToday,
} from 'date-fns';
import ToggleCard from './toggle-card';

const RentItForm = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [scheduleListingEnabled, setScheduleListingEnabled] = useState(true);

  const years = Array.from({ length: 5 }, (_, i) => String(new Date().getFullYear() + i - 1));
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const [rentPrice, setRentPrice] = useState('200');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [rentPeriod, setRentPeriod] = useState('days');
  const [rentDuration, setRentDuration] = useState('1');
  const [tripDurationEnabled, setTripDurationEnabled] = useState(true);
  const [securityDepositEnabled, setSecurityDepositEnabled] = useState(true);
  // Generate calendar days for the current month
  const generateCalendarDays = () => {
    // Get the start and end of the current month
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);

    // Get the start and end of the calendar (including days from prev/next months)
    const calendarStart = startOfWeek(monthStart);
    const calendarEnd = endOfWeek(monthEnd);

    // Generate all days in the interval
    return eachDayOfInterval({ start: calendarStart, end: calendarEnd }).map((date) => ({
      date,
      dayOfMonth: date.getDate(),
      isCurrentMonth: isSameMonth(date, currentDate),
      isToday: isToday(date),
      price: '$ 200/day',
    }));
  };

  const calendarDays = generateCalendarDays();

  const navigateMonth = (direction) => {
    if (direction === 'prev') {
      setCurrentDate(subMonths(currentDate, 1));
    } else {
      setCurrentDate(addMonths(currentDate, 1));
    }
  };

  const currentMonthName = months[getMonth(currentDate)];
  const currentYearValue = String(getYear(currentDate));

  const handleMonthChange = (month) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(months.indexOf(month));
    setCurrentDate(newDate);
  };

  const handleYearChange = (year) => {
    const newDate = new Date(currentDate);
    newDate.setFullYear(Number.parseInt(year));
    setCurrentDate(newDate);
  };

  return (
    <div className='bg-background'>
      <div className='space-y-6'>
        <ToggleCard
          title='Minimum trip duration'
          checked={tripDurationEnabled}
          onChecked={setTripDurationEnabled}
          description='What is shortest possible driving rental you’ll take?'
        >
          <div className='space-y-4 pt-4'>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div className='flex items-center rounded-lg border border-input'>
                <Input
                  type='number'
                  value={rentDuration}
                  className='border-none font-semibold'
                  onValueChange={(e) => setRentDuration(e.target.value)}
                />
                <span className='text-paragraph'>|</span>
                <Select value={rentPeriod} onValueChange={setRentPeriod}>
                  <SelectTrigger
                    id='period'
                    className='!h-10 w-full rounded-lg border-none py-3 font-semibold shadow-none'
                  >
                    <SelectValue placeholder='Select period' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='days'>Days</SelectItem>
                    <SelectItem value='weeks'>Weeks</SelectItem>
                    <SelectItem value='months'>Months</SelectItem>
                    <SelectItem value='years'>Years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </ToggleCard>
        <ToggleCard
          title='Security deposit '
          checked={securityDepositEnabled}
          onChecked={setSecurityDepositEnabled}
          description='The security deposit is a hold placed on the customer’s credit card. It is released three days after a rental ends, so if charges are required (extra cleaning, fuel not returned full, etc) please contact us as soon as possible.'
        >
          <div className='space-y-4 pt-4 md:w-[50%]'>
            <div className='border-input flex rounded-lg border py-0.5'>
              <div className='flex items-center rounded-l-md px-3'>
                <span className='text-paragraph text-sm'>ZMW</span>
              </div>
              <Input
                id='rentPrice'
                value={rentPrice}
                onChange={(e) => setRentPrice(e.target.value)}
                className='rounded-l-none border-none'
                placeholder='0'
              />
            </div>
          </div>
        </ToggleCard>
        <ToggleCard
          title='Schedule availability'
          checked={scheduleListingEnabled}
          onChecked={setScheduleListingEnabled}
          description='Track bookings for this vehicle'
        >
          <div>
            <div className='space-y-4'>
              {/* Calendar Header */}
              <div className='flex items-center justify-between'>
                <Button
                  variant='ghost'
                  size='sm'
                  onClick={() => navigateMonth('prev')}
                  className='p-2'
                >
                  <ChevronLeft className='h-4 w-4' />
                </Button>

                <div className='flex items-center space-x-4'>
                  <Select value={currentYearValue} onValueChange={handleYearChange}>
                    <SelectTrigger className='w-24'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((year) => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={currentMonthName} onValueChange={handleMonthChange}>
                    <SelectTrigger className='w-32'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  variant='ghost'
                  size='sm'
                  onClick={() => navigateMonth('next')}
                  className='p-2'
                >
                  <ChevronRight className='h-4 w-4' />
                </Button>
              </div>

              {/* Calendar Grid */}
              <div className='grid grid-cols-7'>
                {/* Day headers */}
                {daysOfWeek.map((day) => (
                  <div key={day} className='text-paragraph p-2 text-center text-sm font-medium'>
                    {day}
                  </div>
                ))}

                {/* Calendar days */}
                {calendarDays.map((day, index) => {
                  const isSelected =
                    format(day.date, 'MM/dd/yyyy') === format(selectedDate, 'MM/dd/yyyy');
                  return (
                    <div
                      key={index}
                      className={`outline-input flex min-h-[80px] flex-col justify-between p-2 outline ${day.isCurrentMonth ? 'bg-background' : 'bg-muted/30'} ${isSelected ? 'bg-primary !text-white' : ''} hover:bg-primary/20 cursor-pointer transition-colors`}
                      onClick={() => setSelectedDate(day.date)}
                    >
                      <div
                        className={`text-sm !font-bold ${day.isCurrentMonth ? 'text-foreground' : 'text-paragraph'} ${isSelected ? 'text-white' : ''}`}
                      >
                        {day.dayOfMonth}
                      </div>
                      <div className='mt-1 text-end text-xs'>{day.price}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ToggleCard>
      </div>
    </div>
  );
};

export default RentItForm;
