'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CollapsibleSection({
  title,
  description,
  children,
  defaultOpen = false,
  icon,
  border = true,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={cn(border && 'card-box !px-3 !py-4', 'rounded-lg')}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='dark:hover:bg-gray-700 flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-gray-50 rounded-lg'
      >
        <div className='flex items-center gap-3'>
          {icon && <div className='text-paragraph'>{icon}</div>}
          <div>
            <h3 className='font-medium'>{title}</h3>
            {description && <p className='text-paragraph mt-1 text-sm'>{description}</p>}
          </div>
        </div>
        {isOpen ? (
          <ChevronDown className='text-paragraph h-5 w-5' />
        ) : (
          <ChevronRight className='text-paragraph h-5 w-5' />
        )}
      </button>
      {isOpen && <div className={cn(border && 'border-t')}>{children}</div>}
    </div>
  );
}
