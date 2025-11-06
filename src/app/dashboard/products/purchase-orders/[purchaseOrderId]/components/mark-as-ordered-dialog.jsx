import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import React from 'react';

export function MarkAsOrderedDialog() {
  const [modalOpen, setModalOpen] = React.useState(false);
  return (
    <>
      <span
        className='paragraph cursor-pointer text-sm font-medium'
        onClick={() => setModalOpen(true)}
      >
        Mark as Ordered
      </span>
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        contentClassName={'w-full lg:!max-w-[921px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Mark as ordered?'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <p className='text-paragraph text-sm leading-7'>
            After marking as ordered you will be able to receive incoming inventory from your
            supplier. This purchase order can't be turned into a draft again.
          </p>
        </ModalBody>
        <ModalFooter className={'justify-start'}>
          <Button className={'w-[169px]'}>Mark as ordered?</Button>
          <Button variant={'outline'} className={'w-[169px]'}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
}
