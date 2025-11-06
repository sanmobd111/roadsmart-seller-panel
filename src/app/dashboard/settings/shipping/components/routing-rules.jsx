'use client';
import { GripVertical, Trash2, PlusCircle, CircleChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Modal, ModalFooter, ModalHeader, ModalBody } from '@/components/ui/modal';
import AddRuleModal from './add-rule-modal';
import { useState } from 'react';
export default function RoutingRules() {
  const rules = [
    {
      name: 'Minimize split fulfillments',
      description: 'Check if any locations can fulfill the entire order',
    },
    {
      name: 'Stay within the destination market',
      description: 'When available, choose locations in the same market as the delivery address',
    },
    {
      name: 'Ship from the closest location',
      description: 'Pick locations closest to the delivery address',
    },
  ];
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <h2 className='mb-4 text-lg font-medium'>Routing rules</h2>
      <p className='text-paragraph mb-6 text-sm'>
        Routing rules run from top to bottom and determine which locations are assigned to fulfill
        an order
      </p>

      <div className='space-y-4'>
        {rules.map((rule, index) => (
          <div key={index} className='rounded-lg border p-4'>
            <div className='relative flex items-center'>
              {rules?.length !== index + 1 && (
                <div className='absolute -bottom-12 mt-1 mr-3 rounded-full bg-white p-1 dark:bg-gray-900'>
                  <CircleChevronDown className='h-5 w-5 text-gray-400' />
                </div>
              )}
              <div className='flex flex-1 items-center gap-3'>
                <GripVertical className='h-5 w-5 text-gray-400' />
                <div className='space-y-2'>
                  <h3 className='font-medium'>{rule.name}</h3>
                  <p className='text-paragraph text-sm'>{rule.description}</p>
                </div>
              </div>
              <button className='text-gray-400 hover:text-gray-600'>
                <Trash2 className='h-5 w-5' />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className='mt-6'>
        <Button onClick={() => setIsOpen(true)} variant='outline' className='flex items-center'>
          <PlusCircle className='mr-2 h-4 w-4' />
          Add rule
        </Button>
      </div>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        contentClassName={'max-w-3xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add rule'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <AddRuleModal />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Done</Button>
          </div>
        </ModalFooter>
      </Modal>
    </>
  );
}
