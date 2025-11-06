'use client';

import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const categoryData = [
  {
    id: 1,
    name: 'Cars, Motorcycles & Vehicles',
    subcategories: [
      {
        id: 'cars-subcategory',
        name: 'Cars',
        items: [
          { id: 'bmw', name: 'BMW' },
          { id: 'audi', name: 'Audi' },
          { id: 'mercedes', name: 'Mercedes' },
          { id: 'toyota', name: 'Toyota' },
          { id: 'honda', name: 'Honda' },
        ],
      },
      { id: 'motorcycles', name: 'Motorcycles' },
      { id: 'vans', name: 'Commercial Vehicles' },
    ],
  },
  {
    id: 2,
    name: 'Vehicle Parts & Accessories',
    subcategories: [
      {
        id: 'car-parts',
        name: 'Car Parts',
        items: [
          { id: 'engine-parts', name: 'Engine Parts' },
          { id: 'brake-parts', name: 'Brake Parts' },
          { id: 'suspension-parts', name: 'Suspension Parts' },
          { id: 'electrical-parts', name: 'Electrical Parts' },
        ],
      },
      { id: 'motorcycle-parts', name: 'Motorcycle Parts' },
    ],
  },
  {
    id: 3,
    name: 'Cars, Motorcycles & Vehicles',
    subcategories: [
      {
        id: 'cars-subcategory',
        name: 'Cars',
        items: [
          { id: 'bmw', name: 'BMW' },
          { id: 'audi', name: 'Audi' },
          { id: 'mercedes', name: 'Mercedes' },
          { id: 'toyota', name: 'Toyota' },
          { id: 'honda', name: 'Honda' },
        ],
      },
      { id: 'motorcycles', name: 'Motorcycles' },
      { id: 'vans', name: 'Commercial Vehicles' },
    ],
  },
  {
    id: 4,
    name: 'Vehicle Parts & Accessories',
    subcategories: [
      {
        id: 'car-parts',
        name: 'Car Parts',
        items: [
          { id: 'engine-parts', name: 'Engine Parts' },
          { id: 'brake-parts', name: 'Brake Parts' },
          { id: 'suspension-parts', name: 'Suspension Parts' },
          { id: 'electrical-parts', name: 'Electrical Parts' },
        ],
      },
      { id: 'motorcycle-parts', name: 'Motorcycle Parts' },
    ],
  },
  {
    id: 5,
    name: 'Cars, Motorcycles & Vehicles',
    subcategories: [
      {
        id: 'cars-subcategory',
        name: 'Cars',
        items: [
          { id: 'bmw', name: 'BMW' },
          { id: 'audi', name: 'Audi' },
          { id: 'mercedes', name: 'Mercedes' },
          { id: 'toyota', name: 'Toyota' },
          { id: 'honda', name: 'Honda' },
        ],
      },
      { id: 'motorcycles', name: 'Motorcycles' },
      { id: 'vans', name: 'Commercial Vehicles' },
    ],
  },
  {
    id: 6,
    name: 'Vehicle Parts & Accessories',
    subcategories: [
      {
        id: 'car-parts',
        name: 'Car Parts',
        items: [
          { id: 'engine-parts', name: 'Engine Parts' },
          { id: 'brake-parts', name: 'Brake Parts' },
          { id: 'suspension-parts', name: 'Suspension Parts' },
          { id: 'electrical-parts', name: 'Electrical Parts' },
        ],
      },
      { id: 'motorcycle-parts', name: 'Motorcycle Parts' },
    ],
  },
];

