'use client';

import Link from 'next/link';
import { ArrowLeft, Package, Settings, Search, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';

export default function ProductsPricingPage({ marketName }) {
  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title='Markets' backBtn />
      <div className='flex items-center gap-3'>
        <div>
          <h1 className='text-2xl font-semibold '>Products and pricing</h1>
          <p className='text-paragraph text-sm'>{marketName}</p>
        </div>
      </div>

      {/* Pricing Section */}
      <div className='card-box space-y-4 rounded-lg p-6'>
        <div className='flex items-start gap-2'>
          <h2 className='text-lg font-medium '>Pricing</h2>
          <Info className='mt-1 h-4 w-4 text-gray-400' />
        </div>
        <p className='text-paragraph text-sm'>
          Manage what currency customers in this market will see, and adjust prices for this market
          only.
        </p>

        <div className='space-y-4'>
          <div>
            <label className='mb-2 block text-sm font-medium '>Currency</label>
            <Select defaultValue='zmw'>
              <SelectTrigger className='w-full h-10' disabled>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='zmw'>Zambian Kwacha (ZMW ZK)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='grid grid-cols-3 gap-4'>
            <div className='col-span-2'>
              <label className='mb-2 block text-sm font-medium '>
                Price adjustment
              </label>
              <Select defaultValue='increase'>
                <SelectTrigger className='w-full h-10'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='increase'>Price increase</SelectItem>
                  <SelectItem value='decrease'>Price decrease</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className='mb-2 block text-sm font-medium '>&nbsp;</label>
              <div className='flex'>
                <Input defaultValue='0' className='rounded-r-none' />
                <div className='text-paragraph rounded-r-md border border-l-0 bg-gray-100 px-3 py-2 text-sm'>
                  %
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='rounded-lg border border-primary/20 bg-primary/5 p-4'>
          <div className='flex items-start gap-2'>
            <Settings className='mt-0.5 h-4 w-4 text-primary' />
            <p className='text-sm text-primary'>
              <button className='underline'>Shopify Payments</button> is required to manage
              currency.
            </p>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className='card-box rounded-lg'>
        <div className='border-b p-4'>
          <div className='flex items-center justify-between'>
            <div className='flex gap-2'>
              <Button variant='outline' size='sm'>
                All
              </Button>
              <Button variant='ghost' size='sm'>
                Included (5)
              </Button>
              <Button variant='ghost' size='sm'>
                Excluded (0)
              </Button>
            </div>
            <div className='flex items-center gap-2'>
              <Button variant='ghost' size='sm'>
                <Search className='h-4 w-4' />
              </Button>
              <Button variant='ghost' size='sm'>
                <Settings className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </div>

        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead className='border-b'>
              <tr>
                <th className='p-4 text-left font-medium '>
                  <Checkbox />
                </th>
                <th className='p-4 text-left font-medium '>Product</th>
                <th className='p-4 text-left font-medium '>Publishing</th>
                <th className='p-4 text-left font-medium '>Price</th>
              </tr>
            </thead>
            <tbody className='divide-y'>
              <ProductRow
                name='Brake Pad Replacement'
                variants='3 variants'
                status='Included'
                price='ZK 2,600.00'
              />
              <ProductRow
                name='Brake Repair'
                variants='1 variant'
                status='Included'
                price='ZK 700.00'
              />
              <ProductRow
                name='Brake Shoes'
                variants='1 variant'
                status='Included'
                price='ZK 2,000.00'
              />
              <ProductRow
                name='Struts BMW'
                variants='1 variant'
                status='Included'
                price='ZK 5,000.00'
              />
              <ProductRow
                name='Tune up - scheduled maintenance'
                variants='4 variants'
                status='Included'
                price='ZK 2,000.00'
              />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ProductRow({ name, variants, status, price }) {
  return (
    <tr className='hover:bg-gray-50 dark:hover:bg-gray-700'>
      <td className='p-4'>
        <Checkbox />
      </td>
      <td className='p-4'>
        <div className='flex items-center gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded border bg-gray-200'>
            <Package className='h-4 w-4 text-gray-600' />
          </div>
          <div>
            <div className='font-medium '>{name}</div>
            <button className='text-sm text-primary'>View price</button>
            <span className='text-paragraph text-sm'> • {variants}</span>
          </div>
        </div>
      </td>
      <td className='p-4'>
        <span className=''>{status}</span>
      </td>
      <td className='p-4'>
        <Input defaultValue={price} className='w-32' />
      </td>
    </tr>
  );
}
