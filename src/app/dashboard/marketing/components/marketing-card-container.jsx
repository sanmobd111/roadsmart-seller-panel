import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import React from 'react';

export function MarketingCardContainer({ title, subTitle, childrenClass, children }) {
  return (
    <div className='flex min-h-60 flex-col rounded-[20px] border border-[#F5F5F5] bg-white dark:border-[#232323] dark:bg-gray-900'>
      <MarketingCardHeader title={title} subTitle={subTitle} />
      <div className={cn('flex flex-1 items-center justify-center', childrenClass)}>{children}</div>
    </div>
  );
}

function MarketingCardHeader({ title, subTitle }) {
  const [addNewViewModalOpen, setAddNewViewModalOpen] = React.useState(false);
  return (
    <div className='w-full'>
      <div
        onClick={() => setAddNewViewModalOpen(true)}
        className='flex items-center justify-between gap-5 px-6 pt-5'
      >
        <div>
          <p className='text-paragraph text-sm font-semibold'>{title}</p>
          <h4 className='text-heading text-xl font-bold'>{subTitle}</h4>
        </div>
        <div>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='19'
            height='20'
            viewBox='0 0 19 20'
            fill='none'
          >
            <path
              d='M5.46875 6.25H3.90625C3.47477 6.25 3.125 5.90023 3.125 5.46875C3.125 5.03727 3.47477 4.6875 3.90625 4.6875H5.46875C5.90023 4.6875 6.25 5.03727 6.25 5.46875C6.25 5.90023 5.90023 6.25 5.46875 6.25Z'
              fill='#CA2026'
            />
            <path
              d='M7.03125 9.375H3.90625C3.47477 9.375 3.125 9.02523 3.125 8.59375C3.125 8.16227 3.47477 7.8125 3.90625 7.8125H7.03125C7.46273 7.8125 7.8125 8.16227 7.8125 8.59375C7.8125 9.02523 7.46273 9.375 7.03125 9.375Z'
              fill='#CA2026'
            />
            <path
              d='M18.5212 18.6663L16.3195 16.4646C16.8658 15.6981 17.1875 14.7609 17.1875 13.75C17.1875 11.1653 15.0847 9.0625 12.5 9.0625C9.91531 9.0625 7.8125 11.1653 7.8125 13.75C7.8125 16.3347 9.91531 18.4375 12.5 18.4375C13.5109 18.4375 14.4481 18.1158 15.2146 17.5695L17.4163 19.7712C17.7214 20.0763 18.2161 20.0763 18.5211 19.7712C18.8263 19.4661 18.8263 18.9714 18.5212 18.6663ZM9.375 13.75C9.375 12.0269 10.7769 10.625 12.5 10.625C14.2231 10.625 15.625 12.0269 15.625 13.75C15.625 15.4731 14.2231 16.875 12.5 16.875C10.7769 16.875 9.375 15.4731 9.375 13.75Z'
              fill='#CA2026'
            />
            <path
              d='M7.03125 18.4375H2.34375C1.91297 18.4375 1.5625 18.087 1.5625 17.6562V2.34375C1.5625 1.91297 1.91297 1.5625 2.34375 1.5625H7.8125V3.90625C7.8125 5.19859 8.86391 6.25 10.1562 6.25H12.5V7.03125C12.5 7.46273 12.8498 7.8125 13.2812 7.8125C13.7127 7.8125 14.0625 7.46273 14.0625 7.03125V5.46875C14.0625 5.26863 13.9823 5.06496 13.8337 4.91633L9.14621 0.228828C8.99598 0.0785937 8.79418 0 8.59375 0H2.34375C1.05141 0 0 1.05141 0 2.34375V17.6562C0 18.9486 1.05141 20 2.34375 20H7.03125C7.46273 20 7.8125 19.6502 7.8125 19.2188C7.8125 18.7873 7.46273 18.4375 7.03125 18.4375ZM10.1562 4.6875C9.72547 4.6875 9.375 4.33703 9.375 3.90625V2.66734L11.3952 4.6875H10.1562Z'
              fill='#CA2026'
            />
          </svg>
        </div>
      </div>
      <Modal
        isOpen={addNewViewModalOpen}
        onClose={() => setAddNewViewModalOpen(false)}
        contentClassName={'w-full xl:!max-w-[1280px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Select a Marketing Activity'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex items-center gap-12'>
            <span className='text-paragraph text-base'>lorem</span>
            <span className='text-paragraph text-base'>lorem</span>
            <span className='text-heading text-base font-bold'>lorem</span>
            <span className='text-paragraph text-base'>lorem</span>
            <span className='text-paragraph text-base'>lorem</span>
            <span className='text-paragraph text-base'>lorem</span>
          </div>
          <div className='my-20 flex items-start gap-4 py-2'>
            <div className='flex h-10 w-10 flex-shrink-0 items-center justify-center'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='47'
                height='47'
                viewBox='0 0 47 47'
                fill='none'
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M23.5 47C10.542 47 0 36.458 0 23.5C0 10.542 10.542 0 23.5 0C36.458 0 47 10.542 47 23.5C47 36.458 36.458 47 23.5 47ZM35.6868 31.7554C35.9765 31.7554 36.2123 31.5196 36.2123 31.2298V16.4765L24.2558 25.9713C24.0345 26.1471 23.7671 26.2349 23.4999 26.2349C23.2327 26.2349 22.9654 26.147 22.7441 25.9713L10.7876 16.4765V31.2298C10.7876 31.5196 11.0234 31.7554 11.3131 31.7554H35.6868ZM33.8545 15.2446L23.5 23.4673L13.1454 15.2446H33.8545ZM38.6434 15.7702V31.23C38.6434 32.8603 37.317 34.1866 35.6868 34.1866H11.3131C9.68283 34.1866 8.35664 32.8603 8.35664 31.23V15.7702C8.35664 14.1399 9.68292 12.8137 11.3131 12.8137H35.6868C37.317 12.8136 38.6434 14.1399 38.6434 15.7702Z'
                  fill='#CA2026'
                />
              </svg>
            </div>
            <div className='flex flex-col gap-2'>
              <div>
                <span className='text-paragraph block text-lg font-bold'>
                  Lorem Ipsum Is Dummy Text
                </span>
                <span className='text-small block text-sm'>
                  Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry.
                </span>
              </div>
              <div className='mt-8'>
                <span className='text-paragraph block text-lg font-bold'>
                  Lorem Ipsum Is Dummy Text
                </span>
                <span className='text-small block text-sm'>
                  Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry.
                </span>
              </div>
              <Link href={'#'} className='text-primary mt-4 text-xs'>
                View Details
              </Link>
            </div>
          </div>
        </ModalBody>

        <ModalFooter className='justify-start border-t border-[#F3F3F3] p-4 dark:border-[#232323]'>
          <small className='text-paragraph'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 1500s, when an <br />
            <span className='text-primary'>
              unknown printer took a galley of type and scrambled it to make a type specimen book.
            </span>
          </small>
        </ModalFooter>
      </Modal>
    </div>
  );
}
