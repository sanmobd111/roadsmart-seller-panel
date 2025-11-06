'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Info, MoreHorizontal, Star } from 'lucide-react';
import { useState } from 'react';
import { BasicDashboardHeader } from '../../components/dashboard-header';

export default function LanguageSettings() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title={'Languages'} />
      {/* Header Section with Illustration */}
      <div className='card-box rounded-lg p-8 text-center'>
        <div className='mb-6'>
          <div className='mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gray-100'>
            <div className='relative'>
              <div className='mb-2 h-12 w-16 rounded border-2 border-orange-300 bg-orange-200'></div>
              <div className='absolute top-4 left-4 h-12 w-16 rounded border-2 border-blue-200 bg-blue-200'></div>
              <div className='absolute top-6 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white'>
                Aa
              </div>
            </div>
          </div>
        </div>
        <h2 className='mb-2 text-xl font-semibold'>Speak your customers' language</h2>
        <p className='text-paragraph mx-auto mb-6 max-w-md text-sm'>
          Adding translations to your store improves cross-border conversion by an average of 13%.
          It's free and takes minutes.
        </p>
        <Button onClick={() => setIsOpen(true)}>Add a language</Button>
      </div>

      {/* Published Languages Section */}
      <div className='card-box rounded-lg p-6'>
        <div className='mb-4'>
          <h3 className='mb-1 text-lg font-semibold'>Published languages</h3>
          <p className='text-paragraph text-sm'>
            Active in the markets they've been added to and visible to customers
          </p>
        </div>

        <div className='flex items-center justify-between rounded-lg bg-gray-50 p-4 dark:bg-gray-800'>
          <div className='flex items-center gap-3'>
            <span className='font-medium'>English</span>
            <Badge variant='secondary' className='text-xs'>
              Default
            </Badge>
          </div>
          <div className='flex items-center gap-2'>
            <Select defaultValue='localize'>
              <SelectTrigger className='text-primary h-8 w-32 text-sm'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='localize'>Localize</SelectItem>
                <SelectItem value='translate'>Translate</SelectItem>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant='ghost' size='sm' className='h-8 w-8 p-0'>
                  <MoreHorizontal className='h-4 w-4' />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuItem>Change default</DropdownMenuItem>
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Remove language</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Unpublished Languages Section */}
      <div className='card-box rounded-lg p-6'>
        <div className='mb-4'>
          <h3 className='mb-1 text-lg font-semibold'>Unpublished languages</h3>
          <p className='text-paragraph text-sm'>These languages are only visible to you</p>
        </div>

        <div className='flex items-center justify-between rounded-lg bg-gray-50 p-4 dark:bg-gray-800'>
          <div className='flex items-center gap-3'>
            <span className='font-medium'>Afrikaans</span>
            <div className='text-paragraph flex items-center gap-1 text-sm'>
              <Info className='h-4 w-4' />
              <span>No translations added</span>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <Select defaultValue='translate'>
              <SelectTrigger className='text-primary h-8 w-32 text-sm'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='translate'>Translate</SelectItem>
                <SelectItem value='localize'>Localize</SelectItem>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant='ghost' size='sm' className='h-8 w-8 p-0'>
                  <MoreHorizontal className='h-4 w-4' />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuItem>Publish</DropdownMenuItem>
                <DropdownMenuItem>Preview</DropdownMenuItem>
                <DropdownMenuItem className='text-red-600'>Remove language</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* App Integration Section */}
      <div className='card-box rounded-lg p-4'>
        <div className='flex items-center gap-3'>
          <div className='bg-primary flex h-10 w-10 items-center justify-center rounded'>
            <span className='text-xs font-bold text-white'>Aa</span>
          </div>
          <div className='flex-1'>
            <div className='mb-1 flex items-center gap-2'>
              <span className='font-medium'>Shopify Translate & Adapt</span>
              <div className='flex items-center gap-1'>
                <span className='text-sm'>4.5</span>
                <Star className='h-3 w-3 fill-yellow-400 text-yellow-400' />
              </div>
              <span className='text-paragraph text-sm'>(1436) • Free</span>
            </div>
            <p className='text-paragraph text-xs'>
              Translate your store and cater to global audiences
            </p>
          </div>
          <div>
            <Button variant='outline' size='sm' className='h-8'>
              Install
            </Button>
          </div>
        </div>
      </div>

      {/* Language Selection Modal Content */}

      {/* Footer Information */}
      <div className='text-center'>
        <p className='text-paragraph text-sm'>
          Learn more about{' '}
          <a href='#' className='text-primary underline'>
            languages
          </a>
          . To change your account language,{' '}
          <a href='#' className='text-primary underline'>
            manage account
          </a>
          .
        </p>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        contentClassName={'max-w-4xl w-full'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Language'
          className='border-border/50 border-b px-10 text-xl font-semibold dark:bg-gray-900'
        />
        <ModalBody className='px-4'>
          <div className='card-box rounded-lg p-6'>
            <div className='mb-4'>
              <label className='mb-2 block text-sm font-medium'>Language</label>
              <Select defaultValue='afrikaans'>
                <SelectTrigger className='w-full'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='afrikaans'>Afrikaans</SelectItem>
                  <SelectItem value='spanish'>Spanish</SelectItem>
                  <SelectItem value='french'>French</SelectItem>
                  <SelectItem value='german'>German</SelectItem>
                  <SelectItem value='italian'>Italian</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className='mb-6 space-y-3'>
              <div className='flex items-start gap-2'>
                <div className='mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400'></div>
                <p className='text-paragraph text-sm'>
                  All content requires translation for Afrikaans, including store content you have
                  added, checkout, and theme text.
                </p>
              </div>
              <div className='flex items-start gap-2'>
                <div className='mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400'></div>
                <p className='text-paragraph text-sm'>
                  Languages are not visible to customers until they are published.
                </p>
              </div>
            </div>

            <div className='mb-6'>
              <p className='text-paragraph mb-4 text-sm'>
                This app will be installed so you can translate and customize your content for
                different markets:
              </p>
            </div>
          </div>
          <div className='card-box mt-6 rounded-lg p-4'>
            <div className='flex items-center gap-3'>
              <div className='bg-primary flex h-10 w-10 items-center justify-center rounded'>
                <span className='text-xs font-bold text-white'>Aa</span>
              </div>
              <div className='flex-1'>
                <div className='mb-1 flex items-center gap-2'>
                  <span className='text-sm font-medium'>Shopify Translate & Adapt</span>
                  <span className='text-paragraph text-xs'>Installed</span>
                </div>
                <div className='flex items-center gap-1'>
                  <div className='flex items-center gap-1'>
                    <span className='text-sm font-medium'>4.5</span>
                    <Star className='h-3 w-3 fill-yellow-400 text-yellow-400' />
                  </div>
                  <span className='text-paragraph text-xs'>(1436) • Free</span>
                </div>
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <div className='flex w-full items-center justify-end gap-3'>
            <Button variant='outline' onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Save</Button>
          </div>
        </ModalFooter>
      </Modal>
    </div>
  );
}
