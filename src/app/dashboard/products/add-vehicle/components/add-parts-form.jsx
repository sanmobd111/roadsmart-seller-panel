'use client';
import React, { useState, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Select2, Select2Item } from '@/components/ui/select2';
import titleIcon from '@/assets/icons/title.svg';
import uploadIcon from '@/assets/icons/upload.svg';
import categoryIcon from '@/assets/icons/category.svg';
import MultiSelect from '@/components/ui/multi-select';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
// Sample data for dropdowns
const brands = [
  { value: 'toyota', label: 'Toyota' },
  { value: 'honda', label: 'Honda' },
  { value: 'ford', label: 'Ford' },
  { value: 'lorem', label: 'Lorem' },
];

import {
  makes,
  models,
  partNumbers,
  oemNumbers,
  Types,
  packOptions,
  featuresOptions,
  widthOptions,
  vehiclePlacementOptions,
  countries,
  warrantyOptions,
  itemConditions,
} from '@/constants/parts-form-data';
import Image from 'next/image';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronDown, ChevronRight, ChevronUp, Plus } from 'lucide-react';
import LookUpVehicle from '../../add-product/components/look-up-vehicle';
import BuyRentForm from './buy-rent-form';
import AddCustomItem from '../../add-product/components/add-custom-item';
import Compatibility from './compatiblity';
import InventoryPopup from './inventory-popup';
import PartsPricing from './parts-pricing';

