import { DateRangePicker } from '@/components/ui/date-inputs';
import React from 'react';

export function AnalyticsCardDateControl({ initialDateRange }) {
  const [dateRange, setDateRange] = React.useState({ from: null, to: null });

  return (
    <div className='flex items-center justify-end gap-2'>
      <DateRangePicker
        initialDateRange={initialDateRange}
        buttonClassName={
          'max-w-fit text-paragraph h-8 !p-2.5 !text-xs font-semibold bg-transparent'
        }
        placeholder='Select date range'
        onChange={setDateRange}
      />
    </div>
  );
}
