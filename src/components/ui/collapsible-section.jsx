'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

export function CollapsibleSection({ title, children, className, defaultOpen = true, ...props }) {
  return (
    <Accordion
      type='single'
      collapsible
      defaultValue={defaultOpen ? 'item-1' : ''}
      className={cn('border-border w-full overflow-hidden rounded-[30px] border', className)}
      {...props}
    >
      <AccordionItem value='item-1' className='overflow-hidden'>
        <AccordionTrigger className='bg-primary/10 hover:bg-primary/10 action-trigger flex cursor-pointer items-center justify-between px-8 py-5 dark:bg-gray-900'>
          <h3 className='text-tc-heading text-xl font-bold'>{title}</h3>
        </AccordionTrigger>
        <AccordionContent className='bg-card p-8 dark:bg-gray-900/80'>{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
