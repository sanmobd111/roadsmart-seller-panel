'use client';

import * as React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';
import Image from 'next/image';

const Select2 = React.forwardRef(({ className, children, img, ...props }, ref) => (
  <SelectPrimitive.Root {...props}>
    <SelectPrimitive.Trigger
      ref={ref}
      className={cn(
        '!border-border focus:border-primary flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm  placeholder:text-paragraph dark:bg-input/30  focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 font-bold',
        className,
      )}
    >
      <div className='flex items-center gap-2 text-heading'>
        {img && <Image className='h-4 w-4 text-primary' src={img} alt='icon'  />}
        <SelectPrimitive.Value placeholder='Select an option' />
      </div>
      <SelectPrimitive.Icon asChild>
        <ChevronDown className='h-4 w-4 opacity-50' />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        className={cn(
          'animate-in fade-in-80 relative z-50 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-md bg-background text-paragraph shadow-md',
        )}
        position='popper'
        sideOffset={5}
      >
        <SelectPrimitive.Viewport className='max-h-[var(--radix-select-content-available-height)] w-full p-1'>
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  </SelectPrimitive.Root>
));
Select2.displayName = SelectPrimitive.Root.displayName;

const Select2Group = SelectPrimitive.Group;

const Select2Value = SelectPrimitive.Value;

const Select2Trigger = React.forwardRef(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      'border-border focus:border-primary flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm  placeholder:text-paragraph focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className='h-4 w-4 opacity-50' />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
Select2Trigger.displayName = SelectPrimitive.Trigger.displayName;

const Select2Content = React.forwardRef(
  ({ className, children, position = 'popper', ...props }, ref) => (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        ref={ref}
        className={cn(
          'animate-in fade-in-80 border-border relative z-50 min-w-full overflow-hidden rounded-md border bg-background text-paragraph shadow-md',
          position === 'popper' && 'translate-y-1',
          className,
        )}
        position={position}
        {...props}
      >
        <SelectPrimitive.Viewport
          className={cn(
            'p-1',
            position === 'popper' &&
              'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]',
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  ),
);
Select2Content.displayName = SelectPrimitive.Content.displayName;

const Select2Label = React.forwardRef(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('py-1.5 pr-2 pl-8 text-sm font-semibold', className)}
    {...props}
  />
));
Select2Label.displayName = SelectPrimitive.Label.displayName;

const Select2Item = React.forwardRef(({ className, children, value, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    value={value}
    className={cn(
      'relative flex w-full cursor-default items-center rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none select-none focus:bg-[#F3F4F6] focus:text-[#1F2937] data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className,
    )}
    {...props}
  >
    <span className='absolute left-2 flex h-3.5 w-3.5 items-center justify-center'>
      <SelectPrimitive.ItemIndicator>
        <Check className='h-4 w-4' />
      </SelectPrimitive.ItemIndicator>
    </span>

    {/* This text will be used in trigger box */}
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));

Select2Item.displayName = SelectPrimitive.Item.displayName;

const Select2Separator = React.forwardRef(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-[#E5E7EB]', className)}
    {...props}
  />
));
Select2Separator.displayName = SelectPrimitive.Separator.displayName;

export {
  Select2,
  Select2Group,
  Select2Value,
  Select2Trigger,
  Select2Content,
  Select2Label,
  Select2Item,
  Select2Separator,
};
