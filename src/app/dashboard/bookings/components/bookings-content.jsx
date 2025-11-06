'use client';
import { Button, buttonVariants } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import React from 'react';

export function BookingsContents() {
  const [date, setDate] = React.useState(new Date());
  return (
    <div className='flex flex-col gap-11 overflow-x-auto lg:flex-row'>
      <Calendar
        mode='single'
        selected={date}
        onSelect={setDate}
        className='createDiscountBoxShadow flex-1 rounded-t-4xl'
        classNames={{
          months: 'flex flex-col sm:flex-row gap-2',
          month: 'flex flex-col overflow-x-auto flex-1',
          caption:
            'flex justify-center relative items-center w-full bg-primary/10 p-4 sm:p-8 rounded-t-md border-2 border-b-0 border-primary/10 sm:rounded-t-4xl',
          caption_label: 'sm:text-2xl font-medium',
          nav: 'flex items-center gap-1 ',
          nav_button: cn(
            buttonVariants({ variant: 'outline' }),
            'size-7 bg-transparent p-0 opacity-50 hover:opacity-100',
          ),
          nav_button_previous:
            'absolute left-8 border-none !shadow-none cursor-pointer hover:bg-transparent',
          nav_button_next:
            'absolute right-8 border-none !shadow-none cursor-pointer hover:bg-transparent',
          table: 'w-full border-collapse space-x-1 dark:bg-gray-900',
          head_row: 'flex border',
          head_cell:
            'text-muted-foreground w-8 font-semibold text-[0.8rem] sm:w-20 w-10 sm:h-20 h-10 flex items-center justify-center sm:!text-2xl flex-1 border-x-1 text-primary',
          row: 'flex w-full border',
          cell: cn(
            'relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-accent [&:has([aria-selected].day-range-end)]:rounded-r-md sm:w-20 w-10 sm:h-20 h-10 flex items-center justify-center flex-1 border-x-1  ',
          ),
          day: cn(
            buttonVariants({ variant: '_' }),
            'size-8 p-0 font-normal aria-selected:opacity-100 sm:!text-2xl w-full h-full rounded-none cursor-pointer',
          ),
          day_range_start:
            'day-range-start aria-selected:bg-primary aria-selected:text-primary-foreground',
          day_range_end:
            'day-range-end aria-selected:bg-primary aria-selected:text-primary-foreground',
          day_selected:
            'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground w-full h-full !text-xl sm:!text-3xl rounded-none',
          day_today: 'bg-accent text-accent-foreground',
          day_outside:
            'day-outside text-muted-foreground aria-selected:text-muted-foreground sm:!text-2xl',
          day_disabled: 'text-muted-foreground opacity-50',
          day_range_middle: 'aria-selected:bg-accent aria-selected:text-accent-foreground',
          day_hidden: 'invisible',
        }}
      />
      <div className='sm:createDiscountBoxShadow rounded-[30px] bg-white py-10 sm:px-8 xl:w-2/5 dark:bg-gray-900'>
        {/* head  */}
        <div className='mb-5 flex items-center justify-between border-b pb-1'>
          <h6 className='text-paragraph text-lg font-bold'>Available Appointment</h6>
        </div>
        {/* content  */}
        <div className='flex flex-col gap-4'>
          {[{}, {}, {}].map((item, index) => (
            <div
              key={index}
              className='createDiscountBoxShadow flex flex-wrap items-center justify-between gap-5 rounded-2xl p-4'
            >
              <div className='flex gap-4'>
                <span className='mt-1'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='28'
                    height='31'
                    viewBox='0 0 28 31'
                    fill='none'
                  >
                    <path
                      d='M8.83691 2V6.1'
                      stroke='#CA2026'
                      strokeWidth='2.23636'
                      strokeMiterlimit='10'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M19.7627 2V6.1'
                      stroke='#CA2026'
                      strokeWidth='2.23636'
                      strokeMiterlimit='10'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M2.6875 11.6875H25.9208'
                      stroke='#CA2026'
                      strokeWidth='2.23636'
                      strokeMiterlimit='10'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M26.6 10.8802V22.4969C26.6 26.5969 24.55 29.3302 19.7667 29.3302H8.83333C4.05 29.3302 2 26.5969 2 22.4969V10.8802C2 6.78021 4.05 4.04688 8.83333 4.04688H19.7667C24.55 4.04688 26.6 6.78021 26.6 10.8802Z'
                      stroke='#CA2026'
                      strokeWidth='2.23636'
                      strokeMiterlimit='10'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M19.3497 17.988H19.3619'
                      stroke='#CA2026'
                      strokeWidth='2.98182'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M19.3497 22.0896H19.3619'
                      stroke='#CA2026'
                      strokeWidth='2.98182'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M14.2891 17.988H14.3014'
                      stroke='#CA2026'
                      strokeWidth='2.98182'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M14.2891 22.0896H14.3014'
                      stroke='#CA2026'
                      strokeWidth='2.98182'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M9.2393 17.988H9.25158'
                      stroke='#CA2026'
                      strokeWidth='2.98182'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M9.2393 22.0896H9.25158'
                      stroke='#CA2026'
                      strokeWidth='2.98182'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
                <div>
                  <h6 className='text-paragraph font-semibold'>08:00 am - 09:00 am</h6>
                  <small className='text-small'>0 Time slots available</small>
                </div>
              </div>
              <Button className={'px-4'} variant={item.status ? 'primary' : 'outline'}>
                Unavailable
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
