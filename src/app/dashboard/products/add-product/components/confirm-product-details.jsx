'use client';

import * as React from 'react';
import { Flame } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import ProductImg from '@/assets/images/productImg.svg';
import Image from 'next/image';
import fireIcon from '@/assets/icons/fire.svg';

const conditions = [
  { value: 'new', label: 'New' },
  { value: 'new-other', label: 'New Other' },
  { value: 'remanufactured', label: 'Re-manufactured' },
  { value: 'used', label: 'Used' },
  { value: 'for-parts', label: 'For Parts Or Not Working' },
];


const ConfirmProductDetails = ({
  product = {
    name: 'Mintex MDC 1698C Brake Disc',
    brand: 'Mintex',
    partNumber: 'MDC1698C',
    productId: '2598569567',
    imageUrl: ProductImg,
  },
  onConfirm = () => console.log('Confirmed'),
}) => {
  const [condition, setCondition] = React.useState('');
  
  return (
    <div className='mx-auto max-w-2xl'>
      <h1 className='text-heading mb-1 text-3xl font-bold'>Confirm details</h1>
      <p className='text-paragraph mb-6 text-sm font-medium'>
        The item details below will pre-fill your listing
      </p>

      {/* Product details card */}
      <div className='mb-8 flex gap-8 overflow-hidden rounded-md bg-background'>
        <div className='bg-primary/10 flex items-center justify-center rounded-[10px] px-20 py-10'>
          <Image
            src={product.imageUrl || '/placeholder.svg'}
            alt={product.name}
            className='h-full max-h-24 w-full max-w-24 object-contain'
          />
        </div>
        <div className=''>
          <div className='mb-1 flex items-center gap-2'>
            <Image src={fireIcon} alt='fire icon' className='h-4 w-4' />
            <span className='text-paragraph text-xs'>{product?.brand}</span>
          </div>
          <h2 className='text-heading mb-2 text-xl font-bold'>{product.name}</h2>

          <div className='space-y-2 text-sm text-paragraph font-medium'>
            <p>
              <span>Brand: </span>
              <span>{product.brand}</span>
            </p>
            <p>
              <span>Manufacture Part Number:: </span>
              <span>{product.partNumber}</span>
            </p>
            <p>
              <span>RSS Product ID (RPID): </span>
              <span>{product.productId}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Condition selection */}
      <div className='mb-8'>
        <h3 className='text-heading mb-4 text-xl font-bold'>Select the condition of your item</h3>

        <RadioGroup value={condition} onValueChange={setCondition} className='space-y-2'>
          {
            conditions.map((item) => (
              <div key={item.value} className='flex items-center space-x-2'>
                <RadioGroupItem value={item.value} id={item.value} />
                <Label htmlFor={item.value} className='text-paragraph !font-semibold text-sm'>
                  {item.label}
                </Label>
              </div>
            ))
          }
        </RadioGroup>
      </div>

      {/* Confirm button */}
      <Button
        onClick={onConfirm}
        className='h-auto rounded-md bg-primary px-8 py-2 font-medium text-white hover:bg-primary/90'
      >
        Confirm
      </Button>
    </div>
  );
};

export default ConfirmProductDetails;
