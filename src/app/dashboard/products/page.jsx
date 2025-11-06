import React from 'react';
import ProductTable from './components/product-table';
import { BasicDashboardHeader } from '../components/dashboard-header';
import addProductImg from '@/assets/icons/add-product.svg';
import EmptySection from '@/components/empty-page-content/empty-section';
import { Button } from '@/components/ui/button';

const page = () => {
  return (
    <>
      <BasicDashboardHeader title={'Products'} />
      <ProductTable />
      <EmptySection
        img={addProductImg}
        title='Add your Products'
        subheading='Start by stocking your store with products '
      >
        <div className='flex flex-wrap gap-4'>
          <Button className='lg:px-16'>Add Product</Button>
          <Button variant='outline' className='lg:px-20'>
            Import
          </Button>
        </div>
      </EmptySection>
    </>
  );
};

export default page;
