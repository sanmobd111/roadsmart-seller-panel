import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function AddOverride() {
  return (
    <>
      <div className='p-6'>
        <div className='card-box'>
          {/* Add tax override for */}
          <div className='mb-6'>
            <label className='mb-3 block text-sm font-medium text-gray-700'>
              Add tax override for:
            </label>
            <RadioGroup defaultValue='products' className='flex gap-6'>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='products' id='products' />
                <label htmlFor='products' className='cursor-pointer text-sm '>
                  Products
                </label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='shipping' id='shipping' />
                <label htmlFor='shipping' className='cursor-pointer text-sm '>
                  Shipping
                </label>
              </div>
            </RadioGroup>
          </div>

          {/* Collection selection */}
          <div className='mb-6'>
            <p className='text-paragraph mb-3'>
              Select a collection to apply the tax override to. You can also{' '}
              <Link href='#' className='text-blue-600 hover:underline'>
                create a new collection
              </Link>
              .
            </p>
            <Select>
              <SelectTrigger className='!h-9 shadow-none border-border'>
                <SelectValue placeholder='Select collection' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='collection1'>Collection 1</SelectItem>
                <SelectItem value='collection2'>Collection 2</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location and Tax rate */}
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='mb-1 block text-sm font-medium text-gray-700'>Location</label>
              <Select defaultValue='zambia'>
                <SelectTrigger className='w-full !h-9 shadow-none border-border'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='zambia'>Zambia</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className='mb-1 block text-sm font-medium text-gray-700'>Tax rate</label>
              <div className='flex items-center gap-2'>
                <Input type='number' placeholder='16' className='text-center' />
                <span className='text-gray-600'>%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
