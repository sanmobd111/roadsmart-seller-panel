'use client';
import { Info, ShoppingBag } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';

const options = [
  {
    value: 'dynamic',
    title: 'Dynamic',
    description: 'Add taxes to total at checkout',
  },
  {
    value: 'no taxes',
    title: "Don't add taxes",
    description: "Total won't include taxes",
  },
  {
    value: 'add-taxes',
    title: 'Add Taxes',
    description: 'Will be added to total at checkout',
  },
];

export function DutiesTaxesModal() {
  const [selected, setSelected] = useState('add-taxes');
  const selectedOption = options.find((opt) => opt.value === selected);

  return (
    <div className='space-y-4 p-4'>
      <div className='border-primary/30 bg-primary/5 rounded-lg border p-3'>
        <div className='flex items-start gap-2'>
          <Info className='text-primary mt-0.5 h-4 w-4' />
          <p className='text-primary text-sm'>Add international regions to collect duties</p>
        </div>
      </div>

      <div className='card-box !p-4'>
        <div className='border-input mb-2 flex items-center justify-between border-b pb-1'>
          <span className='font-medium '>Domestic taxes</span>
          <span className='bg-primary/5 text-primary rounded px-2 py-1 text-xs'>Collecting</span>
        </div>

        <div className='p-4'>
          <label className='mb-2 block text-sm font-medium '>Taxes</label>
          <Select value={selected} onValueChange={setSelected}>
            <SelectTrigger className='h-10 w-full'>
              <SelectValue placeholder='Select an option'>{selectedOption?.title}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div>
                    <p>{option.title}</p>
                    <p className='text-muted-foreground text-xs'>{option.description}</p>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className='card-box !p-4'>
        <div className='border-input mb-2 flex items-center justify-between border-b pb-1'>
          <span className='font-medium '>Checkout preview</span>
          <span className='text-paragraph text-sm'>Zambia</span>
        </div>

        <div className='space-y-3 rounded-lg p-4'>
          <div className='flex items-center gap-3'>
            <div className=''>
              <ShoppingBag className='text-primary'/>
            </div>
            <div className='flex-1 space-y-1.5'>
              <div className='h-2 w-32 rounded bg-gray-200'></div>
              <div className='h-2 w-20 rounded bg-gray-200'></div>
            </div>
            <span className='font-medium'>ZK 100.00</span>
          </div>

          <div className='flex justify-between text-sm'>
            <span className='text-paragraph'>Shipping</span>
            <span>ZK 10.00</span>
          </div>

          <div className='flex justify-between border-t pt-2 text-lg font-medium'>
            <span>Total</span>
            <span>ZK 110.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
