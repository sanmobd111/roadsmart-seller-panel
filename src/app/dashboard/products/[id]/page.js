import React from 'react';
import ViewProduct from '../components/view-product';
import { BasicDashboardHeader } from '../../components/dashboard-header';

const ViewProductPage = () => {
  return (
    <div>
      <BasicDashboardHeader title={'Products'} />
      <ViewProduct />
    </div>
  );
};

export default ViewProductPage;
