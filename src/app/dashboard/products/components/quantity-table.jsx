import { Separator } from '@/components/ui/separator';

const locations = [{ name: 'Lusaka Province' }, { name: 'Ndola Store' }];

const QuantityTable = () => {
  return (
    <div className='overflow-x-auto'>
      <h2 className='text-foreground text-lg font-medium'>Quantity</h2>
      <Separator />
      <table className='mt-2 min-w-full border-gray-200 text-left text-sm'>
        <thead>
          <tr className='text-paragraph font-semibold'>
            <th className='border-b px-4 py-3'>Location</th>
            <th className='border-b px-4 py-3 text-center'>Unavailable</th>
            <th className='border-b px-4 py-3 text-center'>Committed</th>
            <th className='border-b px-4 py-3 text-center'>Available</th>
            <th className='border-b px-4 py-3 text-center'>On hand</th>
          </tr>
        </thead>
        <tbody>
          {locations.map((location, idx) => (
            <tr key={idx} className='border-b last:border-b-0'>
              <td className='px-4 py-3'>{location.name}</td>
              {[...Array(4)].map((_, i) => (
                <td key={i} className='px-4 py-3 text-center text-gray-900'>
                  <div className='flex items-center justify-center gap-1'>
                    <span>0</span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      className='h-4 w-4 text-gray-500'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M19 9l-7 7-7-7'
                      />
                    </svg>
                  </div>
                </td>
              ))}
            </tr>
          ))}
          <tr className='font-medium'>
            <td className='px-4 py-3'>Total</td>
            {[...Array(4)].map((_, i) => (
              <td key={i} className='px-4 py-3 text-center text-gray-900'>
                <div className='flex items-center justify-center gap-1'>
                  <span>0</span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='h-4 w-4 text-gray-500'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 9l-7 7-7-7'
                    />
                  </svg>
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default QuantityTable;
