'use client';

import { useState } from 'react';
import { Plus, ArrowRight, Trash2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Modal, ModalHeader, ModalBody, ModalFooter } from '@/components/ui/modal';

const OtherPopups = () => {
  // Modal states
  const [addSafetyStockModal, setAddSafetyStockModal] = useState(false);
  const [adjustAvailableModal, setAdjustAvailableModal] = useState(false);
  const [moveToUnavailableModal, setMoveToUnavailableModal] = useState(false);

  // Form states
  const [safetyStockQuantity, setSafetyStockQuantity] = useState('0');
  const [adjustBy, setAdjustBy] = useState('0');
  const [newQuantity, setNewQuantity] = useState('0');
  const [adjustReason, setAdjustReason] = useState('correction-default');
  const [moveQuantity, setMoveQuantity] = useState('0');
  const [moveReason, setMoveReason] = useState('other-default');

  // Inventory data
  const [inventoryData, setInventoryData] = useState({
    unavailable: 0,
    damaged: 0,
    qualityControl: 0,
    safetyStock: 0,
    other: 0,
  });

  // Dropdown options
  const adjustReasons = [
    { value: 'correction-default', label: 'Correction (default)' },
    { value: 'count', label: 'Count' },
    { value: 'received', label: 'Received' },
    { value: 'return-restock', label: 'Return restock' },
    { value: 'damaged', label: 'Damaged' },
    { value: 'theft-loss', label: 'Theft or loss' },
    { value: 'promotion-donation', label: 'Promotion or donation' },
  ];

  const moveReasons = [
    { value: 'other-default', label: 'Other (default)' },
    { value: 'damaged', label: 'Damaged' },
    { value: 'quality-control', label: 'Quality control' },
    { value: 'safety-stock', label: 'Safety stock' },
  ];

  // Modal handlers
  const handleAddSafetyStock = () => {
    setInventoryData((prev) => ({
      ...prev,
      safetyStock: prev.safetyStock + Number.parseInt(safetyStockQuantity || '0'),
    }));
    setSafetyStockQuantity('0');
    setAddSafetyStockModal(false);
  };

  const handleAdjustAvailable = () => {
    console.log('Adjusting available inventory:', {
      adjustBy,
      newQuantity,
      reason: adjustReason,
    });
    setAdjustBy('0');
    setNewQuantity('0');
    setAdjustAvailableModal(false);
  };

  const handleMoveToUnavailable = () => {
    const quantity = Number.parseInt(moveQuantity || '0');
    setInventoryData((prev) => ({
      ...prev,
      unavailable: prev.unavailable + quantity,
    }));
    setMoveQuantity('0');
    setMoveToUnavailableModal(false);
  };

  const handleDeleteInventory = () => {
    setInventoryData({
      unavailable: 0,
      damaged: 0,
      qualityControl: 0,
      safetyStock: 0,
      other: 0,
    });
  };

  return (
    <div className='card-box p-6'>
      <div className=''>
        <div className='flex flex-col gap-6'>
          {/* Left Sidebar - Inventory Categories */}
          <div className='lg:col-span-1'>
            <div className='space-y-4'>
              <h2 className='text-foreground text-lg font-medium'>Inventory Management</h2>

              {/* Inventory Categories */}
              <div className='space-y-3'>
                <div className='flex items-center justify-between'>
                  <span className='text-paragraph text-sm'>Unavailable inventory</span>
                  <Select defaultValue='0'>
                    <SelectTrigger className='h-8 w-16'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='0'>0</SelectItem>
                      <SelectItem value='1'>1</SelectItem>
                      <SelectItem value='2'>2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className='flex items-center justify-between'>
                  <span className='text-paragraph text-sm'>Damaged</span>
                  <span className='text-foreground text-sm'>{inventoryData.damaged}</span>
                </div>

                <div className='flex items-center justify-between'>
                  <span className='text-paragraph text-sm'>Quality control</span>
                  <span className='text-foreground text-sm'>{inventoryData.qualityControl}</span>
                </div>

                <div className='flex items-center justify-between'>
                  <span className='text-paragraph text-sm'>Safety stock</span>
                  <span className='text-foreground text-sm'>{inventoryData.safetyStock}</span>
                </div>

                <div className='flex items-center justify-between'>
                  <span className='text-paragraph text-sm'>Other</span>
                  <span className='text-foreground text-sm'>{inventoryData.other}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className='border-border space-y-2 border-t pt-4'>
                <Button
                  variant='ghost'
                  size='sm'
                  className='w-full justify-start'
                  onClick={() => setAddSafetyStockModal(true)}
                >
                  <Plus className='mr-2 h-4 w-4' />
                  Add inventory
                </Button>

                <Button
                  variant='ghost'
                  size='sm'
                  className='w-full justify-start'
                  onClick={() => setAdjustAvailableModal(true)}
                >
                  <ArrowRight className='mr-2 h-4 w-4' />
                  Move to Available
                </Button>

                <Button
                  variant='ghost'
                  size='sm'
                  className='w-full justify-start text-red-600 hover:text-red-700'
                  onClick={handleDeleteInventory}
                >
                  <Trash2 className='mr-2 h-4 w-4' />
                  Delete inventory
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className='space-y-6 lg:col-span-2'>
            {/* Inventory Actions */}
            <div className='border-border rounded-lg border p-4'>
              <h3 className='text-foreground mb-4 text-base font-medium'>Quick Actions</h3>
              <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                <Button onClick={() => setAdjustAvailableModal(true)}>Adjust Available</Button>
                <Button onClick={() => setMoveToUnavailableModal(true)}>Move to Unavailable</Button>
              </div>
            </div>

            {/* Orders Section */}
            <div className=''>
              <div className='mb-4'>
                <div className='custom-shadow border-border rounded-lg border p-3 text-center'>
                  <span className='text-paragraph text-sm'>
                    No unfulfilled orders for this item
                  </span>
                </div>
              </div>

              <div className='space-y-3'>
                <h3 className='text-foreground text-base font-medium'>Orders</h3>
                <div className='border-border flex items-center justify-between rounded-lg border p-3'>
                  <a href='#' className='text-primary font-medium hover:underline'>
                    #1003
                  </a>
                  <span className='text-foreground text-sm'>1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Safety Stock Modal */}
      <Modal
        isOpen={addSafetyStockModal}
        onClose={() => setAddSafetyStockModal(false)}
        contentClassName='max-w-md'
      >
        <ModalHeader title='Add Safety stock' />
        <ModalBody>
          <div className='space-y-4'>
            <div>
              <label className='text-paragraph mb-2 block text-sm font-medium'>Quantity</label>
              <div className='relative'>
                <Input
                  type='number'
                  value={safetyStockQuantity}
                  onChange={(e) => setSafetyStockQuantity(e.target.value)}
                  className='pr-8'
                  placeholder='0'
                />
                <ChevronDown className='absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant='outline' onClick={() => setAddSafetyStockModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleAddSafetyStock}>Save</Button>
        </ModalFooter>
      </Modal>

      {/* Adjust Available Modal */}
      <Modal
        isOpen={adjustAvailableModal}
        onClose={() => setAdjustAvailableModal(false)}
        contentClassName='max-w-md'
      >
        <ModalHeader title='Adjust Available' />
        <ModalBody>
          <div className='space-y-4'>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='text-paragraph mb-2 block text-sm font-medium'>Adjust by</label>
                <Input
                  type='number'
                  value={adjustBy}
                  onChange={(e) => setAdjustBy(e.target.value)}
                  placeholder='0'
                />
              </div>
              <div>
                <label className='text-paragraph mb-2 block text-sm font-medium'>New</label>
                <Input
                  type='number'
                  value={newQuantity}
                  onChange={(e) => setNewQuantity(e.target.value)}
                  placeholder='0'
                />
              </div>
            </div>
            <div>
              <label className='text-paragraph mb-2 block text-sm font-medium'>Reason</label>
              <Select value={adjustReason} onValueChange={setAdjustReason}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {adjustReasons.map((reason) => (
                    <SelectItem key={reason.value} value={reason.value}>
                      {reason.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant='outline' onClick={() => setAdjustAvailableModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleAdjustAvailable}>Save</Button>
        </ModalFooter>
      </Modal>

      {/* Move to Unavailable Modal */}
      <Modal
        isOpen={moveToUnavailableModal}
        onClose={() => setMoveToUnavailableModal(false)}
        contentClassName='max-w-md'
      >
        <ModalHeader title='Move to Unavailable' />
        <ModalBody>
          <div className='space-y-4'>
            <div>
              <label className='text-paragraph mb-2 block text-sm font-medium'>Quantity</label>
              <Input
                type='number'
                value={moveQuantity}
                onChange={(e) => setMoveQuantity(e.target.value)}
                placeholder='0'
              />
            </div>
            <div>
              <label className='text-paragraph mb-2 block text-sm font-medium'>Reason</label>
              <Select value={moveReason} onValueChange={setMoveReason}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {moveReasons.map((reason) => (
                    <SelectItem key={reason.value} value={reason.value}>
                      {reason.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant='outline' onClick={() => setMoveToUnavailableModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleMoveToUnavailable}>Save</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default OtherPopups;
