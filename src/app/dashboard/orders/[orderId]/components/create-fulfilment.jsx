'use client'
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
import React, { useState } from 'react';
import jobIcon from '@/assets/icons/job.svg';
import documentIcon from '@/assets/icons/document.svg';
import verifiedIcon from '@/assets/icons/verified.svg';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ChevronsUpDown, Plus, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import uploadIcon from '@/assets/icons/upload.svg';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
// import logo from '@/assets/logo.png';

const CrateFulFillment = ({ fulfillmentModal = false, setFulfillmentModal }) => {
  const [selectedFulfillment, setSelectedFulfillment] = useState(null);
  return (
    <>
      <Modal
        isOpen={fulfillmentModal}
        onClose={() => setFulfillmentModal(false)}
        contentClassName={'max-w-full lg:max-w-fit w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Create Fulfillment'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='space-y-4 px-10'>
          <p className='text-paragraph mt-6 mb-12'>Select the type of fulfillment you wish to create</p>
          <div className='flex flex-wrap gap-4 lg:gap-8 mb-8'>
            <div className={cn('w-36 h-36 aspect-square border flex flex-col items-center justify-center gap-3 p-4 rounded-xl cursor-pointer', selectedFulfillment === 'purchase-order' ? 'border-transparent' : 'border-border')} onClick={() => setSelectedFulfillment('purchase-order')}>
              <Image src={verifiedIcon} alt='verified' width={32} height={39} />
              <p className='text-center text-sm mt-2'>Purchase Order</p>
            </div>
            <div className={cn('w-36 h-36 aspect-square border flex flex-col items-center justify-center gap-3 p-4 rounded-xl cursor-pointer', selectedFulfillment === 'document' ? 'border-transparent' : 'border-border')} onClick={() => setSelectedFulfillment('document')} >
              <Image src={documentIcon} alt='verified' width={32} height={39} />
              <p className='text-center text-sm mt-2'>Document</p>
            </div>
            <div className={cn('w-36 h-36 aspect-square border flex flex-col items-center justify-center gap-3 p-4 rounded-xl cursor-pointer', selectedFulfillment === 'delivery' ? 'border-transparent' : 'border-border')} onClick={() => setSelectedFulfillment('delivery')}>
              <svg width="51" height="39" viewBox="0 0 51 39" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M38.3856 31.9091C38.8616 31.9091 39.2068 32.3547 39.0968 32.8121C39.0694 32.924 39.0557 33.0412 39.0557 33.1569C39.0568 33.9617 39.7121 34.6174 40.5169 34.6181C41.3218 34.6174 41.9763 33.9617 41.9782 33.1569C41.9763 32.3524 41.3218 31.6975 40.5169 31.6956C40.1136 31.6956 39.7863 31.3684 39.7863 30.965C39.7863 30.5628 40.1136 30.2344 40.5169 30.2344C42.1293 30.2344 43.4395 31.5389 43.4395 33.1569C43.4395 34.7738 42.1304 36.0794 40.5169 36.0794C38.9065 36.0794 37.5944 34.7768 37.5944 33.1569C37.5944 32.9251 37.6218 32.6934 37.6762 32.4681C37.7562 32.139 38.0473 31.9091 38.3856 31.9091Z" fill="#CA2026" />
                <path d="M16.4447 31.9293C16.8362 32.024 17.0779 32.4206 16.9835 32.8121C16.9561 32.924 16.9424 33.0401 16.9424 33.1569C16.9443 33.9617 17.6 34.6174 18.4037 34.6181C19.2085 34.6174 19.8638 33.9617 19.8649 33.1569C19.8638 32.3524 19.2085 31.6975 18.4037 31.6956C18.0014 31.6956 17.673 31.3684 17.673 30.965C17.673 30.5628 18.0014 30.2344 18.4037 30.2344C19.1849 30.2344 19.9186 30.5384 20.47 31.0906C21.0221 31.642 21.3262 32.3768 21.3262 33.1569C21.3262 34.7707 20.0206 36.0794 18.4037 36.0794C16.789 36.0794 15.483 34.7738 15.4811 33.1569C15.4811 32.9251 15.5085 32.6934 15.563 32.4693C15.6592 32.0708 16.055 31.8357 16.4447 31.9293Z" fill="#CA2026" />
                <path d="M6.21419 31.9293C6.60576 32.024 6.8474 32.4206 6.75303 32.8121C6.72563 32.924 6.71193 33.0401 6.71193 33.1569C6.71384 33.9617 7.3695 34.6174 8.17319 34.6181C8.97802 34.6174 9.6333 33.9617 9.63445 33.1569C9.6333 32.3524 8.97802 31.6975 8.17319 31.6956C7.77096 31.6956 7.44256 31.3684 7.44256 30.965C7.44256 30.5628 7.77096 30.2344 8.17319 30.2344C9.78971 30.2344 11.0957 31.5434 11.0957 33.1569C11.0957 34.7707 9.79009 36.0794 8.17319 36.0794C6.55858 36.0794 5.25258 34.7738 5.25068 33.1569C5.25068 32.9251 5.27808 32.6934 5.33249 32.4693C5.42877 32.0708 5.82452 31.8357 6.21419 31.9293Z" fill="#CA2026" />
                <path d="M2.57214 27.3099C3.78377 27.3099 23.9506 27.3099 24.5888 27.3099C24.5888 26.5063 24.5888 7.10123 24.5884 6.03154C24.5884 5.23927 24.0503 4.55735 23.2797 4.37317C22.6165 4.21449 22.153 3.62998 22.153 2.95149V1.46245C22.153 1.03397 22.3402 0.628319 22.6663 0.349387C22.9909 0.0719762 23.4179 -0.0486536 23.8395 0.0179402C25.2547 0.242076 26.5531 0.967376 27.4953 2.05989C28.4478 3.16421 28.9722 4.57485 28.9722 6.03154H30.9209C33.8963 6.03154 36.3599 8.26643 36.7203 11.1459H37.4954C39.2166 11.1459 40.682 12.3184 41.0595 13.9977L42.4648 20.2464H46.7508C48.228 20.2464 49.4298 21.4482 49.4298 22.9254V29.6483C49.9188 29.885 50.2578 30.3847 50.2578 30.9631V32.4243C50.2578 33.2303 49.6021 33.8856 48.7966 33.8856H46.3139C45.9528 36.7647 43.4915 39 40.5161 39C37.5407 39 35.079 36.7647 34.7183 33.8856H24.2003C23.8391 36.7647 21.3778 39 18.4024 39C16.2041 39 14.2858 37.7796 13.288 35.9808C12.2903 37.7792 10.372 39 8.17363 39C5.19518 39 2.73159 36.7598 2.37465 33.8765C1.25854 33.776 0.38026 32.8357 0.38026 31.6937V29.5018C0.38026 28.2933 1.36356 27.3099 2.57214 27.3099ZM23.6142 1.46245L23.6196 2.95187C25.0504 3.29397 26.0497 4.56039 26.0497 6.03154H27.5109C27.5109 3.77839 25.8343 1.81369 23.6142 1.46245ZM46.3147 32.4243H48.7966V30.9631H45.9338C46.1241 31.4308 46.2519 31.9213 46.3147 32.4243ZM40.5161 37.5387C42.9333 37.5387 44.8999 35.5721 44.8999 33.155C44.8999 30.7184 42.9055 28.7712 40.5161 28.7712C38.0989 28.7712 36.1323 30.7378 36.1323 33.155C36.1323 35.5721 38.0989 37.5387 40.5161 37.5387ZM34.7183 32.4243C35.0794 29.5452 37.5407 27.3099 40.5161 27.3099C42.2905 27.3099 43.966 28.1232 45.0734 29.5018H47.9685V22.9254C47.9685 22.2538 47.4224 21.7077 46.7508 21.7077H41.8803C41.5382 21.7077 41.2422 21.4706 41.1672 21.1373L39.634 14.3181C39.4072 13.3108 38.5278 12.6072 37.4954 12.6072H36.046C36.0421 12.6072 36.0387 12.608 36.0349 12.608C35.6304 12.608 35.3043 12.2761 35.3043 11.8762C35.3043 9.46131 33.34 7.4928 30.9209 7.4928H26.05V11.1456H33.1124C33.5158 11.1456 33.843 11.474 33.843 11.8762C33.843 12.2796 33.5158 12.608 33.1124 12.608H26.0497V28.0406C26.0497 28.4443 25.7228 28.7712 25.319 28.7712H22.2626C23.306 29.691 24.0187 30.976 24.2003 32.4243H34.7183ZM18.4024 37.5387C20.8196 37.5387 22.7862 35.5721 22.7862 33.155C22.7862 30.7378 20.82 28.7712 18.4028 28.7712H18.4024C15.9853 28.7712 14.0187 30.7378 14.0187 33.155C14.0187 35.5725 15.9853 37.5387 18.4024 37.5387ZM13.288 30.3295C13.6149 29.7404 14.0407 29.2138 14.5427 28.7712H12.0338C12.5357 29.2138 12.9611 29.7404 13.288 30.3295ZM8.17363 37.5387C10.5908 37.5387 12.5574 35.5721 12.5574 33.155C12.5574 30.7378 10.5912 28.7712 8.17401 28.7712H8.17363C5.75647 28.7712 3.78986 30.7378 3.78986 33.155C3.78986 35.5725 5.75647 37.5387 8.17363 37.5387ZM1.84152 31.6937C1.84152 32.0297 2.06984 32.3129 2.37922 32.3977C2.56644 30.9604 3.2769 29.6856 4.31386 28.7712H2.57214C2.16916 28.7712 1.84152 29.0988 1.84152 29.5018V31.6937Z" fill="#CA2026" />
                <path d="M27.2669 29.5037H29.942L29.9417 14.8009C29.9417 14.3972 30.2689 14.0703 30.6723 14.0703H37.6692C38.0109 14.0703 38.307 14.307 38.3819 14.6407L39.7713 20.8187C39.82 21.0353 39.7675 21.2621 39.6289 21.4352C39.4904 21.6087 39.2804 21.7096 39.0585 21.7096H31.4033V29.5037H32.5487C33.6306 27.152 35.6915 25.4034 38.1532 24.7124V23.9011C38.1532 23.4988 38.4816 23.1704 38.8839 23.1704C39.2861 23.1704 39.6133 23.4977 39.6145 23.8992V23.9011V25.2862C39.6145 25.6314 39.3698 25.9324 39.0319 26.0024C36.6433 26.4956 34.6044 28.2198 33.7109 30.5011C33.6028 30.7789 33.3292 30.9649 33.0312 30.9649H27.2669C26.8635 30.9649 26.5362 30.6381 26.5362 30.2343C26.5362 29.831 26.8635 29.5037 27.2669 29.5037ZM31.4029 20.2483H38.1452L37.0847 15.5316H31.4029V20.2483Z" fill="#CA2026" />
              </svg>
              <p className='text-center text-sm mt-2'>Delivery</p>
            </div>
            <div className={cn('w-36 h-36 aspect-square border flex flex-col items-center justify-center gap-3 p-4 rounded-xl cursor-pointer', selectedFulfillment === 'job' ? 'border-transparent' : 'border-border')} onClick={() => setSelectedFulfillment('job')}>
              <Image src={jobIcon} alt='verified' width={32} height={39} />
              <p className='text-center text-sm mt-2'>Job</p>
            </div>
          </div>


          <div className='py-6'>
            <div>
              <h4 className='text-lg font-semibold text-paragraph mb-6'>
                {
                  selectedFulfillment && (selectedFulfillment === 'purchase-order' ? 'Create Purchase Order' : selectedFulfillment === 'document' ? 'Upload Document' : selectedFulfillment === 'delivery' ? 'Order Information' : 'Job Information')
                }</h4>
              <div>

                {
                  selectedFulfillment === 'purchase-order' && (
                    <div className='relative'>
                      <Input placeholder='search purchase order' className={'h-[45px] rounded-xl pl-10'} />
                      <span className='absolute top-1/2 left-2.5 -translate-y-1/2'>
                        <Search className='text-primary w-5 h-5' />
                      </span>
                      <div className='border-border/40 relative rounded-xl border bg-white px-14 py-6 shadow-lg'>
                        <Button
                          variant={'outline'}
                          className={
                            'border-primary/40 bg-primary/2 hover:bg-primary/2 hover:text-primary text-primary w-full !rounded-full font-normal'
                          }
                        >
                          <Plus />
                          <span>Create Purchase Order</span>
                        </Button>
                        <div className='mt-5 cursor-pointer'>
                          <p className='text-lg font-bold'>PO-11234-250825</p>
                          <p className='font-normal'>Horizon Body Works</p>
                        </div>
                        <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
                      </div>
                    </div>
                  )
                }
                {
                  selectedFulfillment === 'job' && (
                    <div className='relative'>
                      <Input placeholder='search jobs' className={'h-[45px] rounded-xl pl-10'} />
                      <span className='absolute top-1/2 left-2.5 -translate-y-1/2'>
                        <Search className='text-primary w-5 h-5' />
                      </span>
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
                        <div className='mt-5 cursor-pointer'>
                          <p className='text-lg font-bold'>J0025</p>
                          <p className='font-normal'>Toyota Hilux Repairs</p>
                        </div>
                        <span className='border-border/40 absolute -top-2 left-10 inline-block h-4 w-4 rotate-45 border-t border-l bg-white'></span>
                      </div>
                    </div>
                  )
                }

                {
                  selectedFulfillment === 'document' && (
                    <>
                      < Input type='file' id='brandfiles' hidden />
                      <div className='border-primary bg-primary/5 mt-8 rounded-lg border-2 border-dashed px-6 py-10 cursor-pointer'>
                        <Label
                          htmlFor='brandfiles'
                          className='mx-auto flex max-w-sm flex-col items-center justify-center gap-5 cursor-pointer'
                        >
                          <div className='min-h-10 min-w-10'>
                            <Image src={uploadIcon} alt='upload' className='h-10 w-10 object-contain cursor-pointer' />
                          </div>
                          <div>
                            <p className='text-paragraph text-center text-sm'>
                              Drag and drop or <span className='text-primary'>browse</span> to choose file{' '}
                              <br />
                              <span className='text-primary underline underline-offset-2'>Add From URL</span>
                            </p>
                          </div>
                        </Label>
                      </div>
                      {/* <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
                        {[{}, {}].map((_, index) => (
                          <div className='border-border/50 relative flex h-32 items-center justify-center rounded-lg border-2 p-3'>
                            <Image src={logo} width={200} height={200} alt='brand files' />
                          </div>
                        ))}
                      </div> */}
                    </>
                  )
                }

                {
                  selectedFulfillment === 'delivery' && (
                    <div>
                      <div className='relative'>
                        <Label htmlFor='Reason for Cancellation' className='text-small !text-sm'>
                          Order Number
                        </Label>
                        <Input
                          id='Reason for Cancellation'
                          placeholder='Type here'
                          className={'font-sm my-2 border pr-10 text-base'}
                        />
                        <span className='absolute top-1/2 transform text-primary right-2'>
                          <ChevronsUpDown className='w-5 h-5' />
                        </span>
                      </div>
                      <button className='text-primary text-sm'>+ Add Another order Number</button>
                    </div>
                  )
                }
              </div>
            </div>
          </div>


          <div className='flex flex-wrap gap-3'>
            <Link href={`/dashboard/orders/1004/fulfillments`}>
              <Button className={'sm:w-40'} >Create Fulfillment</Button></Link>
            <Button
              className={'sm:w-40'}
              variant={'outline'}
              onClick={() => setFulfillmentModal(false)}
            >
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default CrateFulFillment;