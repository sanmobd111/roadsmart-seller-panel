import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export function FindServices() {
  return (
    <>
      {/* sell service without table  */}
      <div className='shadow-table my-20 flex h-[550px] items-center justify-center rounded-[30px] bg-white dark:bg-gray-900'>
        <div className='w-full px-4 lg:w-[830px]'>
          <p className='text-paragraph text-6 mb-6 font-medium'>To begin adding services</p>
          <h2 className='text-heading mb-8 text-2xl font-bold md:text-4xl'>
            Find your services in RoadSmart’s catalogue
          </h2>
          <div className='relative'>
            <Input
              placeholder='Search services by name'
              className={'h-[67px] rounded-2xl pr-24 pl-6 sm:pl-12'}
            />
            <span className='absolute top-[7px] right-1.5 transform'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='79'
                height='54'
                viewBox='0 0 79 54'
                fill='none'
              >
                <rect width='79' height='54' rx='16' fill='#CA2026' />
                <path
                  d='M38 34C42.4183 34 46 30.4183 46 26C46 21.5817 42.4183 18 38 18C33.5817 18 30 21.5817 30 26C30 30.4183 33.5817 34 38 34Z'
                  stroke='white'
                  strokeWidth='3'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M48.0004 36.0004L43.6504 31.6504'
                  stroke='white'
                  strokeWidth='3'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </span>
            <p className='text-primary mt-2 text-sm'>Add a service not available on Roadsmart</p>
          </div>
        </div>
      </div>
      {/* sell service with table  */}
      <div className='shadow-table my-20 flex items-center justify-center rounded-[30px] bg-white py-20 dark:bg-gray-900'>
        <div className='w-full overflow-x-auto px-4'>
          <div className='mx-auto w-full lg:w-[830px]'>
            <p className='text-paragraph text-6 mb-6 font-medium'>To begin adding services</p>
            <h2 className='text-heading mb-8 text-2xl font-bold md:text-4xl'>
              Find your services in RoadSmart’s catalogue
            </h2>
            <div className='relative'>
              <Input
                placeholder='Search services by name'
                className={'h-[67px] rounded-2xl pr-24 pl-6 sm:pl-12'}
              />
              <span className='absolute top-[7px] right-1.5 transform'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='79'
                  height='54'
                  viewBox='0 0 79 54'
                  fill='none'
                >
                  <rect width='79' height='54' rx='16' fill='#CA2026' />
                  <path
                    d='M38 34C42.4183 34 46 30.4183 46 26C46 21.5817 42.4183 18 38 18C33.5817 18 30 21.5817 30 26C30 30.4183 33.5817 34 38 34Z'
                    stroke='white'
                    strokeWidth='3'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M48.0004 36.0004L43.6504 31.6504'
                    stroke='white'
                    strokeWidth='3'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
              <p className='text-primary mt-2 text-sm'>Add a service not available on Roadsmart</p>
            </div>
          </div>
          {/* table  */}
          <div className='mx-auto mt-20 w-full overflow-x-auto lg:w-[830px]'>
            {[{}, {}, {}].map((item, index) => (
              <div
                className={cn(
                  'dark:border-input grid grid-cols-3 border-[#BEBEBE] py-3',
                  index === 0 ? 'border-y' : 'border-b',
                  'min-w-[640px] md:min-w-auto',
                )}
              >
                <p className='text-paragraph self-center font-medium whitespace-nowrap'>
                  Change of Ownership
                </p>
                <p className='text-paragraph self-center justify-self-center font-medium whitespace-nowrap'>
                  Compliance{' '}
                </p>
                <Button size={'sm'} className={'max-w-fit justify-self-end'}>
                  Sell this services
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
