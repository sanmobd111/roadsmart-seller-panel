import { CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import React from 'react';

const ToggleCard = ({ children, checked, onChecked, title, description }) => {
  return (
    <div className='rounded-xl border px-6 py-4'>
      <div className='pb-3'>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-paragraph mb-2 text-base font-semibold'>{title}</CardTitle>
          <Switch checked={checked} onCheckedChange={onChecked} />
        </div>
        {description && <p className='text-paragraph text-sm'>{description}</p>}
      </div>
      {checked && children}
    </div>
  );
};

export default ToggleCard;
