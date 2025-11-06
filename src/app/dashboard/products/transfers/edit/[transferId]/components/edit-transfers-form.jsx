'use client';

import carImage from '@/assets/images/carImage.png';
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
import { DatePicker } from '@/components/ui/date-inputs';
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
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Clock4, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export function EditTransferForm({ transfer }) {
  const [productsModalOpen, setProductsModalOpen] = React.useState(false);
  const [costSummaryModalOpen, setCostSummaryModalOpen] = React.useState(false);
  const [addAdjustment, setAddAdjustment] = React.useState(false);
  const [manageCostSummary, setManageCostSummary] = React.useState([
    {
      adjustment: 'Shipping',
      amount: 'Zk 0.00',
    },
  ]);
  return (
    <div>
      {/* controls  */}
      <div className='mb-8 flex items-center justify-end gap-2'>
        <Button variant={'outline'} size={'sm'} className={'min-w-32'}>
          Discard
        </Button>
        <Button size={'sm'} className={'min-w-32'}>
          Save
        </Button>
      </div>
      {/* form  */}
      <div>
        <div className='flex-1 space-y-11'>
          {/* Origin, destination, */}
          <div className='createDiscountBoxShadow card-box grid w-full grid-cols-1 space-y-3 gap-x-8 gap-y-3 lg:grid-cols-2'>
            {/* Origin  */}
            <div className='relative'>
              <Label
                htmlFor='Origin'
                className='text-paragraph mb-3 !text-base !font-medium capitalize'
              >
                Origin
              </Label>
              <Select disabled={transfer.status === 'Pending'}>
                <SelectTrigger
                  customArrow={transfer.status === 'Pending' && true}
                  className={cn(
                    'text-heading !h-[51px] w-full pl-8 !text-base font-bold',
                    transfer.status === 'Pending' &&
                      'border-none !pl-0 shadow-none disabled:opacity-100',
                  )}
                >
                  <SelectValue placeholder='Select Origin' />
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='compliance'>Compliance</SelectItem>
                  <SelectItem value='_' className={'text-primary'}>
                    <Link href={'#'}>Create a Origin</Link>
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className='text-paragraph mt-2 mb-3 !text-base font-medium capitalize'>
                #2775 Manchinchi Rd, Lusaka
              </p>
            </div>
            {/* Destination  */}
            <div className='relative'>
              <Label
                htmlFor='Destination'
                className='!text-paragraph mb-3 !text-base !font-medium capitalize'
              >
                Destination
              </Label>
              <Select disabled={transfer.status === 'Pending'}>
                <SelectTrigger
                  customArrow={transfer.status === 'Pending' && true}
                  className={cn(
                    'text-heading !h-[51px] w-full pl-8 !text-base font-bold',
                    transfer.status === 'Pending' &&
                      'border-none !pl-0 shadow-none disabled:opacity-100',
                  )}
                >
                  <SelectValue placeholder='Select Destination' />
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='destination-a'>Destination A</SelectItem>
                  <SelectItem value='destination-b'>Destination B</SelectItem>
                  <SelectItem value='destination-c'>Destination C</SelectItem>
                </SelectContent>
              </Select>
              <p className='text-paragraph mt-2 mb-3 !text-base font-medium capitalize'>
                Lusaka, Lusaka
              </p>
            </div>
            {/* cash on delivery draft transfer  */}
            {transfer.status === 'Draft' ||
              (transfer.status === 'Pending' && (
                <div className='col-span-1 lg:col-span-2'>
                  {transfer.status === 'Pending' && (
                    <span className='relative mb-4 block h-2 w-full rounded-full bg-gray-200 dark:bg-gray-800'>
                      <span className='bg-primary absolute top-0 left-0 block h-2 w-0/3 rounded-full'></span>
                    </span>
                  )}
                  <p className='flex flex-wrap items-center justify-between gap-4'>
                    <span className='text-heading font-bold'>Cash on Delivery</span>
                    <span className='text-paragraph text-sm font-medium'>
                      Total Received : 0 of 1
                    </span>
                  </p>
                </div>
              ))}
            {/* receive item bar  */}
            {transfer.status === 'Received' && (
              <div className='col-span-1 lg:col-span-2'>
                <span className='relative block h-2 w-full rounded-full bg-gray-200 dark:bg-gray-800'>
                  <span className='bg-primary absolute top-0 left-0 block h-2 w-2/3 rounded-full'></span>
                </span>
                <p className='flex flex-wrap items-center justify-between gap-4 py-3'>
                  <span className='font-bold'>Cash on Delivery</span>
                  <span className='text-sm font-medium'>Total Received : 2 of 3</span>
                </p>
              </div>
            )}
          </div>
          {/* Add Products */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-b-[#BEBEBE] pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Products</h6>
              <Button
                size={'sm'}
                className={'max-w-fit'}
                onClick={() => setProductsModalOpen(true)}
              >
                Add Product
              </Button>
            </div>
            {/* body  */}
            <DataTable className='mt-8'>
              <DataTableContent>
                <DataTableHeader>
                  <DataTableRow isHeader>
                    <DataTableHead>Products</DataTableHead>
                    <DataTableHead className='whitespace-nowrap'>SKU</DataTableHead>
                    <DataTableHead className='text-end'>Quantity</DataTableHead>
                  </DataTableRow>
                </DataTableHeader>
                <DataTableBody>
                  {[{}, {}].map((product, index) => (
                    <DataTableRow key={index} className='hover:bg-primary/2'>
                      <DataTableCell>
                        <div className='flex items-center gap-3'>
                          <Image
                            src={carImage}
                            alt='product'
                            className='min-w-10 object-cover'
                            width={50}
                            height={50}
                          />
                          <h6 className='text-paragraph text-sm font-medium whitespace-nowrap'>
                            Product Name
                          </h6>
                        </div>
                      </DataTableCell>
                      <DataTableCell
                        className='text-paragraph text-sm font-medium'
                        onDoubleClick={(e) => e.target.setAttribute('contentEditable', true)}
                      >
                        123456789
                      </DataTableCell>
                      <DataTableCell
                        className='text-paragraph flex justify-end text-sm font-medium'
                        onDoubleClick={(e) => e.target.setAttribute('contentEditable', true)}
                      >
                        <Input type={'search'} defaultValue='20' className={'max-w-[200px]'} />
                      </DataTableCell>
                    </DataTableRow>
                  ))}
                </DataTableBody>
              </DataTableContent>
            </DataTable>
          </div>
          {/* shipping details  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Shipment Details</h6>
            </div>
            {/* body  */}
            <div className='mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-16'>
              <div className='w-full'>
                <Label className={'text-paragraph mb-3 font-medium'}>Estimated arrival</Label>
                <DatePicker
                  iconClassName={'text-primary opacity-100'}
                  buttonClassName={cn(
                    'w-full !h-[51px]',
                    transfer.status === 'Pending' &&
                      'border-none !pl-0 shadow-none justify-start disabled:opacity-100 hover:bg-white dark:hover:bg-gray-900',
                  )}
                  disabled={transfer.status === 'Pending'}
                  initialDate={new Date()}
                  icon={transfer.status === 'Pending' ? false : true}
                />
              </div>
              <div className='w-full'>
                <Label className={'text-paragraph mb-3 font-medium'}>Shipping carrier</Label>
                <Select disabled={transfer.status === 'Pending'}>
                  <SelectTrigger
                    customArrow={transfer.status === 'Pending' && true}
                    className={cn(
                      'text-heading !h-[51px] w-full pl-8 !text-base',
                      transfer.status === 'Pending' &&
                        'border-none !pl-0 shadow-none disabled:opacity-100',
                    )}
                  >
                    <SelectValue placeholder='Select Carrier' />
                  </SelectTrigger>
                  <SelectContent className={'w-full'}>
                    <SelectItem value='compliance'>Compliance</SelectItem>
                    <SelectItem value='change-of-details'>Change of Details</SelectItem>
                    <SelectItem value='change-of-ownership'>Change of Ownership</SelectItem>
                    <SelectItem value='change-of-vehicle'>Change of Vehicle</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className='w-full'>
                <Label className={'text-paragraph mb-3 font-medium'}>Tracking number</Label>
                <Select defaultValue='34323432423433' disabled={transfer.status === 'Pending'}>
                  <SelectTrigger
                    customArrow={transfer.status === 'Pending' && true}
                    className={cn(
                      'text-heading !h-[51px] w-full pl-8 !text-base',
                      transfer.status === 'Pending' &&
                        'border-none !pl-0 shadow-none disabled:opacity-100',
                    )}
                  >
                    <SelectValue placeholder='' />
                  </SelectTrigger>
                  <SelectContent className={'w-full'}>
                    <SelectItem value='34323432423432'>34323432423432</SelectItem>
                    <SelectItem value='34323432423433'>34323432423433</SelectItem>
                    <SelectItem value='34323432423434'>34323432423434</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          {/* Additional detail  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Additional Details</h6>
            </div>
            {/* body  */}
            <div className='mt-8 flex flex-col gap-8 space-y-6 lg:flex-row lg:gap-16'>
              <div className='w-full lg:w-1/2'>
                <Label htmlFor='referenceNumber' className={'text-paragraph mb-2.5 font-medium'}>
                  Reference Number
                </Label>
                <Input
                  id='referenceNumber'
                  className={cn(
                    'text-heading pl-8 font-bold',
                    transfer.status === 'Pending' && 'border-none shadow-none disabled:opacity-100',
                  )}
                  disabled={transfer.status === 'Pending'}
                  defaultValue='000000000000'
                />
              </div>
              <div className='w-full lg:w-1/2'>
                <Label htmlFor='tags' className={'text-paragraph mb-2.5 font-medium'}>
                  Tags
                </Label>
                <Input
                  id='tags'
                  className={cn(
                    'text-heading pl-8 font-bold',
                    transfer.status === 'Pending' && 'border-none shadow-none disabled:opacity-100',
                  )}
                  disabled={transfer.status === 'Pending'}
                  defaultValue='Tag 1, Tag 2, Tag 3'
                />
              </div>
            </div>
          </div>
          {/* Timeline  */}
          <div className='card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Timeline</h6>
            </div>
            {/* body  */}
            <div>
              <Textarea
                placeholder='Leave a comment'
                className={'text-small h-[130px] p-4 pl-8 text-sm'}
              ></Textarea>
              <div className='bg-primary/5 flex flex-col gap-5 rounded-b-3xl p-6 lg:flex-row lg:items-center lg:gap-8'>
                <Button className={'w-[161px]'}>Post</Button>
                <p className='text-small text-sm'>Only you and other staff can see comments </p>
              </div>
            </div>
          </div>
          {/* today  */}
          <div className='card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Today</h6>
            </div>
            {/* body  */}
            <div className='ml-5 space-y-5'>
              {timeLines.map((item, index) => (
                <div
                  key={item.id}
                  className='createDiscountBoxShadow relative space-y-2.5 rounded-3xl bg-white p-5 dark:bg-gray-800/50'
                >
                  {index === 0 && (
                    <span className='absolute top-4.5 -left-6.5'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='13'
                        height='13'
                        viewBox='0 0 13 13'
                        fill='none'
                      >
                        <circle
                          cx='6.5'
                          cy='6.5'
                          r='6.13889'
                          stroke='#BEBEBE'
                          strokeWidth='0.722222'
                        />
                        <circle cx='6.49935' cy='6.4974' r='4.33333' fill='#CA2026' />
                      </svg>
                    </span>
                  )}
                  {index !== 0 && (
                    <span className='absolute top-4.5 -left-6.5'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='13'
                        height='13'
                        viewBox='0 0 13 13'
                        fill='none'
                      >
                        <circle
                          cx='6.5'
                          cy='6.5'
                          r='6.13889'
                          stroke='#BEBEBE'
                          strokeWidth='0.722222'
                        />
                      </svg>
                    </span>
                  )}
                  {index !== timeLines.length - 1 && (
                    <span className='absolute top-[35px] -left-5 h-full border-r border-dashed'></span>
                  )}
                  <p className='text-paragraph font-medium'>{item.comment}</p>
                  <p className='flex items-center gap-2'>
                    <Clock4 size={16} className='text-primary' />
                    <span className='text-paragraph text-sm'>{item.time}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* add product modal  */}
      <Modal
        isOpen={productsModalOpen}
        onClose={() => setProductsModalOpen(false)}
        contentClassName={'w-full md:!max-w-[768px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Products'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex flex-wrap items-center gap-5'>
            <div className='relative flex-1'>
              <Input placeholder='search product' className={'pl-7'} />
              <Search
                size={13}
                className='absolute top-[19px] left-2.5 -translate-y-1/2 opacity-50'
              />
            </div>
            <div className='relative'>
              <Input placeholder='filter' className={'pl-10'} />
              <span className='absolute top-[18px] left-[5px] -translate-y-1/2'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='28'
                  height='28'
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
                  <DataTableHead className='whitespace-nowrap'>
                    Available at destination
                  </DataTableHead>
                  <DataTableHead className='whitespace-nowrap'>Total available</DataTableHead>
                </DataTableRow>
              </DataTableHeader>
              <DataTableBody>
                {[{}, {}].map((product, index) => (
                  <DataTableRow key={index} className='hover:bg-primary/2'>
                    <DataTableCell>
                      <Checkbox />
                    </DataTableCell>
                    <DataTableCell>
                      <div className='flex items-center gap-3'>
                        <Image
                          src={carImage}
                          alt='product'
                          className='min-w-10 object-cover'
                          width={50}
                          height={50}
                        />
                        <div>
                          <h6 className='text-paragraph text-sm font-medium whitespace-nowrap'>
                            Product Name
                          </h6>
                        </div>
                      </div>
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
      {/* cost summary modal  */}
      <Modal
        isOpen={costSummaryModalOpen}
        onClose={() => setCostSummaryModalOpen(false)}
        contentClassName={'w-full md:!max-w-[768px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Manage Cost Summary'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='grid grid-cols-2 gap-8'>
            <h4 className='text-paragraph font-bold'>Adjustment</h4>
            <h4 className='text-paragraph font-bold'>Amount</h4>
          </div>
          <div className='mt-5 space-y-3'>
            {manageCostSummary.map((item, index) => (
              <div key={index} className='grid grid-cols-2 gap-8'>
                <Label htmlFor={item.adjustment} className='text-paragraph text-sm font-medium'>
                  {item.adjustment}
                </Label>
                <Input
                  type={'search'}
                  id='shipping'
                  className={'text-paragraph pl-7 text-sm font-medium'}
                  defaultValue={item.amount}
                />
              </div>
            ))}
          </div>
          {!addAdjustment ? (
            <p className='text-primary mt-8' onClick={() => setAddAdjustment(!addAdjustment)}>
              Add Adjustment
            </p>
          ) : (
            <div className='mt-8'>
              <Select
                onValueChange={(value) => {
                  setAddAdjustment(!addAdjustment);
                  setManageCostSummary((prev) => [
                    ...prev,
                    {
                      adjustment: value,
                      amount: '',
                    },
                  ]);
                }}
              >
                <SelectTrigger className='text-heading !h-[51px] !text-base'>
                  <SelectValue placeholder='Select Adjustment' />
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='custom-duties'>Custom Duties</SelectItem>
                  <SelectItem value='discount'>Discount</SelectItem>
                  <SelectItem value='foreign-transaction-fee'>Foreign Transaction Fee</SelectItem>
                  <SelectItem value='freight-fee'>Freight Fee</SelectItem>
                  <SelectItem value='insurance'>Insurance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </ModalBody>
        <ModalFooter className='flex flex-wrap items-center justify-start gap-3'>
          {' '}
          <Button size={'sm'} className={'min-w-32'}>
            Save
          </Button>
          <Button
            variant={'outline'}
            size={'sm'}
            className={'min-w-32'}
            onClick={() => setCostSummaryModalOpen(false)}
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

const timeLines = [
  {
    id: 1,
    comment: 'Order confirmation email was sent to Billy Smith (dainnanduba@gmail.com)',
    time: '10:00 AM',
  },
  {
    id: 2,
    comment: 'You added payment terms to this order',
    time: '09:00 AM',
  },
  {
    id: 3,
    comment: 'You added a note to this order',
    time: '08:00 AM',
  },
  {
    id: 4,
    comment: 'You created this order',
    time: '07:00 AM',
  },
];
