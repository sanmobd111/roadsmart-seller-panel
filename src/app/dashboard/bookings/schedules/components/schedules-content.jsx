'use client';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker, TimePicker } from '@/components/ui/date-inputs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronDown, Copy, Minus, Plus } from 'lucide-react';
import React from 'react';

export function SchedulesContent() {
  const [open, setOpen] = React.useState(false);
  const [availability, setAvailability] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('Other');

  return (
    <div className='flex flex-col gap-4'>
      <h1 className='text-heading text-lg font-bold'>
        {availability ? 'Availability' : 'Schedules'}
      </h1>
      {/* controls  */}
      <div className='flex flex-wrap gap-2'>
        <Button
          className={'bg-primary/10 text-heading hover:bg-primary/20 border-0 shadow-none sm:w-40'}
          onClick={() => setAvailability(false)}
        >
          Working hour
        </Button>
        <Button className={'sm:w-40'} variant={'outline'} onClick={() => setAvailability(true)}>
          Holidays
        </Button>
        <Button
          onClick={() => setOpen(true)}
          variant={'ghost'}
          className={'border-0 shadow-none sm:w-40'}
        >
          Create schedule
        </Button>
      </div>
      {/* contents  */}
      <div className='mt-8 flex flex-col gap-9 lg:flex-row'>
        {/* left side  */}
        {availability ? (
          <div className='bg-white transition-colors dark:bg-gray-900'>
            <div className='space-y-6 p-6'>
              {/* Holidays heading */}
              <h1 className='mb-4 text-lg font-normal text-gray-900 dark:text-gray-100'>
                Holidays
              </h1>

              {/* First paragraph */}
              <p className='mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400'>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                Ipsum has been the industry's standard dummy text ever since the 1500s, when an
                unknown printer took a galley of type and scrambled it to make a type specimen book.
              </p>

              {/* Pink background section */}
              <div className='mb-6 rounded-sm bg-rose-50 p-4 dark:bg-rose-950/20'>
                <p className='text-sm leading-relaxed text-gray-600 dark:text-gray-400'>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                  Ipsum has been the industry's standard dummy text ever since the 1500s, when an
                  unknown printer took a galley of type and scrambled it to make a type specimen
                  book.
                </p>
              </div>

              {/* Tabbed container */}
              <div className='overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700'>
                {/* Tab headers */}
                <div className='flex border-b border-gray-200 dark:border-gray-700'>
                  <button
                    onClick={() => setActiveTab('Other')}
                    className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                      activeTab === 'Other'
                        ? 'border-red-600 bg-white text-red-600 dark:border-red-400 dark:bg-gray-800 dark:text-red-400'
                        : 'border-transparent bg-gray-50 text-gray-500 hover:text-gray-700 dark:bg-gray-800/50 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    Other
                  </button>
                  <button
                    onClick={() => setActiveTab('Change')}
                    className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                      activeTab === 'Change'
                        ? 'border-red-600 bg-white text-red-600 dark:border-red-400 dark:bg-gray-800 dark:text-red-400'
                        : 'border-transparent bg-gray-50 text-gray-500 hover:text-gray-700 dark:bg-gray-800/50 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    Change
                  </button>
                </div>

                {/* Tab content */}
                <div className='bg-white p-4 dark:bg-gray-800'>
                  {activeTab === 'Other' && (
                    <p className='text-sm leading-relaxed text-gray-600 dark:text-gray-400'>
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </p>
                  )}
                  {activeTab === 'Change' && (
                    <p className='text-sm leading-relaxed text-gray-600 dark:text-gray-400'>
                      Change tab content would go here.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white dark:bg-gray-900'>
            <div className='relative mb-5 flex flex-wrap items-center justify-between border-b pb-1'>
              <div className='flex items-center gap-8 px-8 pt-4 pb-2'>
                <div className='flex flex-col items-center justify-center'>
                  <h6 className='text-heading text-md font-bold'>Active on</h6>
                  <Select>
                    <SelectTrigger
                      customArrow={<ChevronDown className='text-primary h-4 w-4' />}
                      className={'!text-xm !text-primary border-0 p-0 shadow-none'}
                    >
                      <SelectValue placeholder='lorem ipsum' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='lorem'>Lorem ipsum</SelectItem>
                      <SelectItem value='dolor'>Dolor sit amet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='flex flex-col items-center justify-center'>
                  <h6 className='text-heading text-md font-bold'>Time Zone</h6>
                  <Select>
                    <SelectTrigger
                      customArrow={<ChevronDown className='text-primary h-4 w-4' />}
                      className={'!text-xm !text-primary border-0 p-0 shadow-none'}
                    >
                      <SelectValue placeholder='lorem ipsum' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='lorem'>Lorem ipsum</SelectItem>
                      <SelectItem value='dolor'>Dolor sit amet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className='flex items-center gap-8 px-8 pt-4 pb-2'>
                <div className='flex items-center gap-2'>
                  <span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='14'
                      height='10'
                      viewBox='0 0 14 10'
                      fill='none'
                    >
                      <path
                        d='M4.33301 1H12.9997'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M4.33301 5H12.9997'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M4.33301 9H12.9997'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M1 1H1.00722'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M1 5H1.00722'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M1 9H1.00722'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                  </span>
                  <span className='text-small text-sm'>List View</span>
                </div>
                <div className='flex items-center gap-2'>
                  <span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='13'
                      height='14'
                      viewBox='0 0 13 14'
                      fill='none'
                    >
                      <path
                        d='M4.05762 1V2.83333'
                        stroke='#CA2026'
                        stroke-miterlimit='10'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M8.94238 1V2.83333'
                        stroke='#CA2026'
                        stroke-miterlimit='10'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M1.30762 5.33594H11.6965'
                        stroke='#CA2026'
                        stroke-miterlimit='10'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M12 4.96962V10.1641C12 11.9974 11.0833 13.2196 8.94444 13.2196H4.05556C1.91667 13.2196 1 11.9974 1 10.1641V4.96962C1 3.13628 1.91667 1.91406 4.05556 1.91406H8.94444C11.0833 1.91406 12 3.13628 12 4.96962Z'
                        stroke='#CA2026'
                        stroke-miterlimit='10'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M8.75728 8.14931H8.76277'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M8.75728 9.98524H8.76277'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M6.49458 8.14931H6.50007'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M6.49458 9.98524H6.50007'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M4.23677 8.14931H4.24226'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M4.23677 9.98524H4.24226'
                        stroke='#CA2026'
                        strokeWidth='1.33333'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                  </span>
                  <span className='text-small text-sm'>Calendar view</span>
                </div>
              </div>
              <span className='absolute top-3 right-3 cursor-pointer hover:animate-spin'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='17'
                  height='17'
                  viewBox='0 0 17 17'
                  fill='none'
                >
                  <path
                    d='M8.49956 10.544C9.62923 10.544 10.545 9.62825 10.545 8.49858C10.545 7.36891 9.62923 6.45312 8.49956 6.45312C7.36988 6.45312 6.4541 7.36891 6.4541 8.49858C6.4541 9.62825 7.36988 10.544 8.49956 10.544Z'
                    stroke='#CA2026'
                    strokeWidth='1.36364'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M13.5455 10.5455C13.4547 10.7511 13.4276 10.9792 13.4677 11.2004C13.5078 11.4216 13.6133 11.6257 13.7705 11.7864L13.8114 11.8273C13.9382 11.9539 14.0387 12.1043 14.1074 12.2699C14.176 12.4354 14.2113 12.6128 14.2113 12.792C14.2113 12.9712 14.176 13.1487 14.1074 13.3142C14.0387 13.4798 13.9382 13.6302 13.8114 13.7568C13.6847 13.8836 13.5343 13.9842 13.3688 14.0528C13.2032 14.1214 13.0258 14.1568 12.8466 14.1568C12.6674 14.1568 12.4899 14.1214 12.3244 14.0528C12.1589 13.9842 12.0085 13.8836 11.8818 13.7568L11.8409 13.7159C11.6802 13.5587 11.4761 13.4533 11.2549 13.4132C11.0338 13.3731 10.8056 13.4001 10.6 13.4909C10.3983 13.5773 10.2264 13.7208 10.1052 13.9038C9.98407 14.0867 9.91906 14.3011 9.91818 14.5205V14.6364C9.91818 14.998 9.77451 15.3449 9.51878 15.6006C9.26305 15.8563 8.9162 16 8.55455 16C8.19289 16 7.84604 15.8563 7.59031 15.6006C7.33458 15.3449 7.19091 14.998 7.19091 14.6364V14.575C7.18563 14.3493 7.11258 14.1305 6.98126 13.9468C6.84993 13.7632 6.66641 13.6234 6.45455 13.5455C6.2489 13.4547 6.02078 13.4276 5.7996 13.4677C5.57842 13.5078 5.37433 13.6133 5.21364 13.7705L5.17273 13.8114C5.04608 13.9382 4.89569 14.0387 4.73015 14.1074C4.5646 14.176 4.38716 14.2113 4.20795 14.2113C4.02875 14.2113 3.85131 14.176 3.68576 14.1074C3.52022 14.0387 3.36983 13.9382 3.24318 13.8114C3.1164 13.6847 3.01582 13.5343 2.94719 13.3688C2.87857 13.2032 2.84325 13.0258 2.84325 12.8466C2.84325 12.6674 2.87857 12.4899 2.94719 12.3244C3.01582 12.1589 3.1164 12.0085 3.24318 11.8818L3.28409 11.8409C3.44128 11.6802 3.54672 11.4761 3.58682 11.2549C3.62693 11.0338 3.59985 10.8056 3.50909 10.6C3.42266 10.3983 3.27915 10.2264 3.09623 10.1052C2.9133 9.98407 2.69895 9.91906 2.47955 9.91818H2.36364C2.00198 9.91818 1.65513 9.77451 1.3994 9.51878C1.14367 9.26305 1 8.9162 1 8.55455C1 8.19289 1.14367 7.84604 1.3994 7.59031C1.65513 7.33458 2.00198 7.19091 2.36364 7.19091H2.425C2.65068 7.18563 2.86955 7.11258 3.05316 6.98126C3.23677 6.84993 3.37662 6.66641 3.45455 6.45455C3.54531 6.2489 3.57238 6.02078 3.53228 5.7996C3.49217 5.57842 3.38673 5.37433 3.22955 5.21364L3.18864 5.17273C3.06185 5.04608 2.96127 4.89569 2.89265 4.73015C2.82402 4.5646 2.7887 4.38716 2.7887 4.20795C2.7887 4.02875 2.82402 3.85131 2.89265 3.68576C2.96127 3.52022 3.06185 3.36983 3.18864 3.24318C3.31528 3.1164 3.46567 3.01582 3.63122 2.94719C3.79676 2.87857 3.97421 2.84325 4.15341 2.84325C4.33261 2.84325 4.51006 2.87857 4.6756 2.94719C4.84114 3.01582 4.99154 3.1164 5.11818 3.24318L5.15909 3.28409C5.31978 3.44128 5.52387 3.54672 5.74505 3.58682C5.96623 3.62693 6.19435 3.59985 6.4 3.50909H6.45455C6.65621 3.42266 6.82819 3.27915 6.94934 3.09623C7.07048 2.9133 7.13549 2.69895 7.13636 2.47955V2.36364C7.13636 2.00198 7.28003 1.65513 7.53576 1.3994C7.7915 1.14367 8.13834 1 8.5 1C8.86166 1 9.2085 1.14367 9.46424 1.3994C9.71997 1.65513 9.86364 2.00198 9.86364 2.36364V2.425C9.86451 2.6444 9.92952 2.85876 10.0507 3.04168C10.1718 3.22461 10.3438 3.36812 10.5455 3.45455C10.7511 3.54531 10.9792 3.57238 11.2004 3.53228C11.4216 3.49217 11.6257 3.38673 11.7864 3.22955L11.8273 3.18864C11.9539 3.06185 12.1043 2.96127 12.2699 2.89265C12.4354 2.82402 12.6128 2.7887 12.792 2.7887C12.9712 2.7887 13.1487 2.82402 13.3142 2.89265C13.4798 2.96127 13.6302 3.06185 13.7568 3.18864C13.8836 3.31528 13.9842 3.46567 14.0528 3.63122C14.1214 3.79676 14.1568 3.97421 14.1568 4.15341C14.1568 4.33261 14.1214 4.51006 14.0528 4.6756C13.9842 4.84114 13.8836 4.99154 13.7568 5.11818L13.7159 5.15909C13.5587 5.31978 13.4533 5.52387 13.4132 5.74505C13.3731 5.96623 13.4001 6.19435 13.4909 6.4V6.45455C13.5773 6.65621 13.7208 6.82819 13.9038 6.94934C14.0867 7.07048 14.3011 7.13549 14.5205 7.13636H14.6364C14.998 7.13636 15.3449 7.28003 15.6006 7.53576C15.8563 7.7915 16 8.13834 16 8.5C16 8.86166 15.8563 9.2085 15.6006 9.46424C15.3449 9.71997 14.998 9.86364 14.6364 9.86364H14.575C14.3556 9.86451 14.1412 9.92952 13.9583 10.0507C13.7754 10.1718 13.6319 10.3438 13.5455 10.5455Z'
                    stroke='#CA2026'
                    strokeWidth='1.36364'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            {/* content  */}
            <div className='px-8 pt-5 pb-10'>
              <h5 className='text-paragraph text-md font-bold'>Weekly hours</h5>
              <div className='mt-5 space-y-8 overflow-x-auto'>
                {weeklyhours.map((item, index) => (
                  <div key={index} className='flex items-center justify-between gap-10'>
                    <div className='lg::w-2/6 flex w-full items-center gap-4 sm:w-1/6'>
                      <Checkbox defaultChecked={item.availability} />
                      <span className='text-heading font-bold'>{item.day}</span>
                    </div>
                    {item.availability ? (
                      <div className='flex w-full items-center gap-2 sm:w-3/6'>
                        <TimePicker initialTime={''} buttonClassName={'max-w-fit'} />
                        <Minus />
                        <TimePicker initialTime={''} buttonClassName={'max-w-fit'} />
                        <Plus className='w-40 rotate-45' />
                      </div>
                    ) : (
                      <div className='w-full sm:w-3/6'>
                        <span className='text-small'>Unavailable</span>
                      </div>
                    )}
                    <div className='flex w-full items-center gap-4 sm:w-1/6'>
                      <Plus className='cursor-pointer' />
                      <Copy className='cursor-pointer' />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {/* right side  */}
        {!availability && (
          <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-10 xl:w-[645px] dark:bg-gray-900'>
            <div className='mb-5 flex items-center justify-between border-b pb-1'>
              <h6 className='text-heading text-md font-bold'>Available Appointment</h6>
            </div>
            {/* content  */}
            <div>
              <div className='space-y-3'>
                <h6 className='text-heading font-bold'>Date-specific hours</h6>
                <p className='text-small text-sm'>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </p>
                <Button className={'px-10'}>Add date-specific hours</Button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* inspection details modal */}
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Appointment Information'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='w-full'>
            <Label htmlFor='Appointment for' className={'mb-3 !text-sm'}>
              Appointment for
            </Label>
            <Input
              id='Appointment for'
              defaultValue='Majorie Brown'
              className={'h-11 font-bold sm:!pl-8'}
            />
          </div>
          <div className='w-full'>
            <Label htmlFor='Service Name' className={'mb-3 !text-sm'}>
              Service Name
            </Label>
            <Input
              id='Service Name'
              defaultValue='Lorem ipsum'
              className={'h-11 font-bold sm:!pl-8'}
            />
          </div>
          <div className='w-full'>
            <Label htmlFor='Appointment Start Time' className={'mb-3 !text-sm'}>
              Appointment Start Time
            </Label>
            <div className='flex flex-col items-center gap-3 sm:flex-row sm:gap-0'>
              <DatePicker
                initialDate={new Date()}
                buttonClassName={
                  'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-r-none !font-bold'
                }
                className={'w-full'}
              />
              <TimePicker
                initialDate={new Date()}
                buttonClassName={
                  'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-l-none !font-bold'
                }
                className={'w-full'}
              />
            </div>
          </div>
          <div className='w-full'>
            <Label htmlFor='Duration' className={'mb-3 !text-sm'}>
              Duration
            </Label>
            <Input id='Duration' defaultValue='8 hrs' className={'h-11 font-bold sm:!pl-8'} />
          </div>
          <div className='w-full'>
            <Label htmlFor='Appointment Name' className={'mb-3 !text-sm'}>
              Appointment Name
            </Label>
            <Input
              id='Appointment Name'
              defaultValue='Lorem Ipsum'
              className={'h-11 font-bold sm:!pl-8'}
            />
          </div>
          <div className='w-full'>
            <Label htmlFor='Location' className={'mb-3 !text-sm'}>
              Location
            </Label>
            <Input id='Location' defaultValue='Lorem Ipsum' className={'h-11 font-bold sm:!pl-8'} />
          </div>
          <div className='w-full'>
            <Label htmlFor='Address' className={'mb-3 !text-sm'}>
              Address
            </Label>
            <Input id='Address' defaultValue='Lorem Ipsum' className={'h-11 font-bold sm:!pl-8'} />
          </div>
          <div className='w-full'>
            <Label htmlFor='Member' className={'mb-3 !text-sm'}>
              Member
            </Label>
            <Input id='Member' defaultValue='Lorem Ipsum' className={'h-11 font-bold sm:!pl-8'} />
          </div>
          <div className='w-full'>
            <Label htmlFor='Additional Information' className={'mb-3 !text-sm'}>
              Additional Information
            </Label>
            <Input
              id='Additional Information'
              defaultValue='Lorem Ipsum'
              className={'h-11 font-bold sm:!pl-8'}
            />
          </div>
          <div className='w-full'>
            <Label htmlFor='Reminder' className={'mb-3 !text-sm'}>
              Reminder
            </Label>
            <Input id='Reminder' defaultValue='Lorem Ipsum' className={'h-11 font-bold sm:!pl-8'} />
          </div>
        </ModalBody>
        <ModalFooter className={'mt-5 justify-start px-10'}>
          <Button className={'mr-2 w-32'}>Save</Button>
          <Button className={'w-32'} variant={'outline'}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

const weeklyhours = [
  { availability: false, day: 'Sun', start: '10:00', end: '12:00' },
  { availability: true, day: 'Mon', start: '10:00', end: '12:00' },
  { availability: true, day: 'Tue', start: '10:00', end: '12:00' },
  { availability: true, day: 'Wed', start: '10:00', end: '12:00' },
  { availability: true, day: 'Thu', start: '10:00', end: '12:00' },
  { availability: true, day: 'Fri', start: '10:00', end: '12:00' },
  { availability: false, day: 'Sat', start: '10:00', end: '12:00' },
];
