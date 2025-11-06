import carImage from '@/assets/images/carImage.svg';
import garageImage from '@/assets/images/garage.png';
import logoImage from '@/assets/logo.png';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal, ModalBody } from '@/components/ui/modal';
import { Search } from 'lucide-react';
import Image from 'next/image';

export function RequestEstimateModal({ showEstimateModal, setShowEstimateModal }) {
  return (
    <Modal
      isOpen={showEstimateModal}
      onClose={() => setShowEstimateModal(false)}
      contentClassName={'max-w-full xl:max-w-[1280px] w-full'}
      primaryCloseButton
    >
      <ModalBody className='space-y-4 px-10'>
        <div className='mt-12 flex flex-col items-center justify-center gap-3'>
          <Image src={logoImage} width={200} height={100} alt='logo iamge' className='w-32' />
          <p className='text-heading font-semibold'>Request Estimate</p>
        </div>
        <div className='flex-1 space-y-11 overflow-auto'>
          {/* top */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white py-10 md:px-8 dark:bg-gray-900'>
            {/* content  */}
            <div className='flex items-center gap-5'>
              <Button className={'w-32'}>Unfulfilled</Button>
              <span className='text-paragraph'>#LCS23</span>
            </div>
            <div className='bg-primary/10 my-3 mb-6 flex items-center justify-between gap-5 rounded-lg px-4 py-3'>
              <p className='text-heading text-sm font-bold'>Billy Smith</p>
              <span className='text-paragraph text-sm'>Lusaka</span>
            </div>
            <div className='flex gap-4'>
              <Image
                src={carImage}
                width={100}
                height={100}
                alt='car image'
                className='bg-primary/10 w-12 min-w-20 rounded-lg p-2'
              />
              <span className='text-heading font-semibold'>Courtesy Vehicle</span>
            </div>
            <p className='text-primary my-2 text-sm'>Shipping not required</p>
          </div>
          {/* add items  */}
          <div className='space-y-3'>
            <div className='flex items-center justify-between gap-5'>
              <h6 className='text-heading text-lg font-bold'>Items</h6>
            </div>
            <div className='relative'>
              <Input placeholder='search' className={'h-[51px] rounded-xl pl-10'} />
              <Button
                size={'icon'}
                className='bg-primary absolute top-[7px] right-[7px] rounded-xl px-6 text-white'
              >
                <Search size={32} />
              </Button>
            </div>
          </div>
          {/* table  */}
          <div className='-mt-10 overflow-x-auto'>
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
                      Contribution
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Excess
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-28 !text-xs font-normal'>
                      Tax
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Vendor
                    </DataTableHead>
                    <DataTableHead className='text-small min-w-24 !text-xs font-normal'>
                      Total
                    </DataTableHead>
                  </DataTableRow>
                </DataTableHeader>
                <DataTableBody>
                  {[{}, {}].map((report, index) => (
                    <DataTableRow key={report.id} className='border-b'>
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
                          <p className='text-primary text-sm font-medium'>Change vehicle</p>
                          <p className='text-small text-sm font-medium'>Remove vehicle</p>
                        </div>
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='1' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='3455' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='3455' />
                      </DataTableCell>
                      <DataTableCell className='min-w-24'>
                        <span className='flex items-center gap-1'>
                          <Input defaultValue='0' />
                          <span>%</span>
                        </span>
                      </DataTableCell>
                      <DataTableCell className={'min-w-28'}>
                        <Input defaultValue='Vat 16%' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='0' />
                      </DataTableCell>
                      <DataTableCell className={'min-w-24'}>
                        <Input defaultValue='3455' />
                      </DataTableCell>
                    </DataTableRow>
                  ))}
                </DataTableBody>
              </DataTableContent>
            </DataTable>
          </div>
          {/* Payment pending  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white py-10 md:px-8 dark:bg-gray-900'>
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
                <p className='text-small text-sm'>Excess</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Contribution</p>
                <p className='text-small justify-self-center text-sm'></p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='mb-4 grid grid-cols-3'>
                <p className='text-small text-sm'>Estimated Tax</p>
                <p className='text-small justify-self-center text-sm'>Vat 16%</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 992.80</p>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
              <div className='flex items-center justify-between gap-4'>
                <p className='text-heading font-bold'>Total (ZMW)</p>
                <p className='text-primary font-bold'>ZK 43449.80</p>
              </div>
              <div className='my-3 block h-[2px] w-full bg-gray-200 dark:bg-gray-700'></div>
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Payable by customer</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 500.00</p>
              </div>
              <div className='mb-4 flex items-center justify-between gap-4'>
                <p className='text-small text-sm'>Paid by customer</p>
                <p className='text-small justify-self-end text-sm font-bold'>ZK 0.00</p>
              </div>
              <div className='bg-primary/10 flex items-center justify-center gap-3 rounded-xl px-4 py-2'>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='21'
                    height='19'
                    viewBox='0 0 21 19'
                    fill='none'
                  >
                    <path
                      d='M10.168 6.875V11.4583'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M10.1662 18.2494H4.61116C1.43032 18.2494 0.101158 15.976 1.64116 13.1985L4.50116 8.04688L7.19616 3.20688C8.82782 0.264375 11.5045 0.264375 13.1362 3.20688L15.8312 8.05604L18.6912 13.2077C20.2312 15.9852 18.8928 18.2585 15.7212 18.2585H10.1662V18.2494Z'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M10.1602 14.207H10.1684'
                      stroke='#CA2026'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
                <span className='text-paragraph text-sm font-medium'>
                  Taxes may be estimates until the estimate is updated
                </span>
              </div>
            </div>
          </div>
          {/* select vendor  */}
          <div className='createDiscountBoxShadow flex w-full flex-col flex-wrap justify-between rounded-[30px] bg-white py-10 md:px-8 dark:bg-gray-900'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Select Vendor</h6>
            </div>
            {/* content  */}
            <div className='grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-x-16'>
              {[{}, {}, {}, {}].map((vendor, index) => (
                <div key={index} className='flex w-full gap-5'>
                  <Image
                    src={garageImage}
                    width={100}
                    height={100}
                    className='h-28 w-28 rounded-lg'
                  />
                  <div className='flex-1'>
                    <div className='mb-2 flex items-center justify-between gap-2'>
                      <div className='flex items-center gap-2'>
                        <Button
                          variant={'outline'}
                          size={'sm'}
                          className={'flex items-center gap-1'}
                        >
                          <span>
                            <svg
                              xmlns='http://www.w3.org/2000/svg'
                              width='11'
                              height='11'
                              viewBox='0 0 11 11'
                              fill='none'
                            >
                              <path
                                d='M4.64405 0.634347C4.91347 -0.194833 6.08653 -0.194834 6.35595 0.634346L6.98179 2.56049C7.10228 2.93131 7.44784 3.18237 7.83774 3.18237H9.86301C10.7349 3.18237 11.0974 4.29803 10.392 4.81049L8.75354 6.00091C8.4381 6.23009 8.30611 6.63632 8.4266 7.00714L9.05244 8.93328C9.32186 9.76246 8.37282 10.452 7.66748 9.93951L6.02901 8.74909C5.71357 8.51991 5.28643 8.51991 4.97099 8.74909L3.33252 9.93951C2.62718 10.452 1.67814 9.76246 1.94756 8.93328L2.5734 7.00714C2.69389 6.63632 2.5619 6.23009 2.24646 6.00091L0.607985 4.81049C-0.0973568 4.29803 0.26514 3.18237 1.13699 3.18237H3.16226C3.55216 3.18237 3.89772 2.93131 4.01821 2.56049L4.64405 0.634347Z'
                                fill='#CA2026'
                              />
                            </svg>
                          </span>
                          <span className='text-xs'>4.5</span>
                        </Button>
                        <small className='text-small text-xs'>1.5k rating</small>
                      </div>
                      <span className='grid size-5 place-content-center rounded border border-[#CA2026] bg-white p-1'>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='12'
                          height='9'
                          viewBox='0 0 12 9'
                          fill='none'
                        >
                          <path
                            d='M11 1L4.125 7.875L1 4.75'
                            stroke='#CA2026'
                            strokeWidth='1.25'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </span>
                    </div>
                    <h1 className='text-heading text-lg font-bold'>
                      Carlaw Tire & Auto Service Centre
                    </h1>
                    <div className='text-paragraph flex items-center gap-2 text-sm'>
                      <span>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='23'
                          height='20'
                          viewBox='0 0 23 20'
                          fill='none'
                        >
                          <rect width='23' height='20' rx='3' fill='#CA2026' />
                          <path
                            d='M16 9.5C16 13 11.5 16 11.5 16C11.5 16 7 13 7 9.5C7 8.30653 7.47411 7.16193 8.31802 6.31802C9.16193 5.47411 10.3065 5 11.5 5C12.6935 5 13.8381 5.47411 14.682 6.31802C15.5259 7.16193 16 8.30653 16 9.5Z'
                            stroke='white'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M11.5 11C12.3284 11 13 10.3284 13 9.5C13 8.67157 12.3284 8 11.5 8C10.6716 8 10 8.67157 10 9.5C10 10.3284 10.6716 11 11.5 11Z'
                            stroke='white'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </span>
                      <span className='text-small text-xs'>45 Pondfield Rd W #1C</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className='text-small -mt-5 ml-5'>See all garage</p>
        </div>
      </ModalBody>
    </Modal>
  );
}
