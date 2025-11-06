'use client';

import upload from '@/assets/icons/upload.svg';
import carImage from '@/assets/images/carImage.png';
import logo from '@/assets/logo.png';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableFooter,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronsUpDown, Search } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

export function OtherModals() {
  const [requestModal, setRequestModal] = useState(false);
  const [shippingFeeModal, setShippingFeeModal] = useState(false);
  const [discountModal, setDiscountModal] = useState(false);
  const [discountModal2, setDiscountModal2] = useState(false);
  const [productModal, setProductModal] = useState(false);
  const [acceptedModal, setAcceptedModal] = useState(false);
  return (
    <>
      <div className='space-y-2 space-x-2'>
        <Button onClick={() => setRequestModal(true)}>Request</Button>
        <Button onClick={() => setShippingFeeModal(true)}>Add Shipping Fee</Button>
        <Button onClick={() => setDiscountModal(true)}>Add Discount</Button>
        <Button onClick={() => setDiscountModal2(true)}>Add Discount2</Button>
        <Button onClick={() => setProductModal(true)}>Add Product</Button>
        <Button onClick={() => setAcceptedModal(true)}>Mark as accepted</Button>
      </div>
      {/* request modal */}
      <Modal
        isOpen={requestModal}
        onClose={() => setRequestModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        {/* <ModalHeader className={'py-10'} /> */}
        <ModalBody className='relative z-20 space-y-4 px-10'>
          <Image src={logo} width={300} height={200} alt='logo' className='w-32 py-5' />
          <h1 className='border-border/50 border-b py-2 text-lg font-semibold'>Request #R1205</h1>

          <div className='flex flex-col gap-4 lg:flex-row'>
            <div className='w-full lg:w-2/3'>
              <Accordion type='single' defaultValue='item-1' collapsible className='w-full'>
                {[{}, {}].map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>
                      <div className='flex items-center gap-4'>
                        <Image
                          src={carImage}
                          width={300}
                          height={200}
                          alt='carImage'
                          className='bg-primary/10 w-20 rounded-lg p-2'
                        />
                        <div className='flex flex-col gap-1'>
                          <span className='text-paragraph text-sm font-semibold'>Toyota Hilux</span>
                          <span className='text-small text-xs'>2020 Model</span>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className={'border-border/50 rounded-lg border p-4'}>
                      <p className='text-heading font-bold'>Details</p>
                      <div className='mt-2 flex flex-wrap gap-2'>
                        <p className='text-small flex w-1/3 grow flex-wrap items-center gap-10 text-xs'>
                          <span>Cover</span>
                          <span className='font-semibold'>Comprehensive</span>
                        </p>
                        <p className='text-small flex w-1/3 grow flex-wrap items-center gap-10 text-xs'>
                          <span>Date Require</span>
                          <span className='font-semibold'>5 May, 2005 </span>
                        </p>
                        <p className='text-small flex w-1/3 grow flex-wrap items-center gap-10 text-xs'>
                          <span>Note</span>
                          <span className='font-semibold'>Top tech is the preferred garage</span>
                        </p>
                      </div>

                      <div className='mt-10 flex flex-wrap items-center gap-3'>
                        {[{}, {}, {}, {}, {}].map((detail, index) => (
                          <Image
                            src={upload}
                            width={100}
                            height={100}
                            alt='upload'
                            className='bg-primary/5 border-primary w-10 rounded border border-dashed p-2'
                          />
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className='bg-primary/10 h-fit w-full rounded-lg p-4 lg:w-1/3'>
              <p className='text-paragraph mb-2 text-sm font-semibold'>Location</p>
              <span className='text-small inline-block text-sm leading-5'>
                22 Manhcinchi,
                <br />
                Northmead Lusaka,
                <br />
                Zambia
              </span>
            </div>
          </div>
        </ModalBody>
        <ModalFooter className={'mt-5 justify-start px-10'}></ModalFooter>
      </Modal>
      {/* shipping fee modal */}
      <Modal
        isOpen={shippingFeeModal}
        onClose={() => setShippingFeeModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Shipping Fee'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='mt-3 mb-8 flex flex-col gap-4 lg:flex-row'>
            <div className='relative w-full'>
              <Label htmlFor='title' className={'text-small mb-2 !text-sm'}>
                Title
              </Label>
              <Input
                id='title'
                className={'text-heading h-[45px] pl-12'}
                defaultValue='type here'
              />
              <span className='absolute bottom-[11.5px] left-[14px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='21'
                  viewBox='0 0 21 21'
                  fill='none'
                >
                  <path
                    d='M19.3333 8.33333V12.9167C19.3333 17.5 17.5 19.3333 12.9167 19.3333H7.41667C2.83333 19.3333 1 17.5 1 12.9167V7.41667C1 2.83333 2.83333 1 7.41667 1H12'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M19.3333 8.33333H15.6667C12.9167 8.33333 12 7.41667 12 4.66667V1L19.3333 8.33333Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58594 11.0859H11.0859'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58594 14.75H9.2526'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='price' className={'text-small mb-2 !text-sm'}>
                Price
              </Label>
              <Input id='price' className={'text-heading h-[45px] pl-12'} defaultValue='Zk 0.00' />
              <span className='absolute bottom-[11.5px] left-[14px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='21'
                  viewBox='0 0 21 21'
                  fill='none'
                >
                  <path
                    d='M7.11523 12.2981C7.11523 13.4806 8.02273 14.434 9.15023 14.434H11.4511C12.4319 14.434 13.2294 13.5998 13.2294 12.5731C13.2294 11.4548 12.7436 11.0606 12.0194 10.804L8.32523 9.52063C7.60107 9.26396 7.11523 8.86979 7.11523 7.75146C7.11523 6.72479 7.91273 5.89062 8.89357 5.89062H11.1944C12.3219 5.89062 13.2294 6.84396 13.2294 8.02646'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.166 4.66406V15.6641'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M10.1667 19.3333C15.2293 19.3333 19.3333 15.2293 19.3333 10.1667C19.3333 5.10406 15.2293 1 10.1667 1C5.10406 1 1 5.10406 1 10.1667C1 15.2293 5.10406 19.3333 10.1667 19.3333Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Done</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* discount modal */}
      <Modal
        isOpen={discountModal}
        onClose={() => setDiscountModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Discount'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='border-border/50 flex items-center justify-between gap-5 rounded-xl border p-4'>
            <div>
              <h4 className='text-heading mb-1 text-lg font-bold'>Discount</h4>
              <p className='text-small'>No discount configured in your store.</p>
            </div>
            <Button
              className={
                'bg-primary/5 border-primary/50 hover:bg-primary/10 text-primary !rounded-full border py-5'
              }
            >
              + Create Discount
            </Button>
          </div>
          <div className='my-7 flex items-center'>
            <Checkbox id='custom-order' />
            <Label htmlFor='custom-order' className='text-heading ml-3 !font-semibold'>
              Add Custom Order Discount
            </Label>
          </div>
          <div className='mt-3 flex flex-col gap-4 lg:flex-row'>
            <div className='relative w-full'>
              <Label htmlFor='Discount Type' className={'text-small mb-2 !text-sm'}>
                Discount Type
              </Label>
              <Select>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='opacity-50' />}
                  className={'text-heading !h-[51px] w-full font-semibold'}
                >
                  <div className='flex items-center gap-3'>
                    <span>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='22'
                        height='22'
                        viewBox='0 0 22 22'
                        fill='none'
                      >
                        <path
                          d='M7.94922 13.1341C7.94922 14.3166 8.85672 15.2699 9.98422 15.2699H12.2851C13.2659 15.2699 14.0634 14.4357 14.0634 13.4091C14.0634 12.2907 13.5776 11.8966 12.8534 11.6399L9.15922 10.3566C8.43505 10.0999 7.94922 9.70573 7.94922 8.5874C7.94922 7.56073 8.74672 6.72656 9.72755 6.72656H12.0284C13.1559 6.72656 14.0634 7.6799 14.0634 8.8624'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M11 5.5V16.5'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M11.0007 20.1693C16.0633 20.1693 20.1673 16.0652 20.1673 11.0026C20.1673 5.93999 16.0633 1.83594 11.0007 1.83594C5.93804 1.83594 1.83398 5.93999 1.83398 11.0026C1.83398 16.0652 5.93804 20.1693 11.0007 20.1693Z'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </span>
                    <SelectValue placeholder='Select Discount Type' />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='percentage'>Percentage</SelectItem>
                  <SelectItem value='fixed'>Fixed Amount</SelectItem>
                  <SelectItem value='free-shipping'>Free Shipping</SelectItem>
                  <SelectItem value='buy-x-get-y'>Buy X Get Y</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='Discount Value' className={'text-small mb-2 !text-sm'}>
                Discount Value
              </Label>
              <Input id='price' className={'text-heading h-[51px] pl-12'} defaultValue='Zk 0.00' />
              <span className='absolute bottom-[13.5px] left-[14px] font-semibold'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='22'
                  height='22'
                  viewBox='0 0 22 22'
                  fill='none'
                >
                  <path
                    d='M3.65551 13.4415L2.26219 12.0481C1.69385 11.4798 1.69385 10.5448 2.26219 9.97647L3.65551 8.58312C3.89384 8.34479 4.08635 7.87728 4.08635 7.54728V5.57643C4.08635 4.76976 4.74635 4.10978 5.55302 4.10978H7.52385C7.85385 4.10978 8.32135 3.91731 8.55968 3.67898L9.95301 2.28563C10.5213 1.71729 11.4563 1.71729 12.0247 2.28563L13.418 3.67898C13.6564 3.91731 14.1238 4.10978 14.4538 4.10978H16.4247C17.2314 4.10978 17.8913 4.76976 17.8913 5.57643V7.54728C17.8913 7.87728 18.0838 8.34479 18.3222 8.58312L19.7155 9.97647C20.2839 10.5448 20.2839 11.4798 19.7155 12.0481L18.3222 13.4415C18.0838 13.6798 17.8913 14.1473 17.8913 14.4773V16.4481C17.8913 17.2547 17.2314 17.9148 16.4247 17.9148H14.4538C14.1238 17.9148 13.6564 18.1073 13.418 18.3456L12.0247 19.739C11.4563 20.3073 10.5213 20.3073 9.95301 19.739L8.55968 18.3456C8.32135 18.1073 7.85385 17.9148 7.52385 17.9148H5.55302C4.74635 17.9148 4.08635 17.2547 4.08635 16.4481V14.4773C4.08635 14.1382 3.89384 13.6707 3.65551 13.4415Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M8.25 13.75L13.75 8.25'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M13.2873 13.2943H13.2955'
                    stroke='#D93243'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M8.7033 8.70833H8.71153'
                    stroke='#D93243'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          </div>
          <p className='text-small my-7 text-xs'>Used to calculate shipping rates accurately</p>
          <div className='relative w-full'>
            <Label htmlFor='Reason for Discount' className={'text-small mb-2 !text-sm'}>
              Reason for Discount
            </Label>
            <Input id='price' className={'text-heading h-[51px] pl-12'} defaultValue='Zk 0.00' />
            <span className='absolute bottom-[14.5px] left-[14px] font-semibold'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='22'
                height='22'
                viewBox='0 0 22 22'
                fill='none'
              >
                <path
                  d='M20.1654 9.16927V13.7526C20.1654 18.3359 18.332 20.1693 13.7487 20.1693H8.2487C3.66536 20.1693 1.83203 18.3359 1.83203 13.7526V8.2526C1.83203 3.66927 3.66536 1.83594 8.2487 1.83594H12.832'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M20.1654 9.16927H16.4987C13.7487 9.16927 12.832 8.2526 12.832 5.5026V1.83594L20.1654 9.16927Z'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M6.41797 11.9141H11.918'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M6.41797 15.5859H10.0846'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </span>
          </div>
          <p className='text-small mb-7 text-xs'>Your customers can see this reason</p>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Done</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* discount modal2 */}
      <Modal
        isOpen={discountModal2}
        onClose={() => setDiscountModal2(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Discount'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='relative shadow-[0px_2px_20px_0px_#1c1c1c20]'>
            <span className='absolute top-1/2 left-4 -translate-y-1/2'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='22'
                height='22'
                viewBox='0 0 22 22'
                fill='none'
              >
                <path
                  d='M10.0898 18.3281C14.6462 18.3281 18.3398 14.6345 18.3398 10.0781C18.3398 5.52178 14.6462 1.82812 10.0898 1.82812C5.53349 1.82812 1.83984 5.52178 1.83984 10.0781C1.83984 14.6345 5.53349 18.3281 10.0898 18.3281Z'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M17.3498 18.97C17.8356 20.4366 18.9448 20.5833 19.7973 19.3C20.5765 18.1266 20.0631 17.1641 18.6515 17.1641C17.6065 17.155 17.0198 17.9708 17.3498 18.97Z'
                  stroke='#D93243'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </span>
            <Input placeholder='Enter a discount code' className={'h-[51px] pl-12'} />
          </div>
          <div className='my-4 mt-8 flex items-center'>
            <Checkbox id='custom-order' defaultChecked />
            <Label htmlFor='custom-order' className='text-heading ml-3 !font-medium'>
              Applt all eligible automatic discounts
            </Label>
          </div>
          <div className='mb-8 flex items-center'>
            <Checkbox id='custom-order' defaultChecked />
            <Label htmlFor='custom-order' className='text-heading ml-3 !font-medium'>
              Add Custom Order Discount
            </Label>
          </div>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Done</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* add product modal  */}
      <Modal
        isOpen={productModal}
        onClose={() => setProductModal(false)}
        contentClassName={'w-full md:!max-w-[991px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Products'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex flex-wrap items-center gap-5'>
            <div className='relative flex-1'>
              <Input placeholder='search product' className={'!h-[45px] pl-12'} />
              <Search size={20} className='absolute top-1/2 left-4 -translate-y-1/2 opacity-50' />
            </div>
            <div className='relative'>
              <Input placeholder='filter' className={'!h-[45px] pl-12'} />
              <span className='absolute top-1/2 left-[5px] -translate-y-1/2'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='32'
                  height='32'
                  viewBox='0 0 28 28'
                  fill='none'
                >
                  <rect width='28' height='28' rx='7.33' fill='#FCF2F2' />
                  <path
                    d='M19.1647 11.5434H16.0647C15.848 11.5434 15.6758 11.3712 15.6758 11.1545C15.6758 10.9378 15.848 10.7656 16.0647 10.7656H19.1647C19.3813 10.7656 19.5536 10.9378 19.5536 11.1545C19.5536 11.3712 19.3813 11.5434 19.1647 11.5434Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M10.897 11.5434H8.8303C8.61363 11.5434 8.44141 11.3712 8.44141 11.1545C8.44141 10.9378 8.61363 10.7656 8.8303 10.7656H10.897C11.1136 10.7656 11.2859 10.9378 11.2859 11.1545C11.2859 11.3712 11.1081 11.5434 10.897 11.5434Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M12.964 13.3498C14.1759 13.3498 15.1584 12.3673 15.1584 11.1554C15.1584 9.94342 14.1759 8.96094 12.964 8.96094C11.752 8.96094 10.7695 9.94342 10.7695 11.1554C10.7695 12.3673 11.752 13.3498 12.964 13.3498Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M19.1665 17.227H17.0998C16.8832 17.227 16.7109 17.0548 16.7109 16.8381C16.7109 16.6214 16.8832 16.4492 17.0998 16.4492H19.1665C19.3832 16.4492 19.5554 16.6214 19.5554 16.8381C19.5554 17.0548 19.3832 17.227 19.1665 17.227Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M11.9303 17.227H8.8303C8.61363 17.227 8.44141 17.0548 8.44141 16.8381C8.44141 16.6214 8.61363 16.4492 8.8303 16.4492H11.9303C12.147 16.4492 12.3192 16.6214 12.3192 16.8381C12.3192 17.0548 12.1414 17.227 11.9303 17.227Z'
                    fill='#CA2026'
                  />
                  <path
                    d='M15.0304 19.0373C16.2423 19.0373 17.2248 18.0548 17.2248 16.8429C17.2248 15.6309 16.2423 14.6484 15.0304 14.6484C13.8184 14.6484 12.8359 15.6309 12.8359 16.8429C12.8359 18.0548 13.8184 19.0373 15.0304 19.0373Z'
                    fill='#CA2026'
                  />
                </svg>
              </span>
            </div>
          </div>
          <DataTable className='!rounded !shadow-none'>
            <DataTableContent>
              <DataTableHeader>
                <DataTableRow isHeader>
                  <DataTableHead></DataTableHead>
                  <DataTableHead>Products</DataTableHead>
                  <DataTableHead className='whitespace-nowrap'>Product Code</DataTableHead>
                  <DataTableHead className='whitespace-nowrap'>
                    Available at destination
                  </DataTableHead>
                  <DataTableHead className='whitespace-nowrap'>Total available</DataTableHead>
                </DataTableRow>
              </DataTableHeader>
              <DataTableBody>
                {[{}, {}].map((product, index) => (
                  <DataTableRow key={index} className='hover:bg-primary/2'>
                    <DataTableCell className='!py-8'>
                      <Checkbox />
                    </DataTableCell>
                    <DataTableCell>
                      <div className='flex items-center gap-3'>
                        <div className='bg-primary/10 rounded-lg p-2'>
                          <Image
                            src={carImage}
                            alt='product'
                            className='min-w-10 object-cover'
                            width={50}
                            height={50}
                          />
                        </div>
                        <div>
                          <h6 className='text-paragraph mb-1 text-sm font-medium whitespace-nowrap'>
                            Spark Plugs SK20R11
                          </h6>
                          <p className='text-small flex items-center gap-2 text-xs font-normal'>
                            <span>
                              <svg
                                xmlns='http://www.w3.org/2000/svg'
                                width='14'
                                height='13'
                                viewBox='0 0 14 13'
                                fill='none'
                              >
                                <path
                                  d='M6.98047 4.82812V7.81804'
                                  stroke='#CA2026'
                                  strokeWidth='0.978519'
                                  strokeLinecap='round'
                                  strokeLinejoin='round'
                                />
                                <path
                                  d='M6.97951 12.2526H3.35572C1.28072 12.2526 0.413644 10.7696 1.41826 8.95767L3.28397 5.597L5.04204 2.43965C6.10645 0.520118 7.85256 0.520118 8.91697 2.43965L10.675 5.60298L12.5408 8.96365C13.5454 10.7755 12.6723 12.2585 10.6033 12.2585H6.97951V12.2526Z'
                                  stroke='#CA2026'
                                  strokeWidth='0.978519'
                                  strokeLinecap='round'
                                  strokeLinejoin='round'
                                />
                                <path
                                  d='M6.97656 9.61719H6.98193'
                                  stroke='#CA2026'
                                  strokeWidth='1.30469'
                                  strokeLinecap='round'
                                  strokeLinejoin='round'
                                />
                              </svg>
                            </span>
                            <span className='whitespace-nowrap'>Inventory not tracked</span>
                          </p>
                        </div>
                      </div>
                    </DataTableCell>
                    <DataTableCell className='text-center whitespace-nowrap'>
                      90901-4569
                    </DataTableCell>
                    <DataTableCell className='text-center'>-2</DataTableCell>
                    <DataTableCell className='text-center'>2</DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTableContent>
            <DataTableFooter className='mt-8 flex flex-wrap items-center gap-8'>
              <div className='flex flex-wrap items-center gap-3'>
                <Button size={'sm'} className={'min-w-32'}>
                  Add
                </Button>
                <Button variant={'outline'} size={'sm'} className={'min-w-32'}>
                  Cancel
                </Button>
              </div>
              <div>
                <Button variant={'ghost'} className={'bg-primary/3 hover:bg-primary/5'}>
                  0 Variant Selected{' '}
                </Button>
              </div>
            </DataTableFooter>
          </DataTable>
        </ModalBody>
      </Modal>
      {/* mark as accepted   */}
      <Modal
        isOpen={acceptedModal}
        onClose={() => setAcceptedModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Mark as Accepted'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <p className='text-small text-sm'>This will mark the estimate as accepted </p>
          <div className='my-5 flex flex-wrap gap-3'>
            <Button className={'sm:w-40'}>Mark as accepted</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
}
