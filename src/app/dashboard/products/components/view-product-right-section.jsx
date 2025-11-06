'use client';

import { useState } from 'react';
import { Check, ChevronDown, FileText, Camera, CheckCircle } from 'lucide-react';
import { Checkbox2 } from '@/components/ui/checkbox2';
import { Separator } from '@/components/ui/separator';
import RightSectionBox from './right-section-box';
import { Input } from '@/components/ui/input';
import MultiSelect from '@/components/ui/multi-select';
import taxIcon from '@/assets/icons/tax.svg';
import productTypeIcon from '@/assets/icons/product-type.svg';
import vendorIcon from '@/assets/icons/vendor.svg';
import Image from 'next/image';

const ViewProductRightSection = () => {
  const [changeTax, setChangeTax] = useState(true);
  const [internationalAndZambia, setInternationalAndZambia] = useState(true);
  const [international, setInternational] = useState(true);

  return (
    <div className=''>
      <RightSectionBox title='Status'>
        <p className='text-paragraph mb-2 text-sm font-medium'>Active</p>
        <MultiSelect
          onChange={() => {}}
          placeholder='Type Here'
          icon={true}
          value={null}
          options={[
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
            { value: 'archived', label: 'Archived' },
          ]}
        />
      </RightSectionBox>
      <RightSectionBox title='Taxes'>
        <div className='mb-4 flex items-center space-x-2'>
          <Checkbox2 checked={changeTax} onCheckedChange={setChangeTax} />
          <label className='text-paragraph text-sm font-medium'>Change Tax On This Product</label>
        </div>
        <p className='text-paragraph mb-2 text-sm font-medium'>Default Taxes</p>
        <MultiSelect
          onChange={() => {}}
          placeholder='Type Here'
          img={taxIcon}
          value={null}
          options={[
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
            { value: 'archived', label: 'Archived' },
          ]}
        />
      </RightSectionBox>

      <RightSectionBox title='Markets'>
        <div className='mb-4 flex items-center space-x-2'>
          <Checkbox2 checked={changeTax} onCheckedChange={setChangeTax} />
          <label className='text-paragraph text-sm font-medium'>
            International, United And Zambia
          </label>
        </div>
        <div className='flex items-center space-x-2'>
          <Checkbox2 checked={changeTax} onCheckedChange={setChangeTax} />
          <label className='text-paragraph text-sm font-medium'>International</label>
        </div>
      </RightSectionBox>

      <RightSectionBox title='Markets'>
        <p className='text-paragraph text-sm font-medium'>
          Insights will display when the product has had recent sales
        </p>
      </RightSectionBox>
      <RightSectionBox title='Product Organization'>
        <div className='space-y-4'>
          <div className='space-y-2'>
            <p className='text-paragraph text-sm font-medium'>Product Type</p>
            <div className='relative'>
              <div className='absolute top-1/2 left-3 -translate-y-1/2 transform'>
                <Image 
                  className='h-5 w-5 text-red-500'
                  src={productTypeIcon}
                  alt='Product Type Icon'
                />
              </div>
              <input
                type='text'
                placeholder='Type Here'
                className='w-full rounded-md border border-border font-semibold py-2.5 pl-10 text-sm'
              />
            </div>
          </div>
          <div className='space-y-2'>
            <p className='text-paragraph text-sm font-medium'>Vendor</p>
            <div className='relative'>
              <div className='absolute top-1/2 left-3 -translate-y-1/2 transform'>
                <Image 
                  className='h-5 w-5 text-red-500'
                  src={vendorIcon}
                  alt='Vendor Icon'
                />
              </div>
              <input
                type='text'
                placeholder='Type Here'
                className='w-full rounded-md border border-border py-2.5 pl-10 text-sm font-semibold'
              />
            </div>
          </div>
        </div>
      </RightSectionBox>
    </div>
  );
};

export default ViewProductRightSection;
