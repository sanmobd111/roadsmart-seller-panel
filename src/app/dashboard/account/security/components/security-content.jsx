'use client';
import computerIcon from '@/assets/icons/computer.png';
import verifiedIcon from '@/assets/icons/verified.png';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function SecurityContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState('active');
  return (
    <div>
      {/* Passkeys  */}
      <div className='border-border/50 flex flex-col gap-10 border-b pt-10 pb-10 lg:flex-row lg:pb-20'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 flex items-center gap-2 text-xl font-bold'>
            Passkeys{' '}
            <Badge className={'bg-primary/5 text-heading px-3 font-semibold'}>Recommended</Badge>
          </h2>
          <p className='text-small mb-1.5 text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <p className='text-primary text-sm'>Lorem Ipsum is simply dummy text of the printing</p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <span className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </span>
          <p className='text-paragraph mt-2.5 text-sm font-bold'>Create Passkey</p>
        </div>
      </div>
      {/* Password  */}
      <div className='border-border/50 flex flex-col gap-10 border-b py-10 lg:flex-row lg:py-20'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 text-xl font-bold'>Password</h2>
          <p className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <span className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </span>
          <p className='text-paragraph mt-2.5 text-sm font-bold'>Create Password</p>
        </div>
      </div>
      {/* Secondary email */}
      <div className='border-border/50 flex flex-col gap-10 border-b py-10 lg:flex-row lg:py-20'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 text-xl font-bold'>Secondary email</h2>
          <p className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <span className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </span>
          <p className='text-paragraph mt-2.5 text-sm font-bold'>Add Secondary Email</p>
        </div>
      </div>
      {/* Two-step Authentication */}
      <div className='border-border/50 flex flex-col gap-10 border-b py-10 lg:flex-row lg:py-20'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 text-xl font-bold'>Two-step Authentication</h2>
          <p className='text-primary text-sm'>Lorem Ipsum is simply dummy text of the</p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <div className='border-border/50 w-full border-b-[2px] pb-4'>
            <h2 className='text-paragraph mb-2 flex items-center gap-3 font-bold'>
              Authentication Method
              <Badge className={'bg-primary/5 text-heading'}>Off</Badge>
            </h2>
            <p className='text-small text-sm'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          <div className='flex items-center gap-4'>
            <Image
              src={verifiedIcon}
              width={100}
              height={100}
              alt='verified-icon'
              className='w-7 dark:invert'
            />
            <p className='text-small text-sm'>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias maxime odit, illo
              placeat eos veritatis ab?
            </p>
          </div>
          <div>
            <h2 className='text-paragraph mb-2 font-bold'>How it works</h2>
            <div className='my-4 flex space-x-4'>
              <span className='text-small text-sm'>1.</span>
              <span className='text-small text-sm'>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                Ipsum has been the industry's standard dummy text 
              </span>
            </div>
            <div className='my-4 flex space-x-4'>
              <span className='text-small text-sm'>2.</span>
              <span className='text-small text-sm'>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                Ipsum has been the industry's standard dummy text 
              </span>
            </div>
            <p className='text-primary text-sm font-bold'>Turn on two-step verification</p>
          </div>
        </div>
      </div>
      {/* Devices */}
      <div className='flex flex-col gap-10 py-10 lg:flex-row lg:py-20'>
        {/* title  */}
        <div className='w-full lg:w-1/3'>
          <h2 className='text-heading mb-3 text-xl font-bold'>Devices</h2>
          <p className='text-small text-sm'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
        {/* content  */}
        <div className='createDiscountBoxShadow card-box w-full space-y-6 lg:w-2/3'>
          <h2 className='text-paragraph border-border/50 mb-3 border-b-[2px] pb-5 text-xl font-bold'>
            Logged in
          </h2>
          <div>
            {[{}, {}].map((item, index) => (
              <div
                key={index}
                className='my-10 flex flex-col items-start gap-4 lg:my-6 lg:flex-row lg:items-center lg:justify-between lg:gap-7'
              >
                <div className='flex gap-5'>
                  <Image
                    src={computerIcon}
                    width={100}
                    height={100}
                    alt='device-icon'
                    className='max-h-fit w-10 dark:invert'
                  />
                  <div>
                    <h2 className='text-heading mb-1.5 flex items-center gap-5 text-xl font-bold'>
                      Chrome on windows
                      <Badge className={'bg-primary/5 text-heading px-3 font-semibold'}>
                        This device
                      </Badge>
                    </h2>
                    <p className='text-small text-sm'>
                      Lorem Ipsum is simply dummy text of the printing been the industry's standard
                      dummy text 
                    </p>
                  </div>
                </div>
                <Button variant={'ghost'} className={'text-primary hover:text-primary'}>
                  Log out
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Button onClick={() => setIsOpen(true)}>Change store popup</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <ModalHeader
          title='Welcome Back'
          className='border-border/50 border-b font-semibold not-last:text-base'
        />

        <ModalBody className=''>
          <div>
            {/* Header */}
            <div className='px-6 py-4'>
              <div className='flex items-center justify-end'>
                <Button>Create store</Button>
              </div>
            </div>

            {/* Tabs */}
            <div className='px-6'>
              <div className='border-border flex border-b'>
                <button
                  className={`border-primary mr-8 ${selectedTab === 'active' && 'border-b-2'} px-0 py-3 text-sm font-medium`}
                  onClick={() => setSelectedTab('active')}
                >
                  Active
                </button>
                <button
                  className={`border-primary mr-8 ${selectedTab === 'inactive' && 'border-b-2'} px-0 py-3 text-sm font-medium`}
                  onClick={() => setSelectedTab('inactive')}
                >
                  Inactive
                </button>
              </div>
            </div>

            {/* Store Item */}
            {selectedTab === 'active' ? (
              <div className='px-6 py-4'>
                <div className='flex items-center gap-3'>
                  <div className='bg-primary/10 h-12 w-12 flex-shrink-0 rounded-md'></div>
                  <div>
                    <h3 className='text-base font-medium'>My store</h3>
                    <p className='text-paragraph text-sm'>Lorem Ipsum is simply dummy text</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className='px-6 py-4'>
                <div className='flex items-center gap-3'>
                  <div className='h-12 w-12 flex-shrink-0 rounded-md bg-gray-200'></div>
                  <div>
                    <h3 className='text-base font-medium'>Inactive Store</h3>
                    <p className='text-paragraph text-sm'>Lorem Ipsum is simply dummy text</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}
