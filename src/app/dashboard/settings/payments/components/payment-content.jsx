'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export function PaymentsContent() {
  const [methodSelected, setMethodSelected] = React.useState('');
  const [manualPaymentMethodModal, setManualPaymentMethodModal] = React.useState(false);
  const [bankDepositModal, setBankDepositModal] = React.useState(false);
  const [codModal, setCodModal] = React.useState(false);

  const handleSelectChange = (value) => {
    setMethodSelected(value);
    if (value === 'create-custom-payment-method') {
      setManualPaymentMethodModal(true);
    } else if (value === 'bank-deposit') {
      setBankDepositModal(true);
    } else if (value === 'cash-on-delivery') {
      setCodModal(true);
    }
  };

  return (
    <div className='w-full space-y-8'>
      {/* payment methods  */}
      <div className='card-box rounded-2xl p-4 px-5'>
        <div className='flex items-center justify-between gap-2'>
          <div>
            <h3 className='text-heading mb-2 text-lg font-semibold'>Payment methods</h3>
            <p className='text-paragraph mb-6 text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          <Button variant={'outline'} size={'sm'}>
            <Link href={'/dashboard/settings/payments/my-bank'}>My Bank & Details</Link>
          </Button>
        </div>
        <Button>
          <Link href={'/dashboard/settings/payments/add-payment-method'}>Add Payment Method</Link>
        </Button>
      </div>
      {/* payout methods  */}
      <div className='card-box rounded-2xl p-4 px-5'>
        <h3 className='text-heading mb-2 text-lg font-semibold'>Payout methods</h3>
        <p className='text-paragraph mb-6 text-sm'>
          Add at least one payout method so we know where to send your money.
        </p>
        <Button>
          <Link href={'/dashboard/settings/payments/add-payout-method'}>Setup Payouts</Link>
        </Button>
      </div>
      {/* payment capture method */}
      <div className='card-box rounded-2xl p-4 px-5'>
        {/* Payment Capture Method Section */}
        <div className='mb-8'>
          <h2 className='text-heading mb-1 text-lg font-semibold'>Payment capture method</h2>
          <p className='text-paragraph mb-6 text-sm'>
            <span>Payments are authorized when an order is placed. Select how to </span>
            <Link href='#' className='text-blue-600 hover:underline'>
              capture payments
            </Link>
          </p>

          <RadioGroup defaultValue='auto-checkout' className='space-y-4'>
            <div>
              <div className='flex items-center space-x-3'>
                <RadioGroupItem value='auto-checkout' id='auto-checkout' />
                <Label htmlFor='auto-checkout' className='text-paragraph !font-medium'>
                  Automatically at checkout
                </Label>
              </div>
              <p className='text-small mt-1 ml-7 text-sm'>
                Capture payment when an order is placed
              </p>
            </div>

            <div>
              <div className='flex items-center space-x-3'>
                <RadioGroupItem value='auto-fulfilled' id='auto-fulfilled' />
                <Label htmlFor='auto-fulfilled' className='text-paragraph !font-medium'>
                  Automatically when the entire order is fulfilled
                </Label>
              </div>
              <p className='text-small mt-1 ml-7 text-sm'>
                Authorize payment at checkout and capture once the entire order is fulfilled
              </p>
            </div>

            <div>
              <div className='flex items-center space-x-3'>
                <RadioGroupItem value='manually' id='manually' />
                <Label htmlFor='manually' className='text-paragraph !font-medium'>
                  Manually
                </Label>
              </div>
              <p className='text-small mt-1 ml-7 text-sm'>
                Authorize payment at checkout and capture manually
              </p>
            </div>
          </RadioGroup>
        </div>

        {/* Manual Payment Methods Section */}
        <div>
          <h2 className='text-paragraph mb-1 text-lg font-semibold'>Manual payment methods</h2>
          <p className='mb-6 text-sm text-gray-600'>
            Payments made outside your online store. Orders paid manually must be approved before
            being fulfilled
          </p>

          <div>
            {[{}, {}].map((_, index) => (
              <div key={index} className='mb-4 flex items-center justify-between space-x-4'>
                <p className='text-paragraph text-sm font-medium'>Bank Deposit</p>
                <Button variant='outline' size='sm'>
                  Edit
                </Button>
              </div>
            ))}
          </div>
          <div className='relative'>
            <Select value={methodSelected} onValueChange={(val) => handleSelectChange(val)}>
              <SelectTrigger customArrow={true} className='!h-[45px] w-full pl-10 font-semibold'>
                <SelectValue placeholder='Select a manual payment method' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='create-custom-payment-method'>
                  Create custom payment method
                </SelectItem>
                <SelectItem value='bank-deposit'>Bank Deposit</SelectItem>
                <SelectItem value='money-order'>Money Order</SelectItem>
                <SelectItem value='cash-on-delivery'>Cash on Delivery (COD)</SelectItem>
              </SelectContent>
            </Select>
            <span className='absolute top-1/2 left-3 -translate-y-1/2'>
              <PlusCircle size={20} className='text-paragraph' />
            </span>
          </div>
        </div>
      </div>
      {/* payment method customization  */}
      <div className='card-box rounded-2xl p-4 px-5'>
        <h3 className='text-heading mb-2 text-lg font-semibold'>Payment methods Customizations</h3>
        <p className='text-paragraph mb-6 text-sm'>
          Control how payment methods appear to your customers at checkout
        </p>
        <Button variant={'outline'}>View payment method customization apps</Button>
      </div>
      {/* gift cards expiration  */}
      <div className='card-box rounded-2xl p-4 px-5'>
        <div className='mb-8'>
          <h2 className='text-heading mb-4 text-lg font-semibold'>Gift Cards Expiration</h2>

          <RadioGroup defaultValue='Gift cards never expire' className='space-y-1'>
            <div className='flex items-center space-x-3'>
              <RadioGroupItem value='Gift cards never expire' id='Gift cards never expire' />
              <Label htmlFor='Gift cards never expire' className='text-paragraph !font-medium'>
                Gift cards never expire
              </Label>
            </div>
            <div className='flex items-center space-x-3'>
              <RadioGroupItem value='Gift cards expire' id='Gift cards expire' />
              <Label htmlFor='Gift cards expire' className='text-paragraph !font-medium'>
                Gift cards expire
              </Label>
            </div>
          </RadioGroup>
        </div>
      </div>
      {/* Apple wallet passes */}
      <div className='card-box flex flex-col rounded-2xl p-4 px-5 md:flex-row md:items-center md:justify-between md:gap-4'>
        <div>
          <h3 className='text-heading mb-2 text-lg font-semibold'>Apple wallet passes</h3>
          <p className='text-paragraph mb-6 text-sm'>
            Give customers a digital Apple Wallet Pass gift card to use online or in your retail
            stores
          </p>
        </div>
        <Button variant={'outline'} size={'sm'}>
          Customize
        </Button>
      </div>
      {/* learn more  */}
      <div className='text-paragraph flex items-center justify-center gap-2 text-xs'>
        <span>Learn More about </span>
        <Link href={''} className='text-blue-500 underline'>
          Payments
        </Link>
      </div>

      {/* modals for manual payment methods */}
      <Modal
        isOpen={manualPaymentMethodModal}
        onClose={() => setManualPaymentMethodModal(false)}
        contentClassName={'lg:max-w-[921px] w-full'}
      >
        <ModalHeader
          title='Set up manual payment method'
          className='border-border/50 border-b bg-gray-100 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-6'>
          <div>
            <Label className='text-paragraph mb-2 block !text-sm !font-medium'>
              Custom payment method name
            </Label>
            <Input />
          </div>
          <div>
            <Label className='text-paragraph mb-2 block !text-sm !font-medium'>
              Additional details
            </Label>
            <Textarea className={'h-40'} />
            <p className='text-small mt-1 !text-xs font-medium'>
              Displays to customers when they're choosing a payment method.
            </p>
          </div>
          <div>
            <Label className='text-paragraph mb-2 block !text-sm !font-medium'>
              Payment instructions
            </Label>
            <Textarea className={'h-40'} />
            <p className='text-small mt-1 !text-xs font-medium'>
              Displays to customers after they place an order with this payment method.
            </p>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button size={'sm'} className={'w-32'} variant={'outline'}>
            Cancel
          </Button>
          <Button size={'sm'} className={'mr-2 w-32'}>
            Active
          </Button>
        </ModalFooter>
      </Modal>
      {/* modals for Bank deposit */}
      <Modal
        isOpen={bankDepositModal}
        onClose={() => setBankDepositModal(false)}
        contentClassName={'lg:max-w-[821px] w-full'}
      >
        <ModalHeader
          title='Set up Bank Deposit'
          className='border-border/50 border-b bg-gray-100 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-6'>
          <div>
            <Label className='text-paragraph mb-2 block !text-sm !font-medium'>
              Additional details
            </Label>
            <Textarea className={'h-32'} />
            <p className='text-small mt-1 !text-xs font-medium'>
              Displays to customers when they're choosing a payment method.
            </p>
          </div>
          <div>
            <Label className='text-paragraph mb-2 block !text-sm !font-medium'>
              Payment instructions
            </Label>
            <Textarea className={'h-32'} />
            <p className='text-small mt-1 !text-xs font-medium'>
              Displays to customers after they place an order with this payment method.
            </p>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button size={'sm'} className={'w-32'} variant={'outline'}>
            Cancel
          </Button>
          <Button size={'sm'} className={'mr-2 min-w-32'}>
            Activate Bank Deposit
          </Button>
        </ModalFooter>
      </Modal>
      {/* modals for Cash on Delivery */}
      <Modal
        isOpen={codModal}
        onClose={() => setCodModal(false)}
        contentClassName={'lg:max-w-[821px] w-full'}
      >
        <ModalHeader
          title='Set up Cash on Delivery (COD)'
          className='border-border/50 border-b bg-gray-100 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className='space-y-6'>
          <div>
            <Label className='text-paragraph mb-2 block !text-sm !font-medium'>
              Additional details
            </Label>
            <Textarea className={'h-32'} />
            <p className='text-small mt-1 !text-xs font-medium'>
              Displays to customers when they're choosing a payment method.
            </p>
          </div>
          <div>
            <Label className='text-paragraph mb-2 block !text-sm !font-medium'>
              Payment instructions
            </Label>
            <Textarea className={'h-32'} />
            <p className='text-small mt-1 !text-xs font-medium'>
              Displays to customers after they place an order with this payment method.
            </p>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button size={'sm'} className={'w-32'} variant={'outline'}>
            Cancel
          </Button>
          <Button size={'sm'} className={'mr-2 min-w-32'}>
            Activate Cash on Delivery (COD)
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
