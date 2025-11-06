import FileUploadComponent from '@/components/ui/file-upload';
import React from 'react';
import CrateFulFillment from '../orders/[orderId]/components/create-fulfilment';
import FulfillmentSummary from '../orders/[orderId]/fulfill-order/components/fulfillment-summary';

const page = () => {
  return (
    <div>
      <FulfillmentSummary/>
    </div>
  );
};

export default page;