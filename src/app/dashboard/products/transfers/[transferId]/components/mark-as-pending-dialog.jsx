import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import React from 'react';

export function MarkAsPendingDialog() {
  const [modalOpen, setModalOpen] = React.useState(false);
  return (
    <>
      <span
        className='text-paragraph cursor-pointer text-sm font-medium'
        onClick={() => setModalOpen(true)}
      >
        Mark as Pending
      </span>
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        contentClassName={'w-full lg:!max-w-[921px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Mark as pending?'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <p className='text-paragraph text-sm leading-7'>
            Mark as pending will show these units as incoming to the destination and allow for them
            to be received
          </p>
        </ModalBody>
        <ModalFooter className={'justify-start'}>
          <Button className={'w-[169px]'}>Mark as pending</Button>
          <Button variant={'outline'} className={'w-[169px]'}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
}
