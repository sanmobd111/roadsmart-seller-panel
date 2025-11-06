'use client';

import { format, parse } from 'date-fns';
import { CalendarIcon, Clock } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

// Simple Date Picker
export function DatePicker({
  initialDate,
  onChange,
  placeholder = 'Pick a date',
  disabled,
  className,
  buttonClassName,
  popoverClassName,
  calendarClassName,
  iconClassName,
  icon = true,
  customIcon,
}) {
  // Always store as Date object
  const [date, setDate] = useState(initialDate instanceof Date ? initialDate : null);

  const handleDateSelect = useCallback(
    (selectedDate) => {
      // Ensure we're working with a Date object
      if (selectedDate instanceof Date) {
        setDate(selectedDate);

        if (onChange) {
          // Return Date object to parent component
          onChange(selectedDate);
        }
      }
    },
    [onChange],
  );

  return (
    <div className={cn('flex flex-col', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={'outline'}
            className={cn(
              'w-[240px] pl-3 text-left font-normal',
              !date && 'text-muted-foreground',
              buttonClassName,
            )}
          >
            {date ? format(date, 'PPP') : <span>{placeholder}</span>}
            {!icon && customIcon && <>{customIcon}</>}
            {icon && <CalendarIcon className={cn('ml-auto h-4 w-4 opacity-50', iconClassName)} />}
          </Button>
        </PopoverTrigger>
        <PopoverContent className={cn('w-auto p-0', popoverClassName)} align='start'>
          <Calendar
            mode='single'
            selected={date}
            onSelect={handleDateSelect}
            disabled={disabled}
            initialFocus
            className={calendarClassName}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

// Time Picker
export function TimePicker({
  initialTime,
  onChange,
  placeholder = 'Pick a time',
  className,
  buttonClassName,
  popoverClassName,
  selectClassName,
  icon = true,
  customIcon,
}) {
  // Initialize with a Date object
  const [timeDate, setTimeDate] = useState(() => {
    if (initialTime instanceof Date) return initialTime;
    if (typeof initialTime === 'string' && initialTime) {
      try {
        // Try to parse the string time into a Date object
        return parse(initialTime, 'HH:mm', new Date());
      } catch (e) {
        console.error('Invalid time format:', e);
      }
    }
    // Default to current date with time set to 12:00
    const now = new Date();
    now.setHours(12, 0, 0, 0);
    return now;
  });

  const [isOpen, setIsOpen] = useState(false);

  const hours = useMemo(
    () => Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0')),
    [],
  );
  const minutes = useMemo(
    () => Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0')),
    [],
  );

  const [selectedHour, setSelectedHour] = useState(() =>
    timeDate ? timeDate.getHours().toString().padStart(2, '0') : '12',
  );

  const [selectedMinute, setSelectedMinute] = useState(() =>
    timeDate ? timeDate.getMinutes().toString().padStart(2, '0') : '00',
  );

  useEffect(() => {
    if (selectedHour && selectedMinute) {
      // Create a new Date object with the selected time
      const newTimeDate = new Date();
      newTimeDate.setHours(
        Number.parseInt(selectedHour, 10),
        Number.parseInt(selectedMinute, 10),
        0,
        0,
      );

      setTimeDate(newTimeDate);

      if (onChange) {
        // Return Date object to parent component
        onChange(newTimeDate);
      }
    }
  }, [selectedHour, selectedMinute, onChange]);

  const handleHourChange = useCallback((value) => setSelectedHour(value), []);
  const handleMinuteChange = useCallback((value) => setSelectedMinute(value), []);

  return (
    <div className={cn('flex flex-col', className)}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant={'outline'}
            className={cn(
              'w-[240px] pl-3 text-left font-normal',
              !timeDate && 'text-muted-foreground',
              buttonClassName,
            )}
          >
            {timeDate ? format(timeDate, 'h:mm a') : <span>{placeholder}</span>}
            {icon && customIcon ? customIcon : <Clock className='ml-auto h-4 w-4 opacity-50' />}
          </Button>
        </PopoverTrigger>
        <PopoverContent className={cn('w-[280px] p-3', popoverClassName)} align='start'>
          <div className='flex justify-between space-x-2'>
            <div className='flex flex-1 flex-col space-y-1'>
              <label className='text-sm font-medium'>Hour</label>
              <Select
                value={selectedHour}
                onValueChange={handleHourChange}
                className={selectClassName}
              >
                <SelectTrigger className={'w-full'}>
                  <SelectValue placeholder='Hour' />
                </SelectTrigger>
                <SelectContent className='max-h-[200px]'>
                  {hours.map((hour) => (
                    <SelectItem key={hour} value={hour}>
                      {format(parse(hour, 'HH', new Date()), 'h a')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className='flex flex-1 flex-col space-y-1'>
              <label className='text-sm font-medium'>Minute</label>
              <Select
                value={selectedMinute}
                onValueChange={handleMinuteChange}
                className={selectClassName}
              >
                <SelectTrigger className={'w-full'}>
                  <SelectValue placeholder='Minute' />
                </SelectTrigger>
                <SelectContent className='max-h-[200px]'>
                  {minutes.map((minute) => (
                    <SelectItem key={minute} value={minute}>
                      {minute}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className='mt-4 flex justify-end'>
            <Button size='sm' onClick={() => setIsOpen(false)}>
              Done
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

// Date Time Picker
export function DateTimePicker({
  initialDateTime,
  onChange,
  placeholder = 'Pick date & time',
  className,
  buttonClassName,
  popoverClassName,
  tabsClassName,
  calendarClassName,
  selectClassName,
  icon = true,
  customIcon,
}) {
  // Always store as Date object
  const [dateTime, setDateTime] = useState(() => {
    return initialDateTime instanceof Date ? initialDateTime : null;
  });

  const [isOpen, setIsOpen] = useState(false);

  const hours = useMemo(
    () => Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0')),
    [],
  );
  const minutes = useMemo(
    () => Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0')),
    [],
  );

  // Initialize hour and minute from the dateTime if it exists
  const [selectedHour, setSelectedHour] = useState(() =>
    dateTime ? dateTime.getHours().toString().padStart(2, '0') : '12',
  );

  const [selectedMinute, setSelectedMinute] = useState(() =>
    dateTime ? dateTime.getMinutes().toString().padStart(2, '0') : '00',
  );

  // Handle date selection
  const handleDateSelect = useCallback(
    (selectedDate) => {
      if (selectedDate instanceof Date) {
        // Create a new date with the selected date but preserve the time
        const newDateTime = new Date(selectedDate);

        // If we already have a dateTime, copy its time
        if (dateTime) {
          newDateTime.setHours(dateTime.getHours(), dateTime.getMinutes(), 0, 0);
        } else {
          // Otherwise use the selected hour/minute
          newDateTime.setHours(
            Number.parseInt(selectedHour, 10),
            Number.parseInt(selectedMinute, 10),
            0,
            0,
          );
        }

        setDateTime(newDateTime);

        if (onChange) {
          onChange(newDateTime);
        }
      }
    },
    [dateTime, onChange, selectedHour, selectedMinute],
  );

  // Handle time changes
  useEffect(() => {
    if (dateTime && selectedHour && selectedMinute) {
      // Create a new date object with the same date but updated time
      const newDateTime = new Date(dateTime);
      newDateTime.setHours(
        Number.parseInt(selectedHour, 10),
        Number.parseInt(selectedMinute, 10),
        0,
        0,
      );

      setDateTime(newDateTime);

      if (onChange) {
        // Return Date object to parent component
        onChange(newDateTime);
      }
    }
  }, [selectedHour, selectedMinute, onChange]);

  const handleHourChange = useCallback((value) => setSelectedHour(value), []);
  const handleMinuteChange = useCallback((value) => setSelectedMinute(value), []);

  return (
    <div className={cn('flex flex-col', className)}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant={'outline'}
            className={cn(
              'w-[240px] pl-3 text-left font-normal',
              !dateTime && 'text-muted-foreground',
              buttonClassName,
            )}
          >
            {dateTime ? format(dateTime, `PPP 'at' h:mm a`) : <span>{placeholder}</span>}
            {icon && customIcon ? (
              customIcon
            ) : (
              <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className={cn('w-auto p-0', popoverClassName)} align='start'>
          <Tabs defaultValue='date' className={tabsClassName}>
            <TabsList className='grid w-full grid-cols-2'>
              <TabsTrigger value='date'>Date</TabsTrigger>
              <TabsTrigger value='time'>Time</TabsTrigger>
            </TabsList>
            <TabsContent value='date' className='p-0'>
              <Calendar
                mode='single'
                selected={dateTime}
                onSelect={handleDateSelect}
                initialFocus
                className={calendarClassName}
              />
            </TabsContent>
            <TabsContent value='time' className='p-4'>
              <div className='flex justify-between space-x-2'>
                <div className='flex flex-1 flex-col space-y-1'>
                  <label className='text-sm font-medium'>Hour</label>
                  <Select
                    value={selectedHour}
                    onValueChange={handleHourChange}
                    className={selectClassName}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Hour' />
                    </SelectTrigger>
                    <SelectContent className='max-h-[200px]'>
                      {hours.map((hour) => (
                        <SelectItem key={hour} value={hour}>
                          {format(parse(hour, 'HH', new Date()), 'h a')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className='flex flex-1 flex-col space-y-1'>
                  <label className='text-sm font-medium'>Minute</label>
                  <Select
                    value={selectedMinute}
                    onValueChange={handleMinuteChange}
                    className={selectClassName}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Minute' />
                    </SelectTrigger>
                    <SelectContent className='max-h-[200px]'>
                      {minutes.map((minute) => (
                        <SelectItem key={minute} value={minute}>
                          {minute}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          <div className='flex justify-end p-3'>
            <Button size='sm' onClick={() => setIsOpen(false)}>
              Done
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

// Date Range Picker
export function DateRangePicker({
  initialDateRange,
  onChange,
  placeholder = 'Pick a date range',
  className,
  buttonClassName,
  popoverClassName,
  calendarClassName,
  icon = true,
  customIcon,
}) {
  // Ensure we're working with Date objects in the range
  const [dateRange, setDateRange] = useState({
    from: initialDateRange?.from instanceof Date ? initialDateRange.from : undefined,
    to: initialDateRange?.to instanceof Date ? initialDateRange.to : undefined,
  });

  const handleDateRangeSelect = useCallback(
    (range) => {
      // Ensure both from and to are Date objects if they exist
      const newRange = {
        from: range?.from instanceof Date ? range.from : undefined,
        to: range?.to instanceof Date ? range.to : undefined,
      };

      setDateRange(newRange);

      if (onChange) {
        // Return object with Date objects to parent component
        onChange(newRange);
      }
    },
    [onChange],
  );

  return (
    <div className={cn('flex flex-col', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={'outline'}
            className={cn(
              'w-[300px] pl-3 text-left font-normal',
              !dateRange.from && 'text-muted-foreground',
              buttonClassName,
            )}
          >
            {dateRange.from ? (
              dateRange.to ? (
                `${format(dateRange.from, 'PPP')} - ${format(dateRange.to, 'PPP')}`
              ) : (
                format(dateRange.from, 'PPP')
              )
            ) : (
              <span>{placeholder}</span>
            )}
            {icon && customIcon ? (
              customIcon
            ) : (
              <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className={cn('w-auto p-0', popoverClassName)} align='start'>
          <Calendar
            mode='range'
            selected={dateRange}
            onSelect={handleDateRangeSelect}
            numberOfMonths={2}
            initialFocus
            className={calendarClassName}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

// Month Picker
export function MonthPicker({
  initialMonth,
  onChange,
  placeholder = 'Pick a month',
  className,
  buttonClassName,
  popoverClassName,
  selectClassName,
  monthButtonClassName,
  startYear = 1961,
  icon = true,
  customIcon,
}) {
  // Always store as Date object
  const [month, setMonth] = useState(initialMonth instanceof Date ? initialMonth : null);
  const [isOpen, setIsOpen] = useState(false);
  const [year, setYear] = useState(
    initialMonth instanceof Date ? initialMonth.getFullYear() : new Date().getFullYear(),
  );

  const months = useMemo(
    () => [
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
    ],
    [],
  );

  const handleMonthSelect = useCallback(
    (monthIndex) => {
      // Create a Date object for the first day of the selected month
      const selectedDate = new Date(year, monthIndex, 1);
      setMonth(selectedDate);
      setIsOpen(false);

      if (onChange) {
        // Return Date object to parent component
        onChange(selectedDate);
      }
    },
    [onChange, year],
  );

  // Generate years from startYear to current year
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const years = useMemo(
    () =>
      Array.from({ length: currentYear - startYear + 1 }, (_, i) =>
        (startYear + i).toString(),
      ).reverse(),
    [currentYear, startYear],
  );

  return (
    <div className={cn('flex flex-col', className)}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant={'outline'}
            className={cn(
              'w-[240px] pl-3 text-left font-normal',
              !month && 'text-muted-foreground',
              buttonClassName,
            )}
          >
            {month ? format(month, 'MMMM yyyy') : <span>{placeholder}</span>}
            {icon && customIcon ? (
              customIcon
            ) : (
              <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className={cn('w-[280px] p-0', popoverClassName)} align='start'>
          <div className='border-b p-3 dark:border-gray-700'>
            <div className='flex items-center justify-between'>
              <Select
                value={year.toString()}
                onValueChange={(value) => setYear(Number.parseInt(value, 10))}
                className={selectClassName}
              >
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select Year' />
                </SelectTrigger>
                <SelectContent className='max-h-[200px]'>
                  {years.map((yearValue) => (
                    <SelectItem key={yearValue} value={yearValue}>
                      {yearValue}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className='grid grid-cols-3 gap-2 p-3'>
            {months.map((monthName, index) => {
              const isSelected =
                month && month.getMonth() === index && month.getFullYear() === year;
              return (
                <Button
                  key={monthName}
                  variant={isSelected ? 'default' : 'outline'}
                  className={cn(
                    'h-9 justify-center text-xs',
                    isSelected &&
                      'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
                    monthButtonClassName,
                  )}
                  onClick={() => handleMonthSelect(index)}
                >
                  {monthName.substring(0, 3)}
                </Button>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
