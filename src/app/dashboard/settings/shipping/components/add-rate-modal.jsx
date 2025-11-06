'use client';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
const regionData = [
  {
    region: 'Africa',
    countries: [
      { name: 'Algeria', flag: '🇩🇿' },
      { name: 'Angola', flag: '🇦🇴' },
      { name: 'Ascension Island', flag: '🇦🇴' },
      { name: 'Benin', flag: '🇧🇯' },
      { name: 'Botswana', flag: '🇧🇼' },
      { name: 'British Indian Ocean Territory', flag: '🇮🇴' },
      { name: 'Burkina Faso', flag: '🇧🇫' },
      { name: 'Burundi', flag: '🇧🇮' },
      { name: 'Cameroon', flag: '🇨🇲' },
      { name: 'Cape Verde', flag: '🇨🇻' },
    ],
  },
  {
    region: 'Asia',
    countries: [
      { name: 'China', flag: '🇨🇳' },
      { name: 'India', flag: '🇮🇳' },
      { name: 'Japan', flag: '🇯🇵' },
    ],
  },
  {
    region: 'Europe',
    countries: [
      { name: 'Germany', flag: '🇩🇪' },
      { name: 'France', flag: '🇫🇷' },
      { name: 'Italy', flag: '🇮🇹' },
    ],
  },
  {
    region: 'North America',
    countries: [
      { name: 'United States', flag: '🇺🇸' },
      { name: 'Canada', flag: '🇨🇦' },
      { name: 'Mexico', flag: '🇲🇽' },
    ],
  },
  {
    region: 'Oceania',
    countries: [
      { name: 'Australia', flag: '🇦🇺' },
      { name: 'New Zealand', flag: '🇳🇿' },
    ],
  },
  {
    region: 'South America',
    countries: [
      { name: 'Brazil', flag: '🇧🇷' },
      { name: 'Argentina', flag: '🇦🇷' },
    ],
  },
];

export default function AddRateModal() {
  return (
    <div className='space-y-4 p-4'>
      <ShippingRateModal />
      <AddRate />
    </div>
  );
}

export function ShippingRateModal() {
  const [expandedRegions, setExpandedRegions] = useState([]);

  const toggleRegion = (region) => {
    setExpandedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region],
    );
  };

  return (
    <>
      <div>
        <label className='mb-1 block text-sm'>Zone name</label>
        <Input placeholder='CBD Lusaka' />
        <p className='text-paragraph mt-1 text-xs'>Customers won't see this</p>
      </div>

      <div>
        <label className='mb-1 block text-sm'>Shipping zones</label>

        <Input placeholder='Search countries and regions to ship to' className='mb-2' />
        <div className='max-h-48 overflow-y-auto rounded-lg border'>
          {regionData.map((region) => (
            <div key={region.region}>
              <div
                className='flex cursor-pointer items-center justify-between rounded-md p-3 hover:bg-gray-50 dark:hover:bg-gray-900'
                onClick={() => toggleRegion(region.region)}
              >
                <div className='flex items-center gap-3'>
                  <Checkbox />
                  <div className='text-paragraph flex gap-2 font-medium'>
                    <div className='text-paragraph w-fit rounded bg-gradient-to-r from-red-500 to-red-400 px-2 py-1 text-xs'>
                      {region?.region?.slice(0, 2).toUpperCase()}
                    </div>
                    {region.region}
                  </div>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='text-paragraph text-sm'>
                    0/{region.countries.length} states/provinces
                  </span>
                  <Button variant='ghost' size='sm'>
                    {expandedRegions.includes(region.region) ? (
                      <ChevronDown className='h-4 w-4' />
                    ) : (
                      <ChevronRight className='h-4 w-4' />
                    )}
                  </Button>
                </div>
              </div>

              {expandedRegions.includes(region.region) && (
                <div className='ml-6 space-y-2'>
                  {region.countries.map((country) => (
                    <div
                      key={country.name}
                      className='flex items-center gap-3 rounded p-2 hover:bg-gray-50'
                    >
                      <Checkbox />
                      <span className='text-lg'>{country.flag}</span>
                      <span className='text-gray-900'>{country.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <p className='text-primary mt-2 text-sm hover:underline'>
          Add more countries/regions in Markets
        </p>
      </div>
    </>
  );
}

export function AddRate() {
  return (
    <div className='space-y-4'>
      <div>
        <label className='mb-1 block text-sm'>Rate type</label>
        <Select defaultValue='flat'>
          <SelectTrigger className='border-border w-full shadow-none'>
            <SelectValue placeholder='Use flat rate' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='flat'>Use flat rate</SelectItem>
            <SelectItem value='calculated'>Use calculated rate</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className='mb-1 block text-sm'>Shipping rate</label>
        <Select defaultValue='custom'>
          <SelectTrigger className='border-border w-full shadow-none'>
            <SelectValue placeholder='Custom' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='custom'>Custom</SelectItem>
            <SelectItem value='standard'>Standard</SelectItem>
            <SelectItem value='express'>Express</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className='mb-1 block text-sm'>Custom rate name</label>
        <Input placeholder='Next day shipping' defaultValue='Next day shipping' />
      </div>

      <div>
        <label className='mb-1 block text-sm'>Custom delivery description (optional)</label>
        <Input placeholder='Ships next day' defaultValue='Ships next day' />
      </div>

      <div>
        <label className='mb-1 block text-sm'>Price</label>
        <div className='relative'>
          <span className='text-paragraph absolute top-1/2 left-3 -translate-y-1/2 transform'>
            ZK
          </span>
          <Input className='pl-10' defaultValue='500.00' />
        </div>
      </div>

      <div>
        <p className='text-primary text-sm hover:underline'>Remove conditional pricing</p>

        <RadioGroup defaultValue='order' className='mt-2'>
          <div className='flex items-center space-x-2'>
            <RadioGroupItem value='weight' id='weight' />
            <Label htmlFor='weight'>Based on item weight</Label>
          </div>
          <div className='flex items-center space-x-2'>
            <RadioGroupItem value='order' id='order' />
            <Label htmlFor='order'>Based on order price</Label>
          </div>
        </RadioGroup>
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div>
          <label className='mb-1 block text-sm'>Minimum price</label>
          <div className='relative'>
            <span className='text-paragraph absolute top-1/2 left-3 -translate-y-1/2 transform'>
              ZK
            </span>
            <Input className='pl-10' defaultValue='100.00' />
          </div>
        </div>
        <div>
          <label className='mb-1 block text-sm'>Maximum price</label>
          <div className='relative'>
            <span className='text-paragraph absolute top-1/2 left-3 -translate-y-1/2 transform'>
              ZK
            </span>
            <Input className='pl-10' defaultValue='1000.00' />
          </div>
        </div>
      </div>

      <div>
        <label className='mb-1 block text-sm'>Checkout preview</label>
        <div className='rounded-lg border p-4'>
          <div className='flex items-center'>
            <div className='bg-primary mr-2 h-4 w-4 rounded-full'></div>
            <div>
              <p className='font-medium'>Next day shipping</p>
              <p className='text-paragraph text-sm'>Ships next day</p>
            </div>
            <p className='ml-auto font-medium'>ZK 500.00</p>
          </div>
        </div>
      </div>
    </div>
  );
}
