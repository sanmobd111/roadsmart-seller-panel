'use client';

import {
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  MonthPicker,
  TimePicker,
} from '@/components/ui/date-inputs';
import { format } from 'date-fns';
import { useState } from 'react';

export default function DateInputs() {
  // All state variables now store Date objects (or objects containing Date objects)
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [dateTime, setDateTime] = useState(null);
  const [dateRange, setDateRange] = useState({ from: null, to: null });
  const [month, setMonth] = useState(null);

  return (
    <main className='min-h-screen p-8 transition-colors dark:bg-gray-900'>
      <div className='mx-auto w-full max-w-3xl space-y-12 rounded-lg bg-white p-8 shadow-md dark:bg-gray-800'>
        <div className='flex items-center justify-between'>
          <h1 className='text-center text-3xl font-bold dark:text-white'>Date Input Components</h1>
        </div>

        <div className='space-y-6'>
          <h2 className='border-b pb-2 text-xl font-semibold dark:border-gray-700 dark:text-white'>
            Date Picker
          </h2>
          <div className='flex flex-col space-y-2'>
            <DatePicker placeholder='Select a date' onChange={setDate} />
            <div className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
              Selected: {date ? format(date, 'PPP') : 'None'}
            </div>
          </div>
        </div>

        <div className='space-y-6'>
          <h2 className='border-b pb-2 text-xl font-semibold dark:border-gray-700 dark:text-white'>
            Time Picker
          </h2>
          <div className='flex flex-col space-y-2'>
            <TimePicker placeholder='Select a time' onChange={setTime} />
            <div className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
              Selected: {time ? format(time, 'h:mm a') : 'None'}
            </div>
          </div>
        </div>

        <div className='space-y-6'>
          <h2 className='border-b pb-2 text-xl font-semibold dark:border-gray-700 dark:text-white'>
            Date Time Picker
          </h2>
          <div className='flex flex-col space-y-2'>
            <DateTimePicker placeholder='Select date and time' onChange={setDateTime} />
            <div className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
              Selected: {dateTime ? format(dateTime, "PPP 'at' h:mm a") : 'None'}
            </div>
          </div>
        </div>

        <div className='space-y-6'>
          <h2 className='border-b pb-2 text-xl font-semibold dark:border-gray-700 dark:text-white'>
            Date Range Picker
          </h2>
          <div className='flex flex-col space-y-2'>
            <DateRangePicker placeholder='Select date range' onChange={setDateRange} />
            <div className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
              From: {dateRange.from ? format(dateRange.from, 'PPP') : 'None'}
              <br />
              To: {dateRange.to ? format(dateRange.to, 'PPP') : 'None'}
            </div>
          </div>
        </div>

        <div className='space-y-6'>
          <h2 className='border-b pb-2 text-xl font-semibold dark:border-gray-700 dark:text-white'>
            Month Picker
          </h2>
          <div className='flex flex-col space-y-2'>
            <MonthPicker placeholder='Select a month' onChange={setMonth} startYear={1961} />
            <div className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
              Selected: {month ? format(month, 'MMMM yyyy') : 'None'}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
