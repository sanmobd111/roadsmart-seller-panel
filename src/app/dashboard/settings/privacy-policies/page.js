'use client';
import Link from 'next/link';
import {
  ChevronRight,
  MoreHorizontal,
  Shield,
  FileText,
  Truck,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BasicDashboardHeader } from '../../components/dashboard-header';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import EditRefundPolicy from '../components/edit-refund-policy';
import { useState } from 'react';
import EditTerms from '../components/edit-terms-of-service';
import EditPolicy from '../components/edit-policy';
import EditShippingPolicy from '../components/edit-shipping-policy';

export default function PoliciesPage() {
  const [policyModalOpen, setPolicyModalOpen] = useState(false);
  const [refundModalOpen, setRefundModalOpen] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [shippingModalOpen, setShippingModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  return (
    <>
      <BasicDashboardHeader title={'Policies'} />
      <div className=''>
        {/* Return Rules Section */}
        <div className='card-box mb-6 rounded-lg'>
          <div className='flex items-center justify-between p-5'>
            <div className='flex-1'>
              <div className='mb-2 flex items-center justify-between'>
                <div className='flex gap-2'>
                  <h2 className='text-lg font-medium'>Return rules</h2>{' '}
                  <button className='text-paragraph h-fit rounded-md bg-gray-50 p-1 text-xs dark:bg-gray-800'>
                    Off
                  </button>
                </div>

                <Link
                  href='/dashboard/settings/privacy-policies/manage-return'
                  className='flex items-center gap-3'
                >
                  <Button variant='outline' size='sm' className='border-border'>
                    Manage
                  </Button>
                </Link>
              </div>
              <p className='text-paragraph text-sm'>
                Enable return rules to simplify return management, set up return fees, return
                shipping and define final sale items
              </p>
            </div>
          </div>
        </div>

        {/* Written Policies Section */}
        <div className='card-box mb-6 rounded-lg'>
          <div className='border-border border-b p-5'>
            <div className='flex items-center justify-between'>
              <div>
                <h2 className='text-lg font-medium'>Written policies</h2>
                <p className='text-paragraph mt-1 text-sm'>
                  Policies are linked in the footer of checkout and can be added to your{' '}
                  <Link href='#' className='text-primary underline'>
                    online store menu
                  </Link>
                </p>
              </div>
              <Button variant='ghost' size='sm'>
                <MoreHorizontal className='h-4 w-4' />
              </Button>
            </div>
          </div>

          <div className='divide-border divide-y'>
            <div
              onClick={() => setRefundModalOpen(true)}
              className='flex cursor-pointer items-center justify-between p-5'
            >
              <div className='flex items-center gap-4'>
                <div className='bg-primary/10 rounded-md p-2'>
                  <RotateCcw className='h-5 w-5' />
                </div>
                <div>
                  <h3 className='font-medium'>Return and refund policy</h3>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <span className='text-paragraph text-sm'>No policy set</span>
                <ChevronRight className='text-paragraph h-5 w-5' />
              </div>
            </div>

            <div
              onClick={() => setPolicyModalOpen(true)}
              className='flex cursor-pointer items-center justify-between p-5'
            >
              <div className='flex items-center gap-4'>
                <div className='bg-primary/10 rounded-md p-2'>
                  <Shield className='h-5 w-5' />
                </div>
                <div>
                  <h3 className='font-medium'>Privacy policy</h3>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <span className='bg-primary/10 rounded-full px-2 py-1 text-xs font-medium'>
                  Automated
                </span>
                <ChevronRight className='text-paragraph h-5 w-5' />
              </div>
            </div>

            <div
              onClick={() => setTermsModalOpen(true)}
              className='flex cursor-pointer items-center justify-between p-5'
            >
              <div className='flex items-center gap-4'>
                <div className='bg-primary/10 rounded-md p-2'>
                  <FileText className='h-5 w-5' />
                </div>
                <div>
                  <h3 className='font-medium'>Terms of service</h3>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <span className='text-paragraph text-sm'>No policy set</span>
                <ChevronRight className='text-paragraph h-5 w-5' />
              </div>
            </div>

            <div
              onClick={() => setShippingModalOpen(true)}
              className='flex cursor-pointer items-center justify-between p-5'
            >
              <div className='flex items-center gap-4'>
                <div className='bg-primary/10 rounded-md p-2'>
                  <Truck className='h-5 w-5' />
                </div>
                <div>
                  <h3 className='font-medium'>Shipping policy</h3>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <span className='text-paragraph text-sm'>No policy set</span>
                <ChevronRight className='text-paragraph h-5 w-5' />
              </div>
            </div>

            <div
              onClick={() => setContactModalOpen(true)}
              className='flex cursor-pointer items-center justify-between p-5'
            >
              <div className='flex items-center gap-4'>
                <div className='bg-primary/10 rounded-md p-2'>
                  <Mail className='h-5 w-5' />
                </div>
                <div>
                  <h3 className='font-medium'>Contact information</h3>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <span className='text-paragraph text-sm'>No policy set</span>
                <ChevronRight className='text-paragraph h-5 w-5' />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={policyModalOpen}
        onClose={() => setPolicyModalOpen(false)}
        contentClassName={'max-w-4xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Privacy Policy'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <EditPolicy />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <button
              className='border-border rounded border px-4 py-2 text-sm'
              onClick={() => setPolicyModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className='bg-primary rounded px-4 py-2 text-sm text-white'
              onClick={() => setPolicyModalOpen(false)}
            >
              Publish
            </button>
          </div>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={refundModalOpen}
        onClose={() => setRefundModalOpen(false)}
        contentClassName={'max-w-4xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Return and refund Policy'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <EditRefundPolicy />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <button
              className='border-border rounded border px-4 py-2 text-sm'
              onClick={() => setRefundModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className='bg-primary rounded px-4 py-2 text-sm text-white'
              onClick={() => setRefundModalOpen(false)}
            >
              Publish
            </button>
          </div>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={termsModalOpen}
        onClose={() => setTermsModalOpen(false)}
        contentClassName={'max-w-4xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Terms of Service'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <EditTerms />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <button
              className='border-border rounded border px-4 py-2 text-sm'
              onClick={() => setTermsModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className='bg-primary rounded px-4 py-2 text-sm text-white'
              onClick={() => setPolicyModalOpen(false)}
            >
              Publish
            </button>
          </div>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={shippingModalOpen}
        onClose={() => setShippingModalOpen(false)}
        contentClassName={'max-w-4xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Shipping Policy'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <EditShippingPolicy />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <button
              className='border-border rounded border px-4 py-2 text-sm'
              onClick={() => setShippingModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className='bg-primary rounded px-4 py-2 text-sm text-white'
              onClick={() => setShippingModalOpen(false)}
            >
              Publish
            </button>
          </div>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        contentClassName={'max-w-4xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Contact Information'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <EditShippingPolicy />
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <button
              className='border-border rounded border px-4 py-2 text-sm'
              onClick={() => setContactModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className='bg-primary rounded px-4 py-2 text-sm text-white'
              onClick={() => setContactModalOpen(false)}
            >
              Publish
            </button>
          </div>
        </ModalFooter>
      </Modal>
    </>
  );
}