const AddPartsForm = () => {
  const [formData, setFormData] = useState({
    title: 'Spark Plug-Conventional ACDelco R44XLS',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    category: {
      value: 'spark plugs',
      label: 'Spark Plugs',
    },
    vrm: '',
    brand: 'lorem',
    mileage: '',
    make: '2020',
    model: '2020',
    vintagePart: 'yes',
    performancePart: 'yes',
    inspection: 'yes',
    overseas: 'yes',
    partNumber: 'Sedan',
    Types: 'Modern Cars',
    pack: '4',
    seats: '6',
    width: 'Black',
    vehiclePlacement: 'Gray',
    upc: '',
    manufacturerWarranty: '1month',
    upcSize: '3.2L',
    cylinders: '4',
    horsePower: '67-85kW (89.78-113.9 Hp)',
    upcNumber: '',
    transmission: 'Automatic',
    drivetrain: 'RWD',
    features: 'Air Conditioning (+1)',
    safetyFeatures: 'Anti-Lock Brakes (+4)',
    country: 'Japan',
    owners: '2',
    registration: 'Mon 21 September 2025',
    warranty: '1 Month',
    serviceHistory: 'Yes',
    variation: '',
    condition: 'new',
    conditionDescription:
      'Lorem ipsum is simply dummy text of the printing and typesetting industry.',
  });

  const [isRegEditModalOpen, setIsRegEditModalOpen] = useState(false);
  const [isCustomAddItemsModalOpen, setIsCustomAddItemsModalOpen] = useState(false);
  const [isCompatibilityModalOpen, setIsCompatibilityModalOpen] = useState(false);

  const [isInventoryPopupOpen, setIsInventoryPopupOpen] = useState(false);
  const [isPartsPricingModalOpen, SetIsPartsPricingModalOpen] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRadioChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    if (!uploadedFile.type.startsWith('image/')) {
      alert('Only image files are allowed.');
      return;
    }

    setFile(uploadedFile);
    setPreviewUrl(URL.createObjectURL(uploadedFile));
  };

  const handleRemove = () => {
    setFile(null);
    setPreviewUrl('');
    fileInputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      setFile(droppedFile);
      setPreviewUrl(URL.createObjectURL(droppedFile));
    } else {
      alert('Only image files are allowed.');
    }
  };

  const handleBrowse = () => {
    fileInputRef.current.click();
  };

  return (
    <div className='py-6'>
      <div className='grid grid-cols-1 gap-8 xl:grid-cols-[1fr_440px]'>
        {/* Left Column */}
        <div>
          <div className='card-box h-fit'>
            {/* Title */}
            <div className='mb-6'>
              <Label htmlFor='title' className='text-paragraph mb-2 block font-medium'>
                Title
              </Label>
              <div className='relative'>
                <div className='absolute inset-y-0 left-3 flex items-center'>
                  <Image src={titleIcon} alt='title' className='h-4 w-4' />
                </div>
                <Input
                  id='title'
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className='border-border text-heading !py-[19px] pl-10 font-semibold'
                />
              </div>
            </div>

            {/* Description */}
            <div className='mb-6'>
              <Label htmlFor='description' className='text-paragraph mb-2 block font-medium'>
                Description
              </Label>
              <Textarea
                id='description'
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className='border-border min-h-[100px] rounded-xl'
              />
            </div>

            {/* Media */}
            <div className='mb-6'>
              <Label className='text-paragraph mb-2 block font-medium'>Media</Label>

              <div
                className='border-primary bg-primary/5 rounded-lg border border-dashed px-6 py-10'
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
              >
                {!file ? (
                  <div
                    className='mx-auto flex max-w-sm cursor-pointer flex-col items-center justify-center gap-4 text-center xl:flex-row'
                    onClick={handleBrowse}
                  >
                    <div className='min-h-10 min-w-10'>
                      <Image src={uploadIcon} alt='upload' className='h-10 w-10 object-contain' />
                    </div>
                    <p className='text-paragraph text-sm'>
                      Drag and drop or <span className='text-primary'>browse</span> to choose file.{' '}
                      <br />
                      Accepts images only.
                    </p>
                    <input
                      type='file'
                      accept='image/*'
                      ref={fileInputRef}
                      className='hidden'
                      onChange={handleFileChange}
                    />
                  </div>
                ) : (
                  <div className='relative mx-auto w-full max-w-xs'>
                    <img src={previewUrl} alt='Preview' className='h-auto w-full rounded-lg' />
                    <button
                      onClick={handleRemove}
                      className='bg-primary absolute top-2 right-2 aspect-square h-6 w-6 cursor-pointer rounded-full text-white hover:bg-red-600'
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Category */}
            <div className='mb-6'>
              <Label htmlFor='category' className='text-paragraph mb-2 block font-medium'>
                Category
              </Label>
              <MultiSelect
                options={makes}
                value={formData.category}
                onChange={(value) => handleChange('category', value)}
                isClearable
                placeholder='Select Category'
                className='text-sm'
                isMulti={false}
                img={categoryIcon}
              />
              <p className='text-paragraph mt-2 flex items-center gap-1 text-xs'>
                in roadsmart Motors <ChevronRight className='h-4 w-4' /> Parts & Accessories{' '}
                <ChevronRight className='h-4 w-4' /> Car & Truck Parts & Accessories{' '}
                <ChevronRight className='h-4 w-4' /> Ignition Systems & Components
              </p>
            </div>
          </div>

          {/* Item Specifics */}
          <div className='card-box my-8'>
            <div className='mb-4'>
              <div className='border-border mb-2 flex items-center justify-between border-b pb-1.5'>
                <h4 className='text-heading text-xl font-semibold'>Item Specifics</h4>
                {/* <button
                  onClick={() => setIsCustomAddItemsModalOpen(true)}
                  className='text-paragraph hover:!text-primary cursor-pointer text-sm'
                >
                  Add Custom
                </button> */}
              </div>

              <div>
                <div className='mb-2 flex items-center'>
                  <h2 className='text-heading font-bold'>Required</h2>
                </div>
                <p className='text-paragraph mb-6 text-sm'>Buyers also search for these details</p>
              </div>

              <div className='mb-4 grid grid-cols-1 gap-5 md:grid-cols-2'>
                {/* brand */}
                <div>
                  <Label htmlFor='brand' className='text-paragraph mb-2 block font-medium'>
                    Brand
                  </Label>
                  <Select2
                    value={formData.brand}
                    onValueChange={(value) => handleChange('brand', value)}
                  >
                    {brands?.map((brand) => (
                      <Select2Item key={brand.value} value={brand.value}>
                        {brand.label}
                      </Select2Item>
                    ))}
                  </Select2>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Section */}
          <div className='card-box my-8'>
            <div className='mb-2 flex items-center'>
              <h2 className='text-heading font-bold'>Additional</h2>
              <span className='text-paragraph ml-2'>(Optional)</span>
            </div>
            <p className='text-paragraph mb-6 text-sm'>Buyers also search for these details</p>

            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              {/* UPC */}
              <div>
                <Label htmlFor='upc' className='text-paragraph mb-2 block font-medium'>
                  UPC
                </Label>
                <Input
                  id='upc'
                  value={formData.upc}
                  onChange={(e) => handleChange('upc', e.target.value)}
                  placeholder='Enter Number'
                  className='border-border !py-[19px]'
                />
              </div>
              {/* partNumbers */}
              <div>
                <Label htmlFor='partNumber' className='text-paragraph mb-2 block font-medium'>
                  Manufacture part number
                </Label>
                <Select2
                  value={formData.partNumber}
                  onValueChange={(value) => handleChange('partNumber', value)}
                >
                  {partNumbers.map((type) => (
                    <Select2Item key={type.value} value={type.label}>
                      {type.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>
              <div>
                <Label htmlFor='oemNumber' className='text-paragraph mb-2 block font-medium'>
                  OE/OEM part number
                </Label>
                <Select2
                  value={formData.oemNumber}
                  onValueChange={(value) => handleChange('oemNumber', value)}
                >
                  {oemNumbers.map((type) => (
                    <Select2Item key={type.value} value={type.label}>
                      {type.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Car type */}
              <div>
                <Label htmlFor='type' className='text-paragraph mb-2 block font-medium'>
                  Type
                </Label>
                <Select2
                  value={formData.type}
                  onValueChange={(value) => handleChange('type', value)}
                >
                  {Types.map((type) => (
                    <Select2Item key={type.value} value={type.label}>
                      {type.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Number of pack */}
              <div>
                <Label htmlFor='pack' className='text-paragraph mb-2 block font-medium'>
                  Number in Pack
                </Label>
                <Select2
                  value={formData.pack}
                  onValueChange={(value) => handleChange('pack', value)}
                >
                  {packOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Number of seats */}
              <div>
                <Label htmlFor='seats' className='text-paragraph mb-2 block font-medium'>
                  Features
                </Label>
                <Select2
                  value={formData.features}
                  onValueChange={(value) => handleChange('seats', value)}
                >
                  {featuresOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Exterior colors */}
              <div>
                <Label htmlFor='width' className='text-paragraph mb-2 block font-medium'>
                  Item width
                </Label>
                <Select2
                  value={formData.width}
                  onValueChange={(value) => handleChange('width', value)}
                >
                  {widthOptions.map((color) => (
                    <Select2Item key={color.value} value={color.label}>
                      {color.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Interior color */}
              <div>
                <Label htmlFor='vehiclePlacement' className='text-paragraph mb-2 block font-medium'>
                  Placement on Vehicle
                </Label>
                <Select2
                  value={formData.vehiclePlacement}
                  onValueChange={(value) => handleChange('vehiclePlacement', value)}
                >
                  {vehiclePlacementOptions.map((color) => (
                    <Select2Item key={color.value} value={color.label}>
                      {color.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Manufacturer */}
              <div>
                <Label
                  htmlFor='manufacturerWarranty'
                  className='text-paragraph mb-2 block font-medium'
                >
                  Manufacturer warranty
                </Label>
                <Select2
                  value={formData.manufacturerWarranty}
                  onValueChange={(value) => handleChange('manufacturerWarranty', value)}
                >
                  {warrantyOptions.map((type) => (
                    <Select2Item key={type.value} value={type.label}>
                      {type.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Country/region of manufacture */}
              <div>
                <Label htmlFor='country' className='text-paragraph mb-2 block font-medium'>
                  Country/region of manufacture
                </Label>
                <Select2
                  value={formData.country}
                  onValueChange={(value) => handleChange('country', value)}
                >
                  {countries.map((country) => (
                    <Select2Item key={country.value} value={country.label}>
                      {country.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>
              <div>
                <button className='flex items-center gap-1 rounded-full bg-gray-50 px-4 py-2 text-sm dark:bg-gray-700'>
                  {' '}
                  <Plus className='h-4 w-4' /> Add custom item specific
                </button>

                <button className='flex gap-1'>
                  <span className='items-center text-xs underline'>Show less</span>{' '}
                  <ChevronUp className='h-4 w-4' />
                </button>
              </div>
            </div>
          </div>
          {/* compatibility Section */}
          <div className='card-box mt-8'>
            <div className='border-border mb-6 flex items-center justify-between border-b pb-1.5'>
              <h4 className='text-paragraph text-xl font-bold'>Compatibility</h4>
              <button
                onClick={() => setIsCompatibilityModalOpen(true)}
                className='!text-primary cursor-pointer text-sm'
              >
                Edit
              </button>
            </div>

            <div className='mb-6'>
              <h3 className='text-paragraph mb-2 font-medium'>45 compatible vehicles added</h3>
            </div>

            <div className='col-span-2'>
              <Carousel
                opts={{
                  align: 'start',
                }}
                className='w-full'
              >
                <CarouselContent>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <CarouselItem key={index} className='md:basis-1/2 lg:basis-1/3'>
                      <div className='space-y-2 rounded-xl border p-3'>
                        <h3 className='font-bold'>BMW</h3>
                        <div className='text-paragraph flex gap-2 text-sm'>
                          <p className='w-12 font-semibold'>Model</p>
                          <p>X3, X5, X1</p>
                        </div>
                        <div className='text-paragraph flex gap-2 text-sm'>
                          <p className='w-12 font-semibold'>Year</p>
                          <p>2010, 2011, 2012</p>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {/* <CarouselPrevious /> */}
                <CarouselNext />
              </Carousel>
            </div>
          </div>

          {/* Condition Section */}
          <div className='card-box mt-8'>
            <div className='border-border mb-6 flex items-center justify-between border-b pb-1.5'>
              <h4 className='text-paragraph text-xl font-bold'>Condition</h4>
            </div>

            <div className='mb-6'>
              <h3 className='text-paragraph mb-2 font-medium'>Add Condition Of Your Item</h3>
              <RadioGroup
                value={formData.condition}
                onValueChange={(value) => handleRadioChange('condition', value)}
                className='border-border flex max-w-[376px] gap-8 border-t pt-4'
              >
                <div className='flex flex-1 items-center space-x-2'>
                  <RadioGroupItem value='new' id='condition-new' className='text-primary' />
                  <Label htmlFor='condition-new'>New</Label>
                </div>
                <div className='flex flex-1 items-center space-x-2'>
                  <RadioGroupItem value='used' id='condition-used' />
                  <Label htmlFor='condition-used'>Used</Label>
                </div>
                <div className='flex flex-1 items-center space-x-2'>
                  <span className='text-paragraph text-sm underline'>Other</span>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label
                htmlFor='conditionDescription'
                className='text-paragraph mb-2 block font-medium'
              >
                Condition description
              </Label>
              <Textarea
                id='conditionDescription'
                value={formData.conditionDescription}
                onChange={(e) => handleChange('conditionDescription', e.target.value)}
                className='border-border min-h-[100px] rounded-xl'
              />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* Vintage Part */}
          <div className='card-box mb-8 text-sm'>
            <h3 className='border-border text-heading mb-5 border-b pb-2 text-base font-medium'>
              Vintage Part
            </h3>
            <RadioGroup
              value={formData.vintagePart}
              onValueChange={(value) => handleRadioChange('vintagePart', value)}
              className='flex gap-8'
            >
              <div className='flex flex-1 items-center space-x-2'>
                <RadioGroupItem value='yes' id='yes' className='text-primary' />
                <Label htmlFor='yes'>Yes</Label>
              </div>
              <div className='flex flex-1 items-center space-x-2'>
                <RadioGroupItem value='no' id='no' />
                <Label htmlFor='no'>no</Label>
              </div>
            </RadioGroup>
          </div>
          <div className='card-box mb-8 text-sm'>
            <h3 className='border-border text-heading mb-5 border-b pb-2 text-base font-medium'>
              Performance Part
            </h3>
            <RadioGroup
              value={formData.performancePart}
              onValueChange={(value) => handleRadioChange('performancePart', value)}
              className='flex gap-8'
            >
              <div className='flex flex-1 items-center space-x-2'>
                <RadioGroupItem value='yes' id='yes' className='text-primary' />
                <Label htmlFor='yes'>Yes</Label>
              </div>
              <div className='flex flex-1 items-center space-x-2'>
                <RadioGroupItem value='no' id='no' />
                <Label htmlFor='no'>no</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </div>
      <div className='xl:mt-8'>
        <Button type='button' onClick={() => SetIsPartsPricingModalOpen(true)} className='lg:px-14'>
          Next
        </Button>
      </div>
      <Modal
        contentClassName='max-w-4xl'
        primaryCloseButton
        isOpen={isRegEditModalOpen}
        onClose={() => setIsRegEditModalOpen(false)}
      >
        <ModalHeader
          // title='Create new view'
          className='text-base'
        />

        <ModalBody className='py-10'>
          {/* {isConfirmModalOpen ? <ConfirmProductDetails /> : <SelectCategory />} */}
          <LookUpVehicle />
        </ModalBody>

        <ModalFooter className='p-4'>
          <Button
            variant='outline'
            className='px-3'
            size='sm'
            onClick={() => setIsRegEditModalOpen(false)}
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      <Modal
        contentClassName='max-w-4xl'
        primaryCloseButton
        isOpen={isCustomAddItemsModalOpen}
        onClose={() => setIsCustomAddItemsModalOpen(false)}
      >
        <ModalHeader
          // title='Create new view'
          className='text-base'
        />

        <ModalBody className='py-10'>
          {/* {isConfirmModalOpen ? <ConfirmProductDetails /> : <SelectCategory />} */}
          <AddCustomItem />
        </ModalBody>

        <ModalFooter className='p-4'>
          <Button
            variant='outline'
            className='px-3'
            size='sm'
            onClick={() => setIsCustomAddItemsModalOpen(false)}
          >
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
      <Modal
        contentClassName='max-w-5xl'
        primaryCloseButton
        isOpen={isCompatibilityModalOpen}
        onClose={() => setIsCompatibilityModalOpen(false)}
      >
        <ModalHeader
          // title='Create new view'
          className='text-base'
        />

        <ModalBody className='py-10'>
          <div className='px-6 lg:px-16'>
            <Compatibility />
          </div>
        </ModalBody>
      </Modal>
      <Modal
        contentClassName='max-w-6xl'
        primaryCloseButton
        isOpen={isPartsPricingModalOpen}
        onClose={() => SetIsPartsPricingModalOpen(false)}
      >
        <ModalHeader className='text-base' />

        <ModalBody className='py-10'>
          <div className='space-y-5 lg:px-16'>
            <PartsPricing
              onNext={() => {
                SetIsPartsPricingModalOpen(false);
                setIsInventoryPopupOpen(true);
              }}
            />
          </div>
        </ModalBody>
      </Modal>
      <Modal
        contentClassName='max-w-6xl'
        primaryCloseButton
        isOpen={isInventoryPopupOpen}
        onClose={() => setIsInventoryPopupOpen(false)}
      >
        <ModalHeader className='text-base' />

        <ModalBody className='py-10'>
          <div className='space-y-5 lg:px-16'>
            <InventoryPopup onClose={() => setIsInventoryPopupOpen(false)} />
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default AddPartsForm;
