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
import calenderIcon from '@/assets/icons/calender.svg';
import MultiSelect from '@/components/ui/multi-select';
// Sample data for dropdowns
const years = Array.from({ length: 30 }, (_, i) => ({
  value: (2024 - i).toString(),
  label: (2024 - i).toString(),
}));

import {
  makes,
  models,
  bodyTypes,
  carTypes,
  doorOptions,
  seatOptions,
  colorOptions,
  fuelTypes,
  engineSizes,
  cylinderOptions,
  horsePowerOptions,
  transmissionOptions,
  drivetrainOptions,
  features,
  safetyFeatures,
  countries,
  ownerOptions,
  warrantyOptions,
  itemConditions,
} from '@/constants/vehicle-form-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import BuyRentForm from '../add-vehicle/components/buy-rent-form';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronDown, ChevronRight, CirclePlus, Search } from 'lucide-react';
import QuantityTable from './quantity-table';
import ViewProductRightSection from './view-product-right-section';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
import EditLocation from '../add-vehicle/components/edit-location';
import OtherPopups from './other-popups';

const ViewProduct = () => {
  const [formData, setFormData] = useState({
    title: '2013 Toyota Hilux Surf',
    description: 'Replacement of spark plugs, air filter, air con filter for petrol engines',
    category: {
      value: 'toyota surf',
      label: 'Toyota Surf',
    },
    vrm: '',
    year: '2020',
    mileage: '',
    make: '2020',
    model: '2020',
    sellBy: 'dealer',
    driveSide: 'left',
    inspection: 'yes',
    overseas: 'yes',
    bodyType: 'Sedan',
    carType: 'Modern Cars',
    doors: '4',
    seats: '6',
    exteriorColor: 'Black',
    interiorColor: 'Gray',
    engine: '',
    fuelType: 'Diesel',
    engineSize: '3.2L',
    cylinders: '4',
    horsePower: '67-85kW (89.78-113.9 Hp)',
    engineNumber: '',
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
  const [distance, setDistance] = useState('50');
  const [distanceUnit, setDistanceUnit] = useState('km');
  const [weight, setWeight] = useState('100');

  // const [isRegEditModalOpen, setIsRegEditModalOpen] = useState(false);
  // const [isCustomAddItemsModalOpen, setIsCustomAddItemsModalOpen] = useState(false);
  // const [isConditionModalOpen, setIsConditionModalOpen] = useState(false);
  // const [isBuyRentModalOpen, setIsBuyRentModalOpen] = useState(false);
  const [isEditLocationsModalOpen, setIsEditLocationsModalOpen] = useState(false);
  const [levyMallSelected, setLevyMallSelected] = useState(true);
  const [tyreKingSelected, setTyreKingSelected] = useState(true);

  // const [isInventoryPopupOpen, setIsInventoryPopupOpen] = useState(false);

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
  const selectAllLocations = () => {
    setLevyMallSelected(true);
    setTyreKingSelected(true);
  };

  return (
    <div className='py-4'>
      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div className='mb-6 space-y-2'>
          <div className='flex gap-3'>
            <h2 className='text-xl font-semibold'>2013 Toyota Hilux Surf</h2>
            <p className='rounded-sm bg-[rgb(108,204,52)] px-2 py-1.5 text-xs text-white'>Active</p>
          </div>
          <div className='text-paragraph flex items-center gap-0.5 text-sm'>
            <p>Motor vehicles</p>
            <ChevronRight className='h-4 w-4' />
            <p>Toyota Hilux</p>
          </div>
        </div>
        <div className='flex gap-4'>
          <Button className='rounded-xl lg:px-6' variant='outline'>
            Duplicate
          </Button>
          <Button className='rounded-xl lg:px-6' variant='outline'>
            Preview
          </Button>

          <Button className='rounded-xl lg:px-6'>
            Share &nbsp; <ChevronDown className='h-4 w-4' />
          </Button>
        </div>
      </div>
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
              <p className='text-paragraph mt-2 text-xs'>
                Determines tax rates and adds metafields to improve search, filters, and
                cross-channel sales
              </p>
            </div>
          </div>

          {/* Vehicle Registration Mark */}
          <div className='card-box my-8'>
            <div className='border-border mb-4 flex items-center justify-between border-b pb-1.5'>
              <h4 className='text-paragraph text-xl font-bold'>Vehicle Registration Mark (VRM)</h4>
              <button
                // onClick={() => setIsRegEditModalOpen(true)}
                className='text-paragraph hover:!text-primary cursor-pointer text-sm'
              >
                Edit
              </button>
            </div>
            <div className='mb-4.5 flex items-center'>
              <span className='text-heading mr-2 font-bold'>VRM =</span>
            </div>
            <p className='text-heading text-xs'>
              We will use vehicle registration to populate your vehicle details
            </p>
          </div>

          {/* Item Specifics */}
          <div className='card-box mb-8'>
            <div className='mb-4'>
              <div className='border-border mb-2 flex items-center justify-between border-b pb-1.5'>
                <h4 className='text-heading text-xl font-semibold'>Item Specifics</h4>
                <button
                  // onClick={() => setIsCustomAddItemsModalOpen(true)}
                  className='text-paragraph hover:!text-primary cursor-pointer text-sm'
                >
                  Add Custom
                </button>
              </div>
              <h3 className='text-heading mb-7 font-semibold'>Required</h3>

              <div className='mb-4 grid grid-cols-1 gap-5 md:grid-cols-2'>
                {/* Year */}
                <div>
                  <Label htmlFor='year' className='text-paragraph mb-2 block font-medium'>
                    Year
                  </Label>
                  <Select2
                    value={formData.year}
                    onValueChange={(value) => handleChange('year', value)}
                  >
                    {years.map((year) => (
                      <Select2Item key={year.value} value={year.value}>
                        {year.label}
                      </Select2Item>
                    ))}
                  </Select2>
                </div>

                {/* Mileage */}
                <div>
                  <Label htmlFor='mileage' className='text-paragraph mb-2 block font-medium'>
                    Mileage
                  </Label>
                  <Input
                    id='mileage'
                    value={formData.mileage}
                    onChange={(e) => handleChange('mileage', e.target.value)}
                    className='border-border !py-[19px]'
                  />
                </div>
              </div>

              <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                {/* Make */}
                <div>
                  <Label htmlFor='make' className='text-paragraph mb-2 block font-medium'>
                    Make
                  </Label>
                  <Select2
                    value={formData.make}
                    onValueChange={(value) => handleChange('make', value)}
                  >
                    {years.map((year) => (
                      <Select2Item key={year.value} value={year.value}>
                        {year.label}
                      </Select2Item>
                    ))}
                  </Select2>
                </div>

                {/* Model */}
                <div>
                  <Label htmlFor='model' className='text-paragraph mb-2 block font-medium'>
                    Model
                  </Label>
                  <Select2
                    value={formData.model}
                    onValueChange={(value) => handleChange('model', value)}
                  >
                    {years.map((year) => (
                      <Select2Item key={year.value} value={year.value}>
                        {year.label}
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
              <h2 className='text-heading font-semibold'>Additional</h2>
              <span className='text-paragraph ml-2'>(Optional)</span>
            </div>
            <p className='text-paragraph mb-6 text-sm'>Buyers also search for these details</p>

            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              {/* Body type */}
              <div>
                <Label htmlFor='bodyType' className='text-paragraph mb-2 block font-medium'>
                  Body type
                </Label>
                <Select2
                  value={formData.bodyType}
                  onValueChange={(value) => handleChange('bodyType', value)}
                >
                  {bodyTypes.map((type) => (
                    <Select2Item key={type.value} value={type.label}>
                      {type.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Car type */}
              <div>
                <Label htmlFor='carType' className='text-paragraph mb-2 block font-medium'>
                  Car type
                </Label>
                <Select2
                  value={formData.carType}
                  onValueChange={(value) => handleChange('carType', value)}
                >
                  {carTypes.map((type) => (
                    <Select2Item key={type.value} value={type.label}>
                      {type.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Number of doors */}
              <div>
                <Label htmlFor='doors' className='text-paragraph mb-2 block font-medium'>
                  Number of doors
                </Label>
                <Select2
                  value={formData.doors}
                  onValueChange={(value) => handleChange('doors', value)}
                >
                  {doorOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Number of seats */}
              <div>
                <Label htmlFor='seats' className='text-paragraph mb-2 block font-medium'>
                  Number of seats
                </Label>
                <Select2
                  value={formData.seats}
                  onValueChange={(value) => handleChange('seats', value)}
                >
                  {seatOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Exterior colors */}
              <div>
                <Label htmlFor='exteriorColor' className='text-paragraph mb-2 block font-medium'>
                  Exterior colors
                </Label>
                <Select2
                  value={formData.exteriorColor}
                  onValueChange={(value) => handleChange('exteriorColor', value)}
                >
                  {colorOptions.map((color) => (
                    <Select2Item key={color.value} value={color.label}>
                      {color.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Interior color */}
              <div>
                <Label htmlFor='interiorColor' className='text-paragraph mb-2 block font-medium'>
                  Interior color
                </Label>
                <Select2
                  value={formData.interiorColor}
                  onValueChange={(value) => handleChange('interiorColor', value)}
                >
                  {colorOptions.map((color) => (
                    <Select2Item key={color.value} value={color.label}>
                      {color.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Engine */}
              <div>
                <Label htmlFor='engine' className='text-paragraph mb-2 block font-medium'>
                  Engine
                </Label>
                <Input
                  id='engine'
                  value={formData.engine}
                  onChange={(e) => handleChange('engine', e.target.value)}
                  placeholder='Enter Your Own'
                  className='border-border !py-[19px]'
                />
              </div>

              {/* Fuel type */}
              <div>
                <Label htmlFor='fuelType' className='text-paragraph mb-2 block font-medium'>
                  Fuel type
                </Label>
                <Select2
                  value={formData.fuelType}
                  onValueChange={(value) => handleChange('fuelType', value)}
                >
                  {fuelTypes.map((type) => (
                    <Select2Item key={type.value} value={type.label}>
                      {type.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Engine size (cc) */}
              <div>
                <Label htmlFor='engineSize' className='text-paragraph mb-2 block font-medium'>
                  Engine size (cc)
                </Label>
                <Select2
                  value={formData.engineSize}
                  onValueChange={(value) => handleChange('engineSize', value)}
                >
                  {engineSizes.map((size) => (
                    <Select2Item key={size.value} value={size.label}>
                      {size.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Number of cylinders */}
              <div>
                <Label htmlFor='cylinders' className='text-paragraph mb-2 block font-medium'>
                  Number of cylinders
                </Label>
                <Select2
                  value={formData.cylinders}
                  onValueChange={(value) => handleChange('cylinders', value)}
                >
                  {cylinderOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Horse power */}
              <div>
                <Label htmlFor='horsePower' className='text-paragraph mb-2 block font-medium'>
                  Horse power
                </Label>
                <Select2
                  value={formData.horsePower}
                  onValueChange={(value) => handleChange('horsePower', value)}
                >
                  {horsePowerOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Engine number */}
              <div>
                <Label htmlFor='engineNumber' className='text-paragraph mb-2 block font-medium'>
                  Engine number
                </Label>
                <Input
                  id='engineNumber'
                  value={formData.engineNumber}
                  onChange={(e) => handleChange('engineNumber', e.target.value)}
                  placeholder='Enter Your Own'
                  className='border-border !py-[19px]'
                />
              </div>

              {/* Transmission */}
              <div>
                <Label htmlFor='transmission' className='text-paragraph mb-2 block font-medium'>
                  Transmission
                </Label>
                <Select2
                  value={formData.transmission}
                  onValueChange={(value) => handleChange('transmission', value)}
                >
                  {transmissionOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Drivetrain */}
              <div>
                <Label htmlFor='drivetrain' className='text-paragraph mb-2 block font-medium'>
                  Drivetrain
                </Label>
                <Select2
                  value={formData.drivetrain}
                  onValueChange={(value) => handleChange('drivetrain', value)}
                >
                  {drivetrainOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Features */}
              <div>
                <Label htmlFor='features' className='text-paragraph mb-2 block font-medium'>
                  Features
                </Label>
                <Select2
                  value={formData.features}
                  onValueChange={(value) => handleChange('features', value)}
                >
                  {features.map((feature) => (
                    <Select2Item key={feature.value} value={feature.label}>
                      {feature.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Safety features */}
              <div>
                <Label htmlFor='safetyFeatures' className='text-paragraph mb-2 block font-medium'>
                  Safety features
                </Label>
                <Select2
                  value={formData.safetyFeatures}
                  onValueChange={(value) => handleChange('safetyFeatures', value)}
                >
                  {safetyFeatures.map((feature) => (
                    <Select2Item key={feature.value} value={feature.label}>
                      {feature.label}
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

              {/* Number of previous owners */}
              <div>
                <Label htmlFor='owners' className='text-paragraph mb-2 block font-medium'>
                  Number of previous owners
                </Label>
                <Select2
                  value={formData.owners}
                  onValueChange={(value) => handleChange('owners', value)}
                >
                  {ownerOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>
              {/* Date of 1st registration */}
              <div>
                <Label htmlFor='registration' className='text-paragraph mb-2 block font-medium'>
                  Date of 1st registration
                </Label>
                <div className='relative'>
                  <Input
                    id='registration'
                    value={formData.registration}
                    onChange={(e) => handleChange('registration', e.target.value)}
                    className='border-border !py-[19px] pr-10'
                  />
                  <div className='absolute inset-y-0 right-3 flex items-center'>
                    <Image src={calenderIcon} alt='calender' className='h-4 w-4' />
                  </div>
                </div>
              </div>

              {/* Seller's warranty Expiry */}
              <div>
                <Label htmlFor='warranty' className='text-paragraph mb-2 block font-medium'>
                  Seller's warranty Expiry
                </Label>
                <Select2
                  value={formData.warranty}
                  onValueChange={(value) => handleChange('warranty', value)}
                >
                  {warrantyOptions.map((option) => (
                    <Select2Item key={option.value} value={option.label}>
                      {option.label}
                    </Select2Item>
                  ))}
                </Select2>
              </div>

              {/* Service history available */}
              <div>
                <Label htmlFor='serviceHistory' className='text-paragraph mb-2 block font-medium'>
                  Service history available
                </Label>
                <Select2
                  value={formData.serviceHistory}
                  onValueChange={(value) => handleChange('serviceHistory', value)}
                >
                  <Select2Item value='Yes'>Yes</Select2Item>
                  <Select2Item value='No'>No</Select2Item>
                </Select2>
              </div>

              {/* Variation */}
              <div>
                <Label htmlFor='variation' className='text-border2 mb-2 block'>
                  Variation
                </Label>
                <Input
                  id='variation'
                  value={formData.variation}
                  onChange={(e) => handleChange('variation', e.target.value)}
                  placeholder='Lorem'
                  className='border-border !py-[19px]'
                />
              </div>
            </div>
          </div>
          {/* Condition Section */}
          <div className='card-box my-8'>
            <div className='border-border mb-6 flex items-center justify-between border-b pb-1.5'>
              <h4 className='text-paragraph text-xl font-bold'>Condition</h4>
              <button
                // onClick={() => setIsConditionModalOpen(true)}
                className='text-paragraph hover:!text-primary cursor-pointer text-sm'
              >
                View Details
              </button>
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

          {/* pricing */}
          <div className='card-box !px-2 !py-2'>
            <BuyRentForm next={false} />
          </div>
          {/* // locations */}
          <div className='card-box my-8 space-y-6'>
            <div className='flex items-center justify-between'>
              <h1 className='text-foreground text-xl font-medium'>Location</h1>
              <button
                className='cursor-pointer text-sm text-red-600 hover:underline'
                onClick={() => setIsEditLocationsModalOpen(true)}
              >
                Edit locations
              </button>
            </div>
            <Separator />

            {/* Checkboxes */}
            <div className='space-y-3'>
              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='track-quantity'
                  // checked={trackQuantity}
                  // onCheckedChange={setTrackQuantity}
                  className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
                />
                <Label htmlFor='track-quantity' className='!text-sm'>
                  Track Quantity
                </Label>
              </div>

              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='has-sku-barcode'
                  // checked={hasSkuBarcode}
                  // onCheckedChange={setHasSkuBarcode}
                  className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
                />
                <Label htmlFor='has-sku-barcode' className='!text-sm'>
                  This product has a SKU or Barcode
                </Label>
              </div>
            </div>

            {/* SKU and Barcode */}
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div className='space-y-2'>
                <Label htmlFor='sku' className='text-paragraph text-sm'>
                  SKU (Stock Keeping Unit)
                </Label>
                <Input
                  id='sku'
                  // value={sku}
                  // onChange={(e) => setSku(e.target.value)}
                  placeholder=''
                  className='border-input h-10'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='barcode' className='text-paragraph text-sm'>
                  Barcode (ISBN, UPC, GTIN, etc)
                </Label>
                <Input
                  id='barcode'
                  // value={barcode}
                  // onChange={(e) => setBarcode(e.target.value)}
                  placeholder=''
                  className='border-input h-10'
                />
              </div>
            </div>
            <div className='-mt-2 flex items-center space-x-2'>
              <Checkbox
                id='continue-selling'
                // checked={continueSellingOutOfStock}
                // onCheckedChange={setContinueSellingOutOfStock}
                className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
              />
              <Label htmlFor='continue-selling' className='!text-sm'>
                Continue selling when out of stock
              </Label>
            </div>
          </div>

          <div className='card-box my-8'>
            {' '}
            <QuantityTable />
          </div>

          {/* // delivery details  */}
          <div className='card-box my-8 space-y-6'>
            <h2 className='text-foreground text-xl font-medium'>Delivery Details</h2>
            <Separator />

            <div className='space-y-4'>
              <Select
                value='buyer-responsible'
                // value={deliveryMethod} onValueChange={setDeliveryMethod}
              >
                <SelectTrigger className='!h-10 w-full rounded-lg py-3 font-semibold shadow-none'>
                  <SelectValue placeholder='Select delivery method' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='buyer-responsible'>
                    Buyer Is Responsible For Vehicle Pickup Or Shipping
                  </SelectItem>
                  <SelectItem value='seller-ships'>Seller Ships Product</SelectItem>
                  <SelectItem value='local-pickup'>Local Pickup Only</SelectItem>
                </SelectContent>
              </Select>

              <div className='flex items-center space-x-2 pt-4 pb-2'>
                <Checkbox
                  id='ship-product'
                  // checked={shipProduct}
                  // onCheckedChange={setShipProduct}
                  className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
                />
                <Label htmlFor='ship-product' className='text-paragraph text-sm'>
                  Ship this product
                </Label>
              </div>
              {/* {shipProduct && ( */}
              <div className='rounded-xl border p-4 shadow-none'>
                <div className='space-y-4'>
                  <div className='space-y-2'>
                    <Label className='text-paragraph text-sm'>Weight</Label>
                    <div className='flex space-x-2'>
                      <Input
                        value='100'
                        // onChange={(e) => setWeight(e.target.value)}
                        className='border-input h-10 w-40'
                        placeholder='0.0'
                      />
                      <Select
                        value={'kg'}
                        // onValueChange={setWeightUnit}
                      >
                        <SelectTrigger className='!h-10 w-20 shadow-none'>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='kg'>kg</SelectItem>
                          <SelectItem value='g'>g</SelectItem>
                          <SelectItem value='lb'>lb</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button
                    variant='ghost'
                    // onClick={() => setShowCustomsInfo(!showCustomsInfo)}
                    className='text-paragraph hover:text-foreground h-auto !rounded-full px-4 py-1.5 text-sm'
                  >
                    <CirclePlus className='mr-2 h-4 w-4' />
                    Add customs information
                  </Button>

                  {/* {showCustomsInfo && ( */}
                  <div className='space-y-4 border-t pt-4'>
                    <div className='space-y-2'>
                      <Label className='text-paragraph flex items-center text-sm'>
                        Country/Region of origin
                        <span className='border-paragraph ml-1 flex h-4 w-4 items-center justify-center rounded-full border text-xs'>
                          ?
                        </span>
                      </Label>
                      <Select
                      // value={countryOrigin} onValueChange={setCountryOrigin}
                      >
                        <SelectTrigger className='w-full shadow-none'>
                          <SelectValue placeholder='Select' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='zambia'>Zambia</SelectItem>
                          <SelectItem value='south-africa'>South Africa</SelectItem>
                          <SelectItem value='china'>China</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className='space-y-2'>
                      <Label className='text-paragraph text-sm'>Harmonized System (HS) code</Label>
                      <div className='relative'>
                        <Search className='text-paragraph absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform' />
                        <Input
                          // value={hsCode}
                          // onChange={(e) => setHsCode(e.target.value)}
                          placeholder='Search by product keyword or code'
                          className='border-input pl-10'
                        />
                      </div>
                      <p className='text-paragraph text-xs'>
                        Learn more about{' '}
                        <button className='text-blue-600 underline'>adding HS codes</button>
                      </p>
                    </div>
                  </div>
                  {/* )} */}
                </div>
              </div>
              {/* )} */}

              <div className='flex items-center space-x-2 pt-4 pb-2'>
                <Checkbox
                  id='ship-product'
                  // checked={localPickupEnabled}
                  // onCheckedChange={setLocalPickupEnabled}
                  className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
                />
                <Label htmlFor='ship-product' className='text-paragraph text-sm'>
                  Local Pickup
                </Label>
              </div>

              {/* {localPickupEnabled && ( */}
              <div className='rounded-xl border py-4 shadow-none'>
                <CardContent className='space-y-4'>
                  <div className='flex items-center justify-between'>
                    <span className='text-foreground text-sm font-medium'>Add local Pickup</span>
                    <Switch defaultChecked />
                  </div>
                  <p className='text-paragraph text-sm'>
                    Buyers near you can pick up the item from a location of your choice.
                  </p>
                  <div className='space-y-2 lg:w-1/2'>
                    <Label className='text-paragraph text-sm'>City, Area</Label>
                    <Input
                      // value={cityArea}
                      // onChange={(e) => setCityArea(e.target.value)}
                      placeholder=''
                      className='border-input h-10'
                    />
                  </div>
                </CardContent>
              </div>
              {/* )} */}

              <div className='flex items-center space-x-2 pt-4 pb-2'>
                <Checkbox
                  id='ship-product'
                  // checked={localDeliveryEnabled}
                  // onCheckedChange={setLocalDeliveryEnabled}
                  className='data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600'
                />
                <Label htmlFor='ship-product' className='text-paragraph text-sm'>
                  Local Delivery
                </Label>
              </div>

              {/* {localDeliveryEnabled && ( */}
              <div className='rounded-xl border py-4 shadow-none'>
                <CardContent className='space-y-4'>
                  <div className='flex items-center justify-between'>
                    <span className='text-foreground text-sm font-medium'>
                      Deliver this car to the customer
                    </span>
                    <Switch defaultChecked />
                  </div>
                  <p className='text-paragraph text-sm'>
                    Buyers near you can pick up the item from a location of your choice.
                  </p>
                  {true && (
                    <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                      <div className='space-y-2'>
                        <span className='text-foreground text-sm font-medium'>Free delivery</span>
                        <div className='border-input flex items-center rounded-lg border'>
                          <Input
                            type='number'
                            value={distance}
                            onChange={(e) => setDistance(e.target.value)}
                            className='border-none font-semibold'
                          />
                          <span className='text-paragraph'>|</span>
                          <Select value={distanceUnit} onValueChange={setDistanceUnit}>
                            <SelectTrigger
                              id='period'
                              className='!h-10 w-full rounded-lg border-none py-3 font-semibold shadow-none'
                            >
                              <SelectValue placeholder='Select period' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='km'>KM</SelectItem>
                              <SelectItem value='m'>M</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className='text-paragraph text-sm'>50-100 km</div>
                      </div>
                      <div className='space-y-2'>
                        <span className='text-foreground text-sm font-medium'>Paid delivery</span>
                        <div className='border-input flex items-center rounded-lg border'>
                          <Input
                            type='number'
                            value={distance}
                            onChange={(e) => setDistance(e.target.value)}
                            className='border-none font-semibold'
                          />
                          <span className='text-paragraph'>|</span>
                          <Select value={distanceUnit} onValueChange={setDistanceUnit}>
                            <SelectTrigger
                              id='period'
                              className='!h-10 w-full rounded-lg border-none py-3 font-semibold shadow-none'
                            >
                              <SelectValue placeholder='Select period' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='km'>KM</SelectItem>
                              <SelectItem value='m'>M</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className='text-paragraph text-sm'>50-100 km</div>
                      </div>
                      <div className='space-y-2'>
                        <span className='text-foreground text-sm font-medium'>
                          Distance fees per kilometre
                        </span>
                        <div className='border-input flex items-center rounded-lg border'>
                          <Input
                            type='number'
                            value={distance}
                            onChange={(e) => setDistance(e.target.value)}
                            className='border-none font-semibold'
                          />
                          <span className='text-paragraph'>|</span>
                          <Select value={distanceUnit} onValueChange={setDistanceUnit}>
                            <SelectTrigger
                              id='period'
                              className='!h-10 w-full rounded-lg border-none py-3 font-semibold shadow-none'
                            >
                              <SelectValue placeholder='Select period' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='km'>KM</SelectItem>
                              <SelectItem value='m'>M</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </div>
              {/* )} */}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* For Sell By */}
          <div className='card-box mb-8 text-sm'>
            <h3 className='border-border text-heading mb-5 border-b pb-2 text-base font-medium'>
              For Sell By
            </h3>
            <RadioGroup
              value={formData.sellBy}
              onValueChange={(value) => handleRadioChange('sellBy', value)}
              className='flex gap-8'
            >
              <div className='flex flex-1 items-center space-x-2'>
                <RadioGroupItem value='dealer' id='dealer' className='text-primary' />
                <Label htmlFor='dealer'>Dealer</Label>
              </div>
              <div className='flex flex-1 items-center space-x-2'>
                <RadioGroupItem value='private' id='private' />
                <Label htmlFor='private'>Private Seller</Label>
              </div>
            </RadioGroup>
          </div>
          <ViewProductRightSection />
          <div>
            <OtherPopups />
          </div>
        </div>
      </div>
      <Modal
        contentClassName='max-w-4xl'
        primaryCloseButton
        isOpen={isEditLocationsModalOpen}
        onClose={() => setIsEditLocationsModalOpen(false)}
      >
        <ModalHeader className='text-base' />

        <ModalBody className='py-10'>
          <EditLocation
            selectAllLocations={selectAllLocations}
            levyMallSelected={levyMallSelected}
            setLevyMallSelected={setLevyMallSelected}
            tyreKingSelected={tyreKingSelected}
            setTyreKingSelected={setTyreKingSelected}
          />
        </ModalBody>
      </Modal>
    </div>
  );
};

export default ViewProduct;
