import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';

export default function page() {
  const suggestedAreas = [
    'Sugar Hill',
    'Cumming',
    'Buford',
    'Suwanee',
    'Dunn',
    'Woodlake',
    'Arbor Trace',
    'Duluth',
    'Coal Mountain',
    'Ridgewood',
    'Matt',
    'Allendale',
  ];

  return (
    <>
      <BasicDashboardHeader title='Locations' backBtn />
      <div>
        <div className='card-box'>
          <h2 className='mb-2 text-xl font-semibold text-gray-900'>Service area</h2>
          <p className='text-paragraph mb-6'>
            Let customers know where your business provides deliveries or services.
            <span className='ml-1 text-primary'>Learn more</span>
          </p>

          {/* Search area */}
          <div className='mb-6'>
            <Input placeholder='Search area' className='max-w-md' />
          </div>

          {/* Suggested service areas */}
          <div className='mb-8'>
            <h2 className='mb-4 font-medium text-gray-900'>Suggested service areas</h2>
            <div className='flex flex-wrap gap-2'>
              {suggestedAreas.map((area, index) => (
                <Button
                  key={index}
                  variant='outline'
                  size='sm'
                  className='border-primary/20 text-primary hover:bg-primary/5'
                >
                  <Plus className='mr-1 h-3 w-3' />
                  {area}
                </Button>
              ))}
            </div>
          </div>

          {/* Selected service areas */}
          <div>
            <h2 className='mb-4 font-medium text-gray-900'>Selected service areas</h2>
            <p className='text-paragraph'>No service areas selected yet.</p>
          </div>
        </div>
      </div>
    </>
  );
}
