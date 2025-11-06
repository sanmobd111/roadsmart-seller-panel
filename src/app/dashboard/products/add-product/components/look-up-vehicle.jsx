import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import React from 'react';

const LookUpVehicle = () => {
  return (
    <div className='space-y-8 px-10 lg:px-16'>
      <h2 className='font-bold text-3xl'>Look up your vehicle details</h2>
      <p className='text-paragraph text-sm'>
        Enter the vehicle registration for your vehicle, then 'Look up' your vehicle details. You
        can auto-fill these details into eBay item specifics or enter them manually instead.
      </p>

      <div>
        <Label htmlFor='reg' className='text-paragraph mb-2 block font-medium'>
          Vehicle Registration number
        </Label>
        <Input
          id='reg'
          className='border-border !py-[19px] font-semibold text-paragraph'
          value='e.g. ALB4072ZM'
        />
      </div>
      <div className='flex gap-4'>
        <Button variant='default' className="sm:px-14">
          Look up
        </Button>
        <Button variant='outline' className='sm:px-14'>
        Enter Manually
        </Button>

      </div>
    </div>
  );
};

export default LookUpVehicle;
