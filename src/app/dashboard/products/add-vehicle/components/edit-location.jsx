import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import React from 'react';

const EditLocation = ({
  selectAllLocations,
  levyMallSelected,
  setLevyMallSelected,
  tyreKingSelected,
  setTyreKingSelected,
}) => {
  return (
    <div className='space-y-5 px-6 lg:px-16'>
      {/* Edit Locations Section */}
      <div className='space-y-4'>
        <h2 className='text-foreground border-input border-b pb-3 text-xl font-semibold'>
          Edit locations
        </h2>
        <p className='text-paragraph text-sm'>Select locations that stock the selected product</p>

        <button onClick={selectAllLocations} className='text-sm text-red-600 hover:underline'>
          Select all
        </button>

        <div className='border-input space-y-3 border-b pb-6'>
          <div className='flex items-center space-x-2'>
            <Checkbox
              id='levy-mall'
              checked={levyMallSelected}
              onCheckedChange={setLevyMallSelected}
              className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
            />
            <Label htmlFor='levy-mall' className='text-foreground text-sm'>
              Levy Mall Centre
            </Label>
          </div>

          <div className='flex items-center space-x-2'>
            <Checkbox
              id='tyre-king'
              checked={tyreKingSelected}
              onCheckedChange={setTyreKingSelected}
              className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
            />
            <Label htmlFor='tyre-king' className='text-foreground text-sm'>
              Tyre King Chilanga Road
            </Label>
          </div>
        </div>
      </div>

      <div className='flex justify-end space-x-3'>
        <Button variant='outline' className='lg:px-16'>
          Cancel
        </Button>
        <Button className='lg:px-16'>Done</Button>
      </div>
    </div>
  );
};

export default EditLocation;
