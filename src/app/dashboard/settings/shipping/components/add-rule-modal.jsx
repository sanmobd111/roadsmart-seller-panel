'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GripVertical, MoreHorizontal } from 'lucide-react';

export default function AddRuleModal() {
  return (
    <div className='space-y-4 p-4'>
      <div>
        <label className='mb-1 block text-sm'>Rule name</label>
        <Input placeholder='Use ranked locations' defaultValue='Use ranked locations' />
      </div>

      <p className='text-paragraph text-sm'>
        Use groups to rank collections of locations. All locations in the same group share the same
        ranking.
      </p>

      <div className='rounded-lg border'>
        <div className='flex items-center justify-between border-b p-4'>
          <div className='flex items-center'>
            <GripVertical className='mr-2 h-5 w-5 text-gray-400' />
            <span>Location group</span>
          </div>
          <button>
            <MoreHorizontal className='h-5 w-5 text-gray-400' />
          </button>
        </div>

        <div className='p-4'>
          <div className='flex flex-wrap gap-2'>
            <div className='flex items-center rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-900'>
              <GripVertical className='mr-1 h-4 w-4 text-gray-400' />
              <span className='text-sm'>Lusaka Province</span>
            </div>
            <div className='flex items-center rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-900'>
              <GripVertical className='mr-1 h-4 w-4 text-gray-400' />
              <span className='text-sm'>Ndola Store</span>
            </div>
          </div>
        </div>
      </div>

      <div className='flex justify-center'>
        <Button variant='outline'>Add location group</Button>
      </div>
    </div>
  );
}
