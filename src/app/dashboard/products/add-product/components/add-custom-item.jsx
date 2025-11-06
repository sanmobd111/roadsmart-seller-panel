import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import React from 'react';

const AddCustomItem = () => {
  return (
    <div className='space-y-5 px-10 lg:px-16'>
      <h2 className='font-bold text-3xl'>Add custom item specific</h2>
      <p className='text-paragraph text-sm'>
       Type in a unique detail that your buyers might look for.

      </p>

      <div>
        <Label htmlFor='name' className='text-paragraph mb-2 block !font-semibold'>
          Name
        </Label>
        <Input
          id='name'
          className='border-border !py-[19px] font-semibold text-paragraph '
          value='e.g. ALB4072ZM'
        />
        <small className='text-paragraph'>Example: Year</small>
      </div>
      <div>
        <Label htmlFor='name' className='text-paragraph mb-2 block !font-semibold'>
          Name
        </Label>
        <Input
          id='name'
          className='border-border !py-[19px] font-semibold text-paragraph '
          value='e.g. ALB4072ZM'
        />
        <small className='text-paragraph'>Example: Year</small>
      </div>
      <div className='flex gap-4'>
        <Button variant='default' className="sm:px-14">
          Save
        </Button>

      </div>
    </div>
  );
};
export default AddCustomItem;