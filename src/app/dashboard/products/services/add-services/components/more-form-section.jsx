import { CollapsibleTable } from '@/components/ui/collapsible-table';
import { quarterlyPricingData, timeBasedPricingData } from '@/constants/collapsible-table-data';
import React from 'react';

const MoreFormSection = () => {
  return (
    <div>
      <div className='createDiscountBoxShadow card-box w-full'>
        {/* head  */}
        <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
          <h6 className='text-heading text-lg font-bold'>Variants </h6>
        </div>
        {/* content  */}
        <div>
          <CollapsibleTable data={quarterlyPricingData} />
          <CollapsibleTable data={timeBasedPricingData} />
        </div>
      </div>
    </div>
  );
};

export default MoreFormSection;
