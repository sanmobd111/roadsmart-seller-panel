'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowUpDown,
  ChevronRight,
  ChevronsUpDown,
  Grid3X3,
  List,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { useState } from 'react';

export function BulkModal() {
  const [editPricesModal, setEditPricesModal] = useState(false);
  const [editWeightModal, setEditWeightModal] = useState(false);
  const [editSKUsModal, setEditSKUsModal] = useState(false);
  const [editCountryModal, setEditCountryModal] = useState(false);
  const [editQuantitiesModal, setEditQuantitiesModal] = useState(false);
  const [uploadPicturesModal, setUploadPicturesModal] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const [skus, setSkus] = useState([
    'Clothing / T-Shirts',
    'Clothing / Hoodies',
    'Clothing / Pants',
    'Clothing / Jackets',
    'Clothing / Dresses',
    'Clothing / Skirts',
    'Clothing / Shorts',
  ]);

  const countries = [
    'Afghanistan',
    'Albania',
    'Algeria',
    'Argentina',
    'Australia',
    'Austria',
    'Bangladesh',
    'Belgium',
    'Brazil',
    'Canada',
    'China',
    'Denmark',
    'Egypt',
    'France',
    'Germany',
    'India',
    'Indonesia',
    'Italy',
    'Japan',
    'Mexico',
  ];

  return (
    <div>
      <div className='flex flex-wrap items-center gap-2'>
        <Button variant='outline' onClick={() => setEditPricesModal(true)}>
          Edit Prices
        </Button>
        <Button variant='outline' onClick={() => setEditWeightModal(true)}>
          Edit Weight
        </Button>
        <Button variant='outline' onClick={() => setEditSKUsModal(true)}>
          Edit SKUs
        </Button>
        <Button variant='outline' onClick={() => setEditCountryModal(true)}>
          Edit Country
        </Button>

        <Button variant='outline' onClick={() => setEditQuantitiesModal(true)}>
          Edit Quantities
        </Button>
        <Button variant='outline' onClick={() => setUploadPicturesModal(true)}>
          Upload Pictures
        </Button>
      </div>
      {/* Edit Prices Modal */}
      <Modal
        isOpen={editPricesModal}
        onClose={() => setEditPricesModal(false)}
        contentClassName='w-full md:!max-w-[500px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Prices'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white pb-4 text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />
        <ModalBody>
          <div className='space-y-2'>
            <Label htmlFor='price' className='text-paragraph text-sm font-medium'>
              Apply a price to all selected variants
            </Label>
            <div className='relative'>
              <span className='text-small absolute top-1/2 left-3 -translate-y-1/2 transform'>
                $
              </span>
              <Input
                id='price'
                type='number'
                defaultValue='0.00'
                className='w-full pl-8'
                step='0.01'
                min='0'
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button size={'sm'} variant='outline' onClick={() => setEditPricesModal(false)}>
            Cancel
          </Button>
          <Button size={'sm'} onClick={() => setEditPricesModal(false)}>
            Done
          </Button>
        </ModalFooter>
      </Modal>

      {/* Edit Weight Modal */}
      <Modal
        isOpen={editWeightModal}
        onClose={() => setEditWeightModal(false)}
        contentClassName='w-full md:!max-w-[500px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Weight'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white pb-4 text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />
        <ModalBody>
          <div className='flex items-end'>
            <div className='grow space-y-2'>
              <Label htmlFor='weight' className='text-paragraph text-sm font-medium'>
                Apply a weight to all selected variants
              </Label>
              <div className='relative'>
                <span className='text-small absolute top-1/2 left-3 -translate-y-1/2 transform'>
                  $
                </span>
                <Input
                  id='weight'
                  type='number'
                  defaultValue='0.00'
                  className='w-full pl-8'
                  step='0.01'
                  min='0'
                />
              </div>
            </div>
            <Select defaultValue='kg'>
              <SelectTrigger customArrow={<ChevronsUpDown className='opacity-50' />}>
                <SelectValue placeholder='Select unit' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='kg'>kg</SelectItem>
                <SelectItem value='g'>g</SelectItem>
                <SelectItem value='lb'>lb</SelectItem>
                <SelectItem value='oz'>oz</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant='outline' onClick={() => setEditWeightModal(false)} className='px-10'>
            Cancel
          </Button>
          <Button onClick={() => setEditWeightModal(false)} className='px-10'>
            Done
          </Button>
        </ModalFooter>
      </Modal>

      {/* Edit SKUs Modal */}
      <Modal
        isOpen={editSKUsModal}
        onClose={() => setEditSKUsModal(false)}
        contentClassName='w-full md:!max-w-[600px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Edit SKUs'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white pb-4 text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />
        <ModalBody>
          {[{}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}].map((_, index) => (
            <div
              key={index}
              className='border-border/50 mb-4 flex items-center justify-between gap-4 space-x-2 border-b pb-4'
            >
              <p className='text-paragraph text-sm whitespace-nowrap'>{`<900kg / <1000cc`}</p>
              <Input className={'max-w-60'} />
            </div>
          ))}
        </ModalBody>
        <ModalFooter>
          <Button size={'sm'} variant='outline' onClick={() => setEditSKUsModal(false)}>
            Cancel
          </Button>
          <Button size={'sm'} onClick={() => setEditSKUsModal(false)}>
            Done
          </Button>
        </ModalFooter>
      </Modal>

      {/* Edit Country Modal */}
      <Modal
        isOpen={editCountryModal}
        onClose={() => setEditCountryModal(false)}
        contentClassName='w-full md:!max-w-[768px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Country'
          className='text-heading border-border/50 border-b bg-white pb-4 text-lg font-bold dark:bg-gray-900'
        />
        <ModalBody>
          <Select>
            <SelectTrigger
              customArrow={<ChevronsUpDown className='opacity-50' />}
              className={'w-full'}
            >
              <SelectValue placeholder='Select country' />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country, index) => (
                <SelectItem key={index} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </ModalBody>
        <ModalFooter>
          <Button variant='outline' onClick={() => setEditCountryModal(false)} className='px-10'>
            Cancel
          </Button>
          <Button onClick={() => setEditCountryModal(false)} className='px-10'>
            Done
          </Button>
        </ModalFooter>
      </Modal>

      {/* Edit Quantities Modal */}
      <Modal
        isOpen={editQuantitiesModal}
        onClose={() => setEditQuantitiesModal(false)}
        contentClassName='w-full md:!max-w-[768px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Quantities'
          className='text-heading border-border/50 border-0 border-b pb-4 text-lg font-bold dark:bg-gray-900'
        />
        <ModalBody>
          <input type='checkbox' id='toggle' class='peer hidden' />
          <div className='peer-checked:hidden'>
            <p className='text-paragraph mb-4'>
              Choose a location where you want to edit quantities.
            </p>
            {[{}, {}].map((_, index) => (
              <Label
                key={index}
                htmlFor='toggle'
                className={`border-border/50 text-paragraph flex cursor-pointer items-center justify-between gap-5 py-2.5 text-sm ${index === 0 ? 'border-y' : 'border-b'}`}
              >
                <span>Levy Mall Centre</span>
                <ChevronRight size={20} />
              </Label>
            ))}
          </div>
          <div class='hidden peer-checked:block'>
            <p className='text-paragraph mb-4'>Editing quantities at Levy Mall Centre.</p>
            <div>
              <Label className='text-paragraph mb-2 block text-sm'>
                Apply available quantity to all selected variants
              </Label>
              <Input type='number' defaultValue='0' className='w-full' step='1' min='0' />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button size={'sm'} variant='outline' onClick={() => setEditQuantitiesModal(false)}>
            Cancel
          </Button>
          <Button size={'sm'} onClick={() => setEditQuantitiesModal(false)}>
            Done
          </Button>
        </ModalFooter>
      </Modal>

      {/* Upload Pictures Modal */}
      <Modal
        isOpen={uploadPicturesModal}
        onClose={() => setUploadPicturesModal(false)}
        contentClassName='w-full md:!max-w-[768px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Select Images'
          className='text-heading border-border/50 border-b pb-4 text-lg font-bold dark:bg-gray-900'
        />
        <ModalBody className=''>
          <div className='space-y-6'>
            {/* Search and Controls Header */}
            <div className='flex flex-col gap-4 sm:flex-row'>
              {/* Search Input */}
              <div className='relative flex-1'>
                <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
                <Input placeholder='Search files' className='pl-10' />
              </div>

              {/* Sort and View Controls */}
              <div className='flex gap-2'>
                <Button variant='outline'>
                  <ArrowUpDown className='mr-2 h-4 w-4' />
                  Sort
                </Button>
                <div className='flex rounded-md'>
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    onClick={() => setViewMode('grid')}
                    className='rounded-r-none'
                  >
                    <Grid3X3 className='h-4 w-4' />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    onClick={() => setViewMode('list')}
                    className='rounded-l-none'
                  >
                    <List className='h-4 w-4' />
                  </Button>
                </div>
              </div>
            </div>

            {/* Filters Row */}
            <div className='flex flex-wrap items-center gap-3'>
              {/* File Size Filter */}
              <Select>
                <SelectTrigger className='!h-5.5 w-auto border-0 bg-gray-100 !text-sm shadow-none'>
                  <SelectValue placeholder='File size' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='small'>Small (&lt; 1MB)</SelectItem>
                  <SelectItem value='medium'>Medium (1-10MB)</SelectItem>
                  <SelectItem value='large'>Large (&gt; 10MB)</SelectItem>
                </SelectContent>
              </Select>

              {/* Used In Filter */}
              <Select>
                <SelectTrigger className='!h-5.5 w-auto border-0 bg-gray-100 !text-sm shadow-none'>
                  <SelectValue placeholder='Used in' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='products'>Products</SelectItem>
                  <SelectItem value='collections'>Collections</SelectItem>
                  <SelectItem value='pages'>Pages</SelectItem>
                  <SelectItem value='blog'>Blog Posts</SelectItem>
                </SelectContent>
              </Select>

              {/* Road Taxes Filter (with Badge) */}
              <Badge variant='secondary' className='flex items-center gap-1'>
                <span className='text-paragraph'>Road Taxes</span>
                <X className='h-3 w-3 cursor-pointer hover:text-red-500' />
              </Badge>

              {/* Clear All Link */}
              <Button variant='link' className='text-heading h-auto p-0 text-sm'>
                Clear all
              </Button>
            </div>

            {/* Main Content Area - Empty State */}
            <div className='flex flex-col items-center justify-center py-16 text-center'>
              <div className='mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800'>
                <Search className='text-small h-12 w-12' />
              </div>

              <h2 className='text-heading mb-2 text-xl font-semibold'>No results found</h2>

              <p className='text-paragraph mb-6 max-w-md'>
                Edit your search criteria, or upload a new image.
              </p>
              <Input type='file' id='upload-file' accept='image/*' hidden />
              <Label htmlFor='upload-file' className='cursor-pointer'>
                <Button>
                  <Upload className='mr-2 h-4 w-4' />
                  Upload Image
                </Button>
              </Label>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button size={'sm'} variant='outline' onClick={() => setUploadPicturesModal(false)}>
            Cancel
          </Button>
          <Button size={'sm'} onClick={() => setUploadPicturesModal(false)}>
            Done
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
