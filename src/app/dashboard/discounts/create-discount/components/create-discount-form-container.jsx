'use client';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
import Link from 'next/link';
import React from 'react';
import { CreateDiscountForm } from './create-discount-form';

export function CreateDiscountFormContainer() {
  const [modalOpen, setModalOpen] = React.useState(false);
  return (
    <>
      <div className='mt-8 flex flex-col gap-9 lg:flex-row'>
        {/* left side  */}
        <CreateDiscountForm />
        {/* right side */}
        <div className='space-y-12'>
          <div className='createDiscountBoxShadow card-box max-h-fit w-full lg:w-[345] xl:w-[445]'>
            <div className='mb-5'>
              <h6 className='text-heading text-base font-bold'>No Discount Code Yet</h6>
              <span className='mt-[10px] mb-[15px] block border-b-2 border-[#BEBEBE] dark:border-[#707070]'></span>
              <p className='text-small'>Code</p>
            </div>
            <div className='mb-5'>
              <h6
                className='text-heading cursor-pointer text-base font-bold'
                onClick={() => setModalOpen(true)}
              >
                Type
              </h6>
              <span className='mt-[10px] mb-[15px] block border-b-2 border-[#BEBEBE] dark:border-[#707070]'></span>
              <p className='text-small'>Lorem Ipsum</p>
            </div>
            <div>
              <h6 className='text-heading text-base font-bold'>Details</h6>
              <span className='mt-[10px] mb-[15px] block border-b-2 border-[#BEBEBE] dark:border-[#707070]'></span>
              <div className='space-y-2.5'>
                {[{}, {}, {}, {}, {}].map((item, index) => (
                  <p className='flex items-center gap-6' key={index}>
                    <span>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='14'
                        height='14'
                        viewBox='0 0 14 14'
                        fill='none'
                      >
                        <circle cx='7' cy='7' r='7' fill='#CA2026' />
                      </svg>
                    </span>
                    <span className='text-small'>Lorem Ipsum</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div className='createDiscountBoxShadow card-box max-h-fit w-full lg:w-[345] xl:w-[445]'>
            <p className='text-paragraph font-semibold'>Sales Channel Access</p>
            <div>
              {[{}].map((item, index) => (
                <div key={index} className='mt-5 flex items-center'>
                  <Checkbox
                    id='cchheecckk'
                    iconClass={'size-3'}
                    className={'size-3 rounded-[3px]'}
                  />
                  <Label htmlFor='cchheecckk' className='text-small ml-3 !text-sm'>
                    Lorem Ipsum
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        contentClassName={'w-full xl:!max-w-[1280px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Select Discount type'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          {[{}, {}, {}, {}].map((item, index) => (
            <div key={index} className='mb-6 flex items-center justify-between gap-5'>
              <div className='space-y-2.5'>
                <h4 className='text-heading font-bold'>Lorem Ipsum is dummy text</h4>
                <p className='text-paragraph text-sm'>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </p>
                <Link href={'#'} className='text-primary text-sm'>
                  View Details
                </Link>
              </div>
              <div className='flex items-center gap-3'>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='19'
                    height='20'
                    viewBox='0 0 19 20'
                    fill='none'
                  >
                    <path
                      d='M14.751 4.5C14.751 5.19036 14.1913 5.75 13.501 5.75C12.8106 5.75 12.251 5.19036 12.251 4.5C12.251 3.80964 12.8106 3.25 13.501 3.25C14.1913 3.25 14.751 3.80964 14.751 4.5ZM7.7586 0.89817C8.3631 0.32164 9.1663 0 10.0017 0H15.5006C17.0194 0 18.2506 1.23122 18.2506 2.75V7.70264C18.2506 8.5737 17.901 9.4083 17.2801 10.0192L10.3347 16.8535C9.4555 17.7186 8.0437 17.7146 7.16943 16.8445L0.91281 10.6177C0.0157695 9.7249 0.0312694 8.2682 0.947099 7.39468L7.7586 0.89817ZM10.0017 1.5C9.5519 1.5 9.1194 1.67319 8.7939 1.98363L1.98237 8.4801C1.67709 8.7713 1.67192 9.2569 1.97094 9.5545L8.2276 15.7813C8.519 16.0713 8.9896 16.0727 9.2827 15.7843L16.228 8.95C16.5624 8.621 16.7506 8.1717 16.7506 7.70264V2.75C16.7506 2.05964 16.191 1.5 15.5006 1.5H10.0017Z'
                      fill='#CA2026'
                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M17.7803 11.4697C18.0732 11.7626 18.0732 12.2374 17.7803 12.5303L11.7552 18.5555C10.0955 20.2152 7.4045 20.2152 5.7448 18.5555L0.219668 13.0303C-0.0732225 12.7374 -0.0732225 12.2626 0.219668 11.9697C0.512558 11.6768 0.987438 11.6768 1.28033 11.9697L6.80546 17.4948C7.8794 18.5687 9.6206 18.5687 10.6945 17.4948L16.7197 11.4697C17.0126 11.1768 17.4874 11.1768 17.7803 11.4697Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>
                <span>Lorem Ipsum</span>
              </div>
            </div>
          ))}
        </ModalBody>
      </Modal>
    </>
  );
}
