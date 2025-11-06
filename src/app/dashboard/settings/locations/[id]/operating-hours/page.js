import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Clock, Plus } from 'lucide-react';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Checkbox } from '@/components/ui/checkbox';

export default function page() {
  return (
    <>
      <BasicDashboardHeader title='Operating hours' backBtn />
      <div>
        <div className='card-box'>
          <p className='text-paragraph mb-6'>Mark store opening and closing hours</p>

          {/* Time slots */}
          <div className='mb-6'>
            <div className='mb-4 flex items-center gap-4'>
              <div>
                <label className='mb-1 block text-sm font-medium text-gray-500'>Opens at</label>
                <div className='flex items-center gap-2'>
                  <Input type='time' defaultValue='07:00' className='w-24' />
                  <Clock className='h-4 w-4 text-gray-400' />
                </div>
              </div>

              <span className='text-paragraph mt-6'>to</span>

              <div>
                <label className='mb-1 block text-sm font-medium text-gray-500'>Closes at</label>
                <div className='flex items-center gap-2'>
                  <Input type='time' defaultValue='17:45' className='w-24' />
                  <Clock className='h-4 w-4 text-gray-400' />
                </div>
              </div>
            </div>

            <Button variant='ghost' size='sm' className='text-primary'>
              <Plus className='mr-1 h-4 w-4' />
              Add time slots
            </Button>
          </div>

          {/* Days selection */}
          <div className='mb-6'>
            <h3 className='mb-2 font-medium'>Mark open days</h3>
            <p className='text-paragraph mb-4'>Don't forget to uncheck your off day</p>

            <div className='grid grid-cols-2 gap-4'>
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
                (day) => (
                  <label key={day} className='flex items-center gap-2'>
                    <Checkbox defaultChecked />
                    <span className=''>{day}</span>
                  </label>
                ),
              )}
            </div>
          </div>

          <div className='text-paragraph'>
            Want more options?{' '}
            <Link href='#' className='text-primary hover:underline'>
              Apply advance settings
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
