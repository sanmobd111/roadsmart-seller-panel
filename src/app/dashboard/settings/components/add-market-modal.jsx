'use client';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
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

export function AddMarketModal() {
  const [selectedTab, setSelectedTab] = useState('all');
  const [expandedRegions, setExpandedRegions] = useState([]);

  const toggleRegion = (region) => {
    setExpandedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region],
    );
  };

  return (
    <div className='space-y-4 p-6'>
      <div>
        <label className='text-heading mb-2 block text-sm font-medium'>Market name</label>
        <p className='text-paragraph mb-2 text-sm'>Customers won't see this.</p>
        <Input placeholder='e.g. North America' />
      </div>

      <div>
        <div className='mb-4 flex items-center justify-between'>
          <label className='text-heading block text-sm font-medium'>Countries/regions</label>
          <span className='text-paragraph text-sm'>0 of 237 selected</span>
        </div>

        <div className='mb-4 flex gap-2'>
          <Button
            variant={selectedTab === 'all' ? 'default' : 'outline'}
            size='sm'
            onClick={() => setSelectedTab('all')}
          >
            All
          </Button>
          <Button
            variant={selectedTab === 'not-in-market' ? 'default' : 'outline'}
            size='sm'
            onClick={() => setSelectedTab('not-in-market')}
          >
            Not in any market
          </Button>
          <div className='ml-auto'>
            <Button variant='ghost' size='sm'>
              <Search className='h-4 w-4' />
            </Button>
          </div>
        </div>

        <div className='max-h-64 space-y-2 overflow-y-auto'>
          {regionData.map((region) => (
            <div key={region.region}>
              <div
                className='flex cursor-pointer items-center justify-between rounded-md p-3 hover:bg-gray-50 dark:hover:bg-gray-800'
                onClick={() => toggleRegion(region.region)}
              >
                <div className='flex items-center gap-3'>
                  <Checkbox />
                  <span className='text-heading font-medium'>{region.region}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='text-paragraph text-sm'>0/{region.countries.length}</span>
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
                      className='flex items-center gap-3 rounded p-2 hover:bg-gray-50 dark:hover:bg-gray-800'
                    >
                      <Checkbox />
                      <span className='text-lg'>{country.flag}</span>
                      <span className='text-heading'>{country.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
