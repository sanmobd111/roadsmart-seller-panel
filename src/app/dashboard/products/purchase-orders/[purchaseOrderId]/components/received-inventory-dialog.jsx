import carImage from '@/assets/images/carImage.svg';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import { Checkbox } from '@/components/ui/checkbox';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
import Image from 'next/image';
import React from 'react';

export function ReceivedInventoryDialog({ purchaseOrder }) {
  const [modalOpen, setModalOpen] = React.useState(false);

  return (
    <>
      <span
        className='paragraph cursor-pointer text-sm font-medium'
        onClick={() => setModalOpen(true)}
      >
        Receive Inventory
      </span>
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        contentClassName={'w-full lg:!max-w-[921px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title={`Receive Items # ${purchaseOrder.purchaseOrder}`}
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex flex-wrap justify-between gap-5'>
            <div className='space-y-2'>
              <h4 className='text-paragraph text-base font-bold'>Products</h4>
              <p className='text-paragraph text-sm font-medium'>Total received 1 of 1</p>
            </div>
            <div className='flex items-center gap-5'>
              <p className='text-small cursor-pointer text-sm'>Accept all unreceived</p>
              <p className='text-small cursor-pointer text-sm'>Reject all unreceived</p>
            </div>
          </div>
          <DataTable>
            <DataTableContent>
              <DataTableHeader>
                <DataTableRow isHeader>
                  <DataTableHead></DataTableHead>
                  <DataTableHead>Products</DataTableHead>
                  <DataTableHead className='whitespace-nowrap'>Supplier SKU</DataTableHead>
                  <DataTableHead>Accept</DataTableHead>
                  <DataTableHead>Reject</DataTableHead>
                  <DataTableHead>Received</DataTableHead>
                </DataTableRow>
              </DataTableHeader>
              <DataTableBody>
                <DataTableRow>
                  <DataTableCell>
                    <Checkbox />
                  </DataTableCell>
                  <DataTableCell>
                    <div className='flex items-center gap-3'>
                      <Image
                        src={carImage}
                        alt={'product image'}
                        className='h-14 !w-20 rounded-md bg-gray-50 object-contain p-2 dark:bg-gray-900'
                      />
                      <span className='max-w-96 min-w-40 truncate'>Lorem Ipsum </span>
                    </div>
                  </DataTableCell>
                  <DataTableCell>123456789</DataTableCell>
                  <DataTableCell
                    onDoubleClick={(e) => e.target.setAttribute('contentEditable', true)}
                  >
                    1
                  </DataTableCell>
                  <DataTableCell
                    onDoubleClick={(e) => e.target.setAttribute('contentEditable', true)}
                  >
                    0
                  </DataTableCell>
                  <DataTableCell>1 of 1</DataTableCell>
                </DataTableRow>
              </DataTableBody>
            </DataTableContent>
          </DataTable>
        </ModalBody>
      </Modal>
    </>
  );
}