export function SelectCategory() {
  const [expandedLevel1, setExpandedLevel1] = useState(null);
  const [expandedLevel2, setExpandedLevel2] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState([
    'Cars, Motorcycles & Vehicles',
    'Cars',
    'BMW',
  ]);
  const [suggestedCategory, setSuggestedCategory] = React.useState([
    'Cars, Motorcycles & Vehicles',
    'Cars',
    'BMW',
  ]);

  const handleToggleLevel1 = (id, name) => {
    setExpandedLevel1((prev) => (prev === id ? null : id));
    setExpandedLevel2(null);
    setSelectedCategory([name]);
  };

  const handleToggleLevel2 = (id, name, parentName) => {
    setExpandedLevel2((prev) => (prev === id ? null : id));
    setSelectedCategory([parentName, name]);
  };

  const handleSelectItem = (name, parent1, parent2) => {
    setSelectedCategory([parent1, parent2, name]);
  };

  return (
    <div className='mx-auto w-full max-w-2xl'>
      <h2 className='text-heading mb-5 text-2xl font-bold'>Category</h2>

      <div className='relative mb-6'>
        <div className='pointer-events-none absolute inset-y-0 left-6 flex items-center'>
          <Search className='text-primary h-4 w-4 stroke-3' />
        </div>
        <Input
          type='text'
          placeholder='Enter value'
          className='w-full rounded-xl border-gray-300 !py-6 pl-16'
        />
      </div>

      {/* Selected category */}
      <div className='mb-6'>
        <h3 className='text-heading mb-1 text-lg font-bold'>Selected</h3>
        <div className='flex items-center text-sm'>
          {selectedCategory.map((category, index) => (
            <React.Fragment key={index}>
              <span className='text-paragraph'>{category}</span>
              {index < selectedCategory.length - 1 && (
                <ChevronRight className='mx-1 inline h-4 w-4 text-gray-400' />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <h3 className='text-heading mb-1 text-lg font-bold'>
        Suggested
        <br />
      </h3>
      <div className='flex items-center text-sm'>
        {suggestedCategory?.map((category, index) => (
          <React.Fragment key={index}>
            <span className='text-paragraph'>{category}</span>
            {index < suggestedCategory?.length - 1 && (
              <ChevronRight className='mx-1 inline h-4 w-4 text-gray-400' />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* All Categories */}
      <div>
        <h3 className='text-heading mt-10 mb-1 text-xl font-bold'>All categories</h3>
        <ul className='rounded-md'>
          {categoryData.map((category) => (
            <li key={category.id}>
              <div
                className='border-border/40 mb-2 flex cursor-pointer items-center justify-between border-b px-4 py-3'
                onClick={() => handleToggleLevel1(category.id, category.name)}
              >
                <span>{category.name}</span>
                {expandedLevel1 === category.id ? (
                  <ChevronDown className='h-5 w-5 text-gray-400' />
                ) : (
                  <ChevronRight className='h-5 w-5 text-gray-400' />
                )}
              </div>

              {/* Level 2 */}
              {expandedLevel1 === category.id &&
                category.subcategories?.map((subcat, idx) => (
                  <div key={subcat.id || idx} className='ml-4 border-l border-border/40'>
                    <div
                      className='flex cursor-pointer justify-between px-4 py-2 text-sm'
                      onClick={() =>
                        subcat.items
                          ? handleToggleLevel2(subcat.id, subcat.name, category.name)
                          : setSelectedCategory([category.name, subcat.name])
                      }
                    >
                      <span>{subcat.name}</span>
                      {subcat.items ? (
                        expandedLevel2 === subcat.id ? (
                          <ChevronDown className='h-4 w-4 text-gray-400' />
                        ) : (
                          <ChevronRight className='h-4 w-4 text-gray-400' />
                        )
                      ) : null}
                    </div>

                    {/* Level 3 */}
                    {expandedLevel2 === subcat.id &&
                      subcat.items?.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => handleSelectItem(item.name, category.name, subcat.name)}
                          className={cn(
                            'ml-6 cursor-pointer px-4 py-2 text-sm border-l border-border/40',
                            selectedCategory[2] === item.name && 'font-semibold',
                          )}
                        >
                          {item.name}
                        </div>
                      ))}
                  </div>
                ))}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
