'use client';

import carImage from '@/assets/images/carImage.svg';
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
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker, TimePicker } from '@/components/ui/date-inputs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ChevronsUpDown, Plus, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export function CreateEstimate() {
  const [estimates, setEstimates] = useState([]);
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [selectedProductIds, setSelectedProductIds] = useState(new Set());
  const [addVehicleModal, setAddVehicleModal] = useState(false);
  const [noteModal, setNoteModal] = useState(false);
  const [discountModal, setDiscountModal] = useState(false);
  const [shippingFeeModal, setShippingFeeModal] = useState(false);
  const [createJobModal, setCreateJobModal] = useState(false);
  const [createBookingModal, setCreateBookingModal] = useState(false);
  const [pickupOption, setPickupOption] = useState('pickup');
  const [dropOffOption, setDropOffOption] = useState('dropoff');
  const [selectCustomer, setSelectCustomer] = useState(null);

  const handleProductSelection = (productId, isSelected) => {
    const newSelectedIds = new Set(selectedProductIds);
    if (isSelected) {
      newSelectedIds.add(productId);
    } else {
      newSelectedIds.delete(productId);
    }
    setSelectedProductIds(newSelectedIds);
    setSelectedProduct(newSelectedIds.size);
  };

  const handleRemoveEstimate = (index) => {
    setEstimates(estimates.filter((_, i) => i !== index));
    setSelectedProduct(Math.max(0, selectedProduct - 1));
  };

  const handleAddProducts = () => {
    setShowAddProductModal(false);
    if (selectedProduct > 0) {
      const newObjects = Array(selectedProduct).fill({});
      setEstimates([...estimates, ...newObjects]);
    }
    // Reset selections after adding
    setSelectedProductIds(new Set());
    setSelectedProduct(0);
  };

  const handleCancelModal = () => {
    setShowAddProductModal(false);
    setSelectedProductIds(new Set());
    setSelectedProduct(0);
  };

  return (
    <div className='w-full'>
      <div className='flex flex-wrap items-center justify-between gap-5'>
        <div className='flex items-center gap-3'>
          <span>
            <svg
              width='44'
              height='27'
              viewBox='0 0 44 27'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M7.47578 26.9981H3.16384C1.4193 26.9981 0 25.5788 0 23.8342V3.16384C0 1.4193 1.4193 0 3.16384 0H13.2881C14.1332 0 14.9277 0.329092 15.5253 0.926688L17.6345 3.03591C18.2321 3.63351 18.5612 4.428 18.5612 5.27306V11.0829C18.5612 11.6653 18.089 12.1375 17.5066 12.1375C16.9241 12.1375 16.452 11.6653 16.452 11.0829V5.27306C16.452 4.99138 16.3422 4.72656 16.1431 4.52735L14.0338 2.41812C13.8346 2.21896 13.5698 2.10923 13.2881 2.10923H3.16384C2.58232 2.10923 2.10923 2.58232 2.10923 3.16384V23.8342C2.10923 24.4158 2.58232 24.8889 3.16384 24.8889H7.47583C8.0583 24.8889 8.53045 25.361 8.53045 25.9435C8.53045 26.5259 8.05824 26.9981 7.47578 26.9981Z'
                fill='#CA2026'
              />
              <path
                d='M11.1588 26.3787C10.5056 25.7255 10.3523 24.7359 10.7775 23.9162L12.3096 20.9626C12.4591 20.6744 12.6513 20.4118 12.8809 20.1823L21.599 11.4642C22.8326 10.2307 24.8397 10.2307 26.0733 11.4642C27.3069 12.6978 27.3069 14.705 26.0733 15.9386L17.3553 24.6566C17.1257 24.8861 16.8632 25.0784 16.5749 25.2279L13.6214 26.76C12.8014 27.1854 11.8117 27.0317 11.1588 26.3787ZM23.0904 12.9557L14.3724 21.6737C14.2959 21.7503 14.2318 21.8378 14.182 21.9339L12.6499 24.8874L15.6038 23.3556C15.6999 23.3058 15.7873 23.2417 15.8638 23.1652L24.5819 14.4472C24.993 14.036 24.993 13.3669 24.5819 12.9557C24.1707 12.5445 23.5016 12.5445 23.0904 12.9557Z'
                fill='#CA2026'
              />
              <path
                d='M13.2884 10.1249H5.27336C4.6909 10.1249 4.21875 9.6527 4.21875 9.07024C4.21875 8.48778 4.6909 8.01562 5.27336 8.01562H13.2884C13.8709 8.01562 14.343 8.48778 14.343 9.07024C14.343 9.6527 13.8708 10.1249 13.2884 10.1249Z'
                fill='#CA2026'
              />
              <path
                d='M13.2884 14.3436H5.27336C4.6909 14.3436 4.21875 13.8715 4.21875 13.289C4.21875 12.7065 4.6909 12.2344 5.27336 12.2344H13.2884C13.8709 12.2344 14.343 12.7065 14.343 13.289C14.343 13.8715 13.8708 14.3436 13.2884 14.3436Z'
                fill='#CA2026'
              />
              <path
                d='M9.06997 18.5624H5.27336C4.6909 18.5624 4.21875 18.0902 4.21875 17.5077C4.21875 16.9253 4.6909 16.4531 5.27336 16.4531H9.06997C9.65243 16.4531 10.1246 16.9253 10.1246 17.5077C10.1246 18.0902 9.65238 18.5624 9.06997 18.5624Z'
                fill='#CA2026'
              />
              <path
                d='M40.3047 15.3516L42.2998 13.0971L39.9995 11.1551'
                stroke='#343434'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </span>
          <span className='text-heading text-lg font-bold'>Create Estimate</span>
        </div>
        <div className='flex items-center gap-3'>
          <Link href='/dashboard/orders/estimates'>
            <Button className='sm:w-24' variant={'outline'}>
              Back
            </Button>
          </Link>
          <Link href='/dashboard/orders/estimates/1005'>
            <Button className='sm:w-24'>Save</Button>
          </Link>
        </div>
      </div>
      {/* estimate create form  */}
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='flex-1 space-y-11 overflow-auto'>
          {/* items  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between space-y-3 rounded-[30px] bg-white px-8 py-8 dark:bg-gray-900'>
            <div className='border-border/50 flex flex-wrap items-center justify-between gap-5 border-b-[2px] pb-1'>
              <h6 className='text-heading text-lg font-bold'>Items</h6>
              <div className='flex flex-wrap items-center gap-8'>
                <p className='text-small text-sm'>Reserve items</p>
                <p className='text-small text-sm'>Add custom items</p>
              </div>
            </div>
            <div className='relative' onClick={() => setShowAddProductModal(true)}>
              <Input placeholder='search' className={'rounded-lg pl-16'} />
              <Search size={16} className='text-small absolute top-2.5 left-8' />
            </div>
          </div>
          {/* table  */}
          {estimates.length > 0 && (
            <div className='overflow-x-auto'>
              <DataTable className='overflow-hidden rounded-lg md:rounded-xl'>
                <DataTableContent>
                  <DataTableHeader>
                    <DataTableRow isHeader className={'border-b dark:bg-gray-900'}>
                      <DataTableHead className='text-small min-w-72 !text-xs font-normal whitespace-nowrap'>
                        Item description
                      </DataTableHead>
                      <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                        Quantity
                      </DataTableHead>
                      <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                        Rate
                      </DataTableHead>
                      <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                        Discount
                      </DataTableHead>
                      <DataTableHead className='text-small min-w-28 !text-xs font-normal'>
                        Tax
                      </DataTableHead>
                      <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                        Total
                      </DataTableHead>
                      <DataTableHead className='text-small min-w-fit !text-xs font-normal'>
                        Action
                      </DataTableHead>
                    </DataTableRow>
                  </DataTableHeader>
                  <DataTableBody>
                    {estimates?.map((estimate, index) => (
                      <DataTableRow key={index} className='border-b'>
                        <DataTableCell className='min-w-72'>
                          <div className='flex items-center gap-3'>
                            <Image
                              src={carImage}
                              width={28}
                              height={20}
                              alt='car image'
                              className='bg-primary/10 min-w-14 rounded-lg p-2'
                            />
                            <div>
                              <p className='text-paragraph text-sm font-medium'>Car Repair</p>
                              <p className='text-small text-xs'>2018 Toyota Hilux ALC1805ZM</p>
                            </div>
                          </div>
                          <div className='my-2 flex items-center gap-3'>
                            <p
                              className='text-primary cursor-pointer text-sm font-medium'
                              onClick={() => setShowAddProductModal(true)}
                            >
                              Change vehicle
                            </p>
                            <p
                              className='text-small cursor-pointer text-sm font-medium'
                              onClick={() => handleRemoveEstimate(index)}
                            >
                              Remove vehicle
                            </p>
                          </div>
                        </DataTableCell>
                        <DataTableCell className={'min-w-24'}>
                          <Input defaultValue='1' />
                        </DataTableCell>
                        <DataTableCell className={'min-w-24'}>
                          <Input defaultValue='3455' />
                        </DataTableCell>
                        <DataTableCell className='min-w-24'>
                          <span className='flex items-center gap-1'>
                            <Input defaultValue='10' />
                            <span>%</span>
                          </span>
                        </DataTableCell>
                        <DataTableCell className={'min-w-28'}>
                          <Input defaultValue='Vat 16%' />
                        </DataTableCell>
                        <DataTableCell className={'min-w-24'}>
                          <Input defaultValue='5400' />
                        </DataTableCell>
                        <DataTableCell className={'min-w-fit'}>
                          <span
                            className='cursor-pointer'
                            onClick={() => handleRemoveEstimate(index)}
                          >
                            <svg
                              xmlns='http://www.w3.org/2000/svg'
                              width='22'
                              height='24'
                              viewBox='0 0 22 24'
                              fill='none'
                            >
                              <path
                                d='M20.8021 5.37818C17.1387 5.01514 13.4533 4.82812 9.77893 4.82812C7.6007 4.82812 5.42247 4.93814 3.24424 5.15816L1 5.37818'
                                stroke='#D93243'
                                strokeWidth='1.98021'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                              />
                              <path
                                d='M7.04297 4.26734L7.28499 2.82619C7.46101 1.78108 7.59303 1 9.45222 1H12.3345C14.1937 1 14.3367 1.82509 14.5018 2.83719L14.7438 4.26734'
                                stroke='#D93243'
                                strokeWidth='1.98021'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                              />
                              <path
                                d='M18.4329 8.85156L17.7178 19.9297C17.5968 21.6569 17.4978 22.9991 14.4285 22.9991H7.36575C4.29643 22.9991 4.19742 21.6569 4.0764 19.9297L3.36133 8.85156'
                                stroke='#D93243'
                                strokeWidth='1.98021'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                              />
                              <path
                                d='M9.06445 16.9531H12.7278'
                                stroke='#D93243'
                                strokeWidth='1.98021'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                              />
                              <path
                                d='M8.1582 12.5547H13.6588'
                                stroke='#D93243'
                                strokeWidth='1.98021'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                              />
                            </svg>
                          </span>
                        </DataTableCell>
                      </DataTableRow>
                    ))}
                    <p
                      className='text-primary mt-5 ml-5 cursor-pointer text-sm'
                      onClick={() => setAddVehicleModal(true)}
                    >
                      Add vehicle
                    </p>
                  </DataTableBody>
                </DataTableContent>
              </DataTable>
            </div>
          )}

          {/* Payment pending  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white px-8 py-8 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Payment</h6>
            </div>
            {/* content  */}
            <div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Subtotal</p>
                <p className='text-small justify-self-center text-sm'>3 Items</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 37,455.00</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p
                  className='text-primary cursor-pointer text-sm'
                  onClick={() => setDiscountModal(true)}
                >
                  Add Discount
                </p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p
                  className='text-primary cursor-pointer text-sm'
                  onClick={() => setShippingFeeModal(true)}
                >
                  Add shipping or delivery
                </p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-primary cursor-pointer text-sm'>Estimated Tax</p>
                <p className='text-small justify-self-center text-sm'>Vat 16%</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
              <div className='flex items-center justify-between gap-4'>
                <p className='text-heading font-bold'>Total (ZMW)</p>
                <p className='text-primary font-bold'>ZK 43449.80</p>
              </div>
            </div>
          </div>
          {/* booking section  */}
          <div className='flex w-full flex-col flex-wrap justify-between overflow-x-auto rounded-[30px] bg-white px-8 py-0 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Booking</h6>
            </div>
            {/* content  */}
            <div className='overflow-x-auto'>
              {/* {[{}].map((item, index) => (
                <div
                  key={index}
                  className='dark:border-input dark:border-b-input flex min-w-xl items-center justify-between gap-2 overflow-hidden border-b border-b-[#BEBEBE] pb-5'
                >
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <Badge className={'bg-primary/10 text-primary border-primary/50'}>
                    View Details
                  </Badge>
                </div>
              ))} */}
              <p
                className='text-paragraph mt-3 flex cursor-pointer items-center gap-1 text-sm font-semibold'
                onClick={() => setCreateBookingModal(true)}
              >
                <Plus size={16} /> Add Booking
              </p>
            </div>
          </div>
          {/* job section  */}
          <div className='flex w-full flex-col flex-wrap justify-between overflow-x-auto rounded-[30px] bg-white px-8 py-0 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Job</h6>
            </div>
            {/* content  */}
            <div className='overflow-x-auto'>
              {/* {[{}].map((item, index) => (
                <div
                  key={index}
                  className='dark:border-input dark:border-b-input flex min-w-xl items-center justify-between gap-2 overflow-hidden border-b border-b-[#BEBEBE] pb-5'
                >
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <p className='text-small text-sm'>INSP-0078</p>
                  <Badge className={'bg-primary/10 text-primary border-primary/50'}>
                    View Details
                  </Badge>
                </div>
              ))} */}
              <p
                className='text-paragraph mt-3 flex cursor-pointer items-center gap-1 text-sm font-semibold'
                onClick={() => setCreateJobModal(true)}
              >
                <Plus size={16} /> Add Job
              </p>
            </div>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
          {/* notes  */}
          <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-8 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Notes</h6>
              <span
                className='text-primary cursor-pointer text-sm'
                onClick={() => setNoteModal(true)}
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>No notes from customer</p>
            </div>
          </div>
          {/* customer, contact, shipping address, billing address  */}
          <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-8 dark:bg-gray-900'>
            {/* customer head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Customer</h6>
              {selectCustomer && (
                <span className='text-heading font-bold'>
                  <Plus
                    size={16}
                    className='rotate-45 cursor-pointer'
                    onClick={() => setSelectCustomer(null)}
                  />
                </span>
              )}
            </div>
            {/* customer content  */}
            {!selectCustomer ? (
              <div className='relative'>
                <Input placeholder='Search customer' className={'!h-[45px] pl-10'} />
                <span className='absolute top-3.5 left-3.5'>
                  <svg
                    width='15'
                    height='15'
                    viewBox='0 0 15 15'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M6.77781 12.5556C9.96881 12.5556 12.5556 9.96881 12.5556 6.77781C12.5556 3.58681 9.96881 1 6.77781 1C3.58681 1 1 3.58681 1 6.77781C1 9.96881 3.58681 12.5556 6.77781 12.5556Z'
                      stroke='#BEBEBE'
                      strokeWidth='1.44445'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M14.0011 14.0011L10.8594 10.8594'
                      stroke='#BEBEBE'
                      strokeWidth='1.44445'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
                <div className='border-border/40 relative mt-3 rounded-xl border bg-white p-6 px-3 shadow-lg'>
                  <Button
                    variant={'outline'}
                    className={
                      'border-primary/40 bg-primary/2 hover:bg-primary/2 hover:text-primary text-primary w-full !rounded-full font-normal'
                    }
                  >
                    <Plus />
                    <span>Create Customer</span>
                  </Button>
                  <div className='mt-5 max-h-[150px] space-y-1 overflow-y-auto'>
                    {[{}, {}].map((item, index) => (
                      <div
                        key={index}
                        className='hover:bg-primary/10 cursor-pointer rounded-xl p-3'
                        onClick={() => setSelectCustomer('Billy Mark')}
                      >
                        <p className='font-bold'>Billy Mark</p>
                        <p className='font-normal'>Markjet002</p>
                      </div>
                    ))}
                  </div>
                  <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
                </div>
              </div>
            ) : (
              <>
                <div className='space-y-2'>
                  <p className='grid grid-cols-2 gap-5'>
                    <span className='text-small text-sm'>Name</span>
                    <span className='text-heading justify-self-end text-sm font-bold'>
                      Billy Smith
                    </span>
                  </p>
                  <p className='grid grid-cols-2 gap-5'>
                    <span className='text-small text-sm'>Order</span>
                    <span className='text-heading justify-self-end text-sm font-bold'>
                      2 Orders
                    </span>
                  </p>
                  <p className='text-small text-sm'>Customer is irate with the speed of delivery</p>
                </div>
                <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
                  <h6 className='text-heading mt-5 font-bold'>Address</h6>
                </div>
                <div className='space-y-2'>
                  <p className='grid grid-cols-2 gap-5'>
                    <span className='text-small text-sm'>Address</span>
                    <span className='flex flex-col justify-self-end'>
                      <span className='text-heading text-end text-sm font-bold'>Billy Smith</span>
                      <span className='text-heading text-end text-sm font-bold'>CFAO</span>
                      <span className='text-heading text-end text-sm font-bold'>Zambia</span>
                      <span className='text-heading text-end text-sm font-bold'>+26097XXXXX48</span>
                    </span>
                  </p>
                </div>
              </>
            )}
          </div>
          {/* market  */}
          <div className='createDiscountBoxShadow w-full rounded-[30px] bg-white px-8 py-8 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-3 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2'>
              <h6 className='text-heading font-bold'>Market</h6>
              <span
                onClick={() => setPricingModal(true)}
                className='text-primary cursor-pointer text-sm'
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <div className='space-y-2'>
              <p className='text-small text-sm'>Pricing</p>
              <p className='text-small text-sm'>Zambia (AWM ZK)</p>
            </div>
          </div>
        </div>
      </div>
      {/* add product modal  */}
      {showAddProductModal && (
        <Modal
          isOpen={showAddProductModal}
          onClose={handleCancelModal}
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
                  {[{ id: 1 }, { id: 2 }].map((product, index) => (
                    <DataTableRow key={product.id} className='hover:bg-primary/2'>
                      <DataTableCell className='!py-8'>
                        <Checkbox
                          checked={selectedProductIds.has(product.id)}
                          onCheckedChange={(val) =>
                            handleProductSelection(product.id, val === true)
                          }
                        />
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
                  <Button size={'sm'} className={'min-w-32'} onClick={handleAddProducts}>
                    Add
                  </Button>
                  <Button
                    variant={'outline'}
                    size={'sm'}
                    className={'min-w-32'}
                    onClick={handleCancelModal}
                  >
                    Cancel
                  </Button>
                </div>
                <div>
                  <Button variant={'ghost'} className={'bg-primary/3 hover:bg-primary/5'}>
                    {selectedProduct} Variant Selected
                  </Button>
                </div>
              </DataTableFooter>
            </DataTable>
          </ModalBody>
        </Modal>
      )}
      {/* add vehicle modal  */}
      <Modal
        isOpen={addVehicleModal}
        onClose={() => {
          setAddVehicleModal(false);
          setSelectVehicleModal(true);
        }}
        primaryCloseButton
      >
        <ModalBody>
          <div className='space-y-8 p-6'>
            <h2 className='text-2xl font-bold'>Add Vehicle</h2>
            <p className='text-paragraph text-sm'>
              Enter the vehicle registration for your vehicle, then 'Look up' your vehicle details.
            </p>

            <div className='relative'>
              <Label htmlFor='reg' className='text-paragraph mb-2 block font-medium'>
                Vehicle Registration number
              </Label>
              <Input
                id='reg'
                className='border-border text-paragraph !py-[19px] !pr-3 font-semibold'
                defaultValue='e.g. ALB4072ZM'
              />
              <span className='absolute top-1/2 right-2.5'>
                <svg
                  width='20'
                  height='20'
                  viewBox='0 0 20 20'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M9.99935 1.66797C5.40768 1.66797 1.66602 5.40964 1.66602 10.0013C1.66602 14.593 5.40768 18.3346 9.99935 18.3346C14.591 18.3346 18.3327 14.593 18.3327 10.0013C18.3327 5.40964 14.591 1.66797 9.99935 1.66797ZM13.9827 8.08464L9.25768 12.8096C9.14102 12.9263 8.98268 12.993 8.81602 12.993C8.64935 12.993 8.49102 12.9263 8.37435 12.8096L6.01602 10.4513C5.77435 10.2096 5.77435 9.80964 6.01602 9.56797C6.25768 9.3263 6.65768 9.3263 6.89935 9.56797L8.81602 11.4846L13.0993 7.2013C13.341 6.95964 13.741 6.95964 13.9827 7.2013C14.2243 7.44297 14.2243 7.83464 13.9827 8.08464Z'
                    fill='#6CCC34'
                  />
                </svg>
              </span>
            </div>
            <div className='flex gap-4'>
              <Button
                variant='default'
                className='sm:px-14'
                onClick={() => {
                  setAddVehicleModal(false);
                }}
              >
                Add
              </Button>
            </div>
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
            <Button className={'sm:w-40'} onClick={() => setDiscountModal(false)}>
              Done
            </Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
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
      {/* note modal  */}
      <Modal
        isOpen={noteModal}
        onClose={() => setNoteModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Note'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <div className='mt-5 mb-8'>
            <Textarea className={'h-[200px]'} />
          </div>
          <div className='flex flex-wrap gap-3'>
            <Button className={'sm:w-40'} onClick={() => setNoteModal(false)}>
              Done
            </Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* create job modal  */}
      <Modal
        isOpen={createJobModal}
        onClose={() => setCreateJobModal(false)}
        contentClassName={'md:max-w-[768px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Job'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div>
            <div className='relative mb-4'>
              <Input placeholder='search job' className={'h-[45px] rounded-xl pl-10'} />
              <span className='absolute top-1/2 left-2.5 -translate-y-1/2'>
                <svg
                  width='18'
                  height='18'
                  viewBox='0 0 18 18'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M8.13894 14.3027C11.8147 14.3027 14.7945 11.4209 14.7945 7.86617C14.7945 4.3114 11.8147 1.42969 8.13894 1.42969C4.46318 1.42969 1.4834 4.3114 1.4834 7.86617C1.4834 11.4209 4.46318 14.3027 8.13894 14.3027Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M13.9951 14.7996C14.387 15.9438 15.2818 16.0583 15.9696 15.057C16.5981 14.1416 16.184 13.3907 15.0452 13.3907C14.2022 13.3835 13.7289 14.02 13.9951 14.7996Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='border-border/40 relative rounded-xl border bg-white px-14 py-6 shadow-lg'>
              <Button
                variant={'outline'}
                className={
                  'border-primary/40 bg-primary/2 hover:bg-primary/2 hover:text-primary text-primary w-full !rounded-full font-normal'
                }
              >
                <Plus />
                <span>Create Job</span>
              </Button>
              <div className='mt-5'>
                <p className='text-lg font-bold'>INSP-1220098-88765</p>
                <p className='font-normal'>Toyota Hilux Repairs </p>
              </div>
              <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
            </div>
          </div>
          <div className='mt-10 flex flex-wrap items-center gap-2'>
            <Button className={'sm:w-40'}>Add</Button>
            <Button
              className={'sm:w-40'}
              variant={'outline'}
              onClick={() => setCreateJobModal(false)}
            >
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* create booking modal */}
      <Modal
        isOpen={createBookingModal}
        onClose={() => setCreateBookingModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Booking Information'
          className='border-border/50 border-b px-10 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-4 px-10'>
          <div className='w-full'>
            <Label htmlFor='Tile/Service' className={'mb-3 !text-sm'}>
              Tile/Service
            </Label>
            <Select
              id='Tile/Service'
              defaultValue='Fitness Renewal'
              className={'h-11 font-bold sm:!pl-8'}
            >
              <SelectTrigger className={'!h-11 w-full !rounded-lg pl-10 !font-bold'}>
                <SelectValue placeholder='Select Tile/Service' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Fitness Renewal'>Fitness Renewal</SelectItem>
                <SelectItem value='Vehicle Registration'>Vehicle Registration</SelectItem>
                <SelectItem value='Vehicle Inspection'>Vehicle Inspection</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='w-full'>
            <Label htmlFor='Customer Name' className={'mb-3 !text-sm'}>
              Customer Name
            </Label>
            <Select
              id='Customer Name'
              defaultValue='Majorie Brown'
              className={'h-11 font-bold sm:!pl-8'}
            >
              <SelectTrigger className={'!h-11 w-full !rounded-lg pl-10 !font-bold'}>
                <SelectValue placeholder='Select Customer Name' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Majorie Brown'>Majorie Brown</SelectItem>
                <SelectItem value='John Doe'>John Doe</SelectItem>
                <SelectItem value='Jane Smith'>Jane Smith</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='w-full'>
            <Label htmlFor='Vehicle' className={'mb-3 !text-sm'}>
              Vehicle
            </Label>
            <Select
              id='Vehicle'
              defaultValue='Toyota Hilux (ALC18009)'
              className={'h-11 font-bold sm:!pl-8'}
            >
              <SelectTrigger className={'!h-11 w-full !rounded-lg pl-10 !font-bold'}>
                <SelectValue placeholder='Select Vehicle' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Toyota Hilux (ALC18009)'>Toyota Hilux (ALC18009)</SelectItem>
                <SelectItem value='Honda Accord (XYZ12345)'>Honda Accord (XYZ12345)</SelectItem>
                <SelectItem value='Ford Focus (ABC98765)'>Ford Focus (ABC98765)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='w-full'>
            <Label htmlFor='Booking date & time' className={'mb-3 !text-sm'}>
              Booking date & time
            </Label>
            <div className='flex flex-col items-center gap-3 sm:flex-row sm:gap-0'>
              <DatePicker
                initialDate={new Date()}
                buttonClassName={
                  'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-r-none !font-bold'
                }
                className={'w-full'}
              />
              <TimePicker
                initialDate={new Date()}
                buttonClassName={
                  'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-l-none !font-bold'
                }
                className={'w-full'}
              />
            </div>
          </div>
          <div className='w-full'>
            <Label htmlFor='Note' className={'mb-3 !text-sm'}>
              Note
            </Label>
            <Input id='Note' defaultValue='Lorem Ipsum' className={'h-11 font-bold sm:!pl-8'} />
          </div>
          <div className='flex items-center gap-3'>
            <Checkbox defaultChecked />
            <span className='text-heading text-md font-semibold'>
              Add Pickup/ Drop Off Information
            </span>
          </div>
          {/* Pickup Information   */}
          <p className='text-heading text-md mt-4 font-semibold'>Pickup Information</p>
          <div>
            <RadioGroup value={pickupOption} onValueChange={setPickupOption}>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='pickup' id='pickup' />
                <Label htmlFor='pickup' className={'!text-heading !text-sm !font-semibold'}>
                  Date & Locations
                </Label>
              </div>
              {pickupOption === 'pickup' && (
                <div className='ml-6 space-y-5'>
                  <div className='w-full'>
                    {/* <Label htmlFor='Date & Locations' className={'mb-3 !text-sm'}>
                      Date & Locations
                    </Label> */}
                    <div className='flex flex-col items-center gap-3 sm:flex-row sm:gap-0'>
                      <DatePicker
                        initialDate={new Date()}
                        buttonClassName={
                          'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-r-none !font-bold'
                        }
                        className={'w-full'}
                      />
                      <TimePicker
                        initialDate={new Date()}
                        buttonClassName={
                          'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-l-none !font-bold'
                        }
                        className={'w-full'}
                      />
                    </div>
                  </div>
                  <div className='w-full'>
                    <Label htmlFor='Location' className={'mb-3 !text-sm'}>
                      Location
                    </Label>
                    <Input
                      id='Location'
                      defaultValue='Lorem Ipsum'
                      className={'h-11 font-bold sm:!pl-8'}
                    />
                  </div>
                  <div className='w-full'>
                    <Label htmlFor='Assigned to' className={'mb-3 !text-sm'}>
                      Assigned to
                    </Label>
                    <Select
                      id='Assigned to'
                      defaultValue='Phiip Mujuta'
                      className={'h-11 font-bold sm:!pl-8'}
                    >
                      <SelectTrigger className={'!h-11 w-full !rounded-lg pl-10 !font-bold'}>
                        <SelectValue placeholder='Assigned to' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Phiip Mujuta'>Phiip Mujuta</SelectItem>
                        <SelectItem value='John Doe'>John Doe</SelectItem>
                        <SelectItem value='Jane Smith'>Jane Smith</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='No pickup' id='No pickup' />
                <Label htmlFor='No pickup' className={'!text-heading !text-sm !font-semibold'}>
                  No pickup
                </Label>
              </div>
            </RadioGroup>
          </div>
          {/* Drop Off Information    */}
          <p className='text-heading text-md mt-4 font-semibold'>Drop Off Information </p>
          <div>
            <RadioGroup value={dropOffOption} onValueChange={setDropOffOption}>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='dropoff' id='dropoff' />
                <Label htmlFor='dropoff' className={'!text-heading !text-sm !font-semibold'}>
                  Date & Locations
                </Label>
              </div>
              {dropOffOption === 'dropoff' && (
                <div className='ml-6 space-y-5'>
                  <div className='w-full'>
                    {/* <Label htmlFor='Date & Locations' className={'mb-3 !text-sm'}>
                      Date & Locations
                    </Label> */}
                    <div className='flex flex-col items-center gap-3 sm:flex-row sm:gap-0'>
                      <DatePicker
                        initialDate={new Date()}
                        buttonClassName={
                          'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-r-none !font-bold'
                        }
                        className={'w-full'}
                      />
                      <TimePicker
                        initialDate={new Date()}
                        buttonClassName={
                          'h-11 pl-5 text-heading sm:!pl-8 w-full sm:!rounded-l-none !font-bold'
                        }
                        className={'w-full'}
                      />
                    </div>
                  </div>
                  <div className='w-full'>
                    <Label htmlFor='Location' className={'mb-3 !text-sm'}>
                      Location
                    </Label>
                    <Input
                      id='Location'
                      defaultValue='Lorem Ipsum'
                      className={'h-11 font-bold sm:!pl-8'}
                    />
                  </div>
                </div>
              )}
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='Same as pick up' id='Same as pick up' />
                <Label
                  htmlFor='Same as pick up'
                  className={'!text-heading !text-sm !font-semibold'}
                >
                  Same as pick up
                </Label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='No drop off' id='No drop off' />
                <Label htmlFor='No drop off' className={'!text-heading !text-sm !font-semibold'}>
                  No drop off
                </Label>
              </div>
            </RadioGroup>
          </div>
        </ModalBody>
        <ModalFooter className={'mt-5 justify-start px-10'}>
          <Button className={'mr-2 w-32'} onClick={() => setCreateBookingModal(false)}>
            Save
          </Button>
          <Button className={'w-32'} variant={'outline'}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
