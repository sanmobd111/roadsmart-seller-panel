'use client';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import React from 'react';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { SelectCategory } from './components/select-category';
import ConfirmProductDetails from './components/confirm-product-details';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export function AddProduct() {
  const products = [
    {
      id: '1',
      name: 'Front Brake Pads',
      name2: 'For all Sedans',
      upc: '1234-879',
      ean: 'AEYT-110',
      offers: '23 used and new',
    },
    {
      id: '2',
      name: 'Front Brake Pads',
      name2: 'For all Sedans',
      upc: '1234-879',
      ean: 'AEYT-110',
      offers: '23 used and new',
    },
  ];

  const [isOpen, setIsOpen] = React.useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = React.useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = React.useState(false);

  const handleNext = () => {
    setIsConfirmModalOpen((prev) => !prev);
    setIsCategoryModalOpen((prev) => !prev);
  };

  return (
    <div>
      <BasicDashboardHeader title={'Add Product'} />
      <div className='mt-12'>
        <p className='text-paragraph text-xl font-medium'>To begin adding products</p>
      </div>

      {/* Subheading */}
      <h2 className='text-heading my-6 text-4xl font-bold'>
        Find your products in roadsmart's catalogue
      </h2>

      {/* Search Bar */}
      <div className='relative mt-8'>
        <Input placeholder='Product name, UPC, MPN, EAN' className='h-14 rounded-xl shadow-none' />
        <Button
          size='icon'
          className='bg-primary absolute top-[7px] right-[7px] h-[44px] w-16 rounded-xl'
        >
          <Search className='h-6 w-6 stroke-3' />
        </Button>
      </div>

      {/* Add product link */}
      <div className='mt-1 mb-16'>
        <a href='#' className='text-primary text-sm hover:underline'>
          Add a product not available on roadsmart
        </a>
      </div>

      {/* Product List */}
      <div className='border-border/40 border-t'>
        {products.map((product, index) => (
          <div
            key={`${product.id}-${index}`}
            className={`border-border/40 gap-1.4 grid grid-cols-7 items-center border-b py-4 md:gap-4`}
          >
            {/* Product Info */}
            <div className='col-span-2'>
              <p className='text-paragraph text-sm font-medium'>{product.name}</p>
              <p className='text-paragraph text-sm font-medium'>{product.name2}</p>
            </div>

            {/* UPC/EAN */}
            <div className='col-span-2'>
              <p className='text-paragraph text-sm'>
                <span className='font-bold'>UPC</span> {product.upc}
              </p>
              <p className='text-paragraph text-sm'>
                <span className='font-bold'>EAN</span> {product.ean}
              </p>
            </div>

            {/* Offers */}
            <div className='col-span-2'>
              <p className='text-paragraph text-sm'>
                Offers: <span className='underline'>{product.offers}</span>
              </p>
            </div>

            {/* Condition */}
            <div className='col-span-1 space-y-1'>
              <Select>
                <SelectTrigger className='border-border !h-7 rounded-lg border bg-white px-[18px] text-xs shadow-none'>
                  <SelectValue placeholder='Condition' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='new'>New</SelectItem>
                  <SelectItem value='used'>Used</SelectItem>
                  <SelectItem value='refurbished'>Refurbished</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant='destructive'
                size='sm'
                className='h-8 bg-[#DC2626] text-xs hover:bg-[#B91C1C]'
              >
                Sell this product
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className='mt-6 flex items-center justify-center gap-2 text-center'>
        Product not found?{' '}
        <p
          className='text-primary cursor-pointer font-semibold hover:underline'
          onClick={() => {
            setIsOpen(true);
            setIsCategoryModalOpen(true);
          }}
        >
          Add New
        </p>
      </div>

      <Modal
        contentClassName='max-w-4xl'
        primaryCloseButton
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <ModalHeader
          // title='Create new view'
          className='text-base'
        />

        <ModalBody className='py-10'>
          {isConfirmModalOpen ? <ConfirmProductDetails /> : <SelectCategory />}
        </ModalBody>

        <ModalFooter className='p-4'>
          <Button variant='outline' className='px-3' size='sm' onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button size='sm' className='px-3' onClick={handleNext}>
            {isConfirmModalOpen ? 'Prev' : 'Next'}
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

export default AddProduct;
