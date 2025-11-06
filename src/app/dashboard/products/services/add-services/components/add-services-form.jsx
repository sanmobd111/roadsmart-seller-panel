'use client';

import carImage from '@/assets/images/carImage.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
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
import { cn } from '@/lib/utils';
import { ChevronsUpDown, Plus, Search } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import MoreFormSection from './more-form-section';

export function AddServicesForm() {
  const [selectedExcess, setSelectedExcess] = React.useState('excess1');
  const [modalOpen, setModalOpen] = React.useState(false);
  const [coverages, setCoverages] = React.useState([{ id: '1', name: 'Third Party Liability' }]);
  const [eligibilityModel, setEligibilityModel] = React.useState(false);

  return (
    <div>
      {/* controls  */}
      <div className='my-7 flex flex-wrap justify-end gap-4'>
        <Button className={'w-[125px]'} variant={'outline'}>
          Back
        </Button>
        <Button className={'w-[125px]'}>Save</Button>
      </div>
      <div className='flex flex-col gap-10 lg:flex-row'>
        {/* left side form input */}
        <div className='flex-1 space-y-11'>
          {/* title, description, media, category  */}
          <div className='createDiscountBoxShadow card-box w-full space-y-6'>
            {/* title  */}
            <div className='relative'>
              <Label
                htmlFor='title'
                className='text-paragraph mb-3.5 !text-base font-medium capitalize'
              >
                Title
              </Label>
              <Input
                id='title'
                type='text'
                defaultValue='Change of Ownership'
                className='text-heading h-[51px] pl-10 !text-base font-bold'
              />
              <span className='absolute bottom-[15px] left-[13px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='18'
                  height='21'
                  viewBox='0 0 18 21'
                  fill='none'
                >
                  <path
                    d='M16.5833 5.62V14.7133C16.5833 16.1067 16.455 17.0967 16.125 17.8025C16.125 17.8117 16.1158 17.83 16.1066 17.8392C15.905 18.0958 15.6392 18.2242 15.3275 18.2242C14.8417 18.2242 14.255 17.9033 13.6225 17.225C12.8709 16.4183 11.7158 16.4825 11.0558 17.3625L10.13 18.5908C9.76335 19.0858 9.2775 19.3333 8.79167 19.3333C8.30583 19.3333 7.81998 19.0858 7.45331 18.5908L6.51835 17.3533C5.86752 16.4825 4.72166 16.4183 3.96999 17.2158L3.96082 17.225C2.92498 18.3342 2.00835 18.4992 1.47668 17.8392C1.46752 17.83 1.45833 17.8117 1.45833 17.8025C1.12833 17.0967 1 16.1067 1 14.7133V5.62C1 4.22667 1.12833 3.23666 1.45833 2.53083C1.45833 2.52166 1.45835 2.5125 1.47668 2.50333C1.99918 1.83417 2.92498 1.99917 3.96082 3.10833L3.96999 3.1175C4.72166 3.915 5.86752 3.85083 6.51835 2.98L7.45331 1.7425C7.81998 1.2475 8.30583 1 8.79167 1C9.2775 1 9.76335 1.2475 10.13 1.7425L11.0558 2.97083C11.7158 3.85083 12.8709 3.915 13.6225 3.10833C14.255 2.43 14.8417 2.10917 15.3275 2.10917C15.6392 2.10917 15.905 2.24667 16.1066 2.50333C16.125 2.5125 16.125 2.52166 16.125 2.53083C16.455 3.23666 16.5833 4.22667 16.5833 5.62Z'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58398 8.5625H12.9173'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58398 11.7715H11.084'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            {/* description  */}
            <div className='relative'>
              <Label
                htmlFor='Description'
                className='text-paragraph mb-3.5 !text-base font-medium capitalize'
              >
                Description
              </Label>
              <Textarea
                id='Description'
                type='text'
                defaultValue='Transfer of ownership between persons or entities '
                className='text-small h-[120px] pt-4 pl-10 !text-sm'
              ></Textarea>
            </div>
            {/* media  */}
            <div className='relative'>
              <Label
                htmlFor='Media'
                className='text-paragraph mb-3.5 !text-base font-medium capitalize'
              >
                Media
              </Label>
              <Input id='Media' type='file' hidden></Input>
              <Label
                htmlFor='Media'
                className={
                  'bg-primary/10 border-primary/50 dark:border-primary/30 dark:bg-primary/5 flex h-[120px] cursor-pointer items-center justify-center rounded-xl border-2 border-dashed'
                }
              >
                <div className='flex items-center justify-center gap-10'>
                  <span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='48'
                      height='46'
                      viewBox='0 0 48 46'
                      fill='none'
                    >
                      <path
                        d='M11.8889 16.8197V14.3474C11.8889 7.5206 17.4232 1.98633 24.25 1.98633C31.0768 1.98633 36.6111 7.5206 36.6111 14.3474V16.8197C42.0725 16.8197 46.5 21.2472 46.5 26.7086C46.5 30.3689 44.5113 33.6515 41.5556 35.3613M11.8889 16.8197C6.4274 16.8197 2 21.2472 2 26.7086C2 30.3689 3.98866 33.6515 6.94444 35.3613M11.8889 16.8197C12.959 16.8197 13.9894 16.9898 14.9546 17.304M24.25 21.7641V44.0141M24.25 21.7641L31.6667 29.1808M24.25 21.7641L16.8333 29.1808'
                        stroke='#CA2026'
                        strokeWidth='2.47222'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                  </span>
                  <p className='text-small hidden text-sm sm:block'>
                    Drag and drop or <span className='text-primary'>browse</span> to choose file{' '}
                    <br />
                    Accepts image, videos, or 3D models
                  </p>
                </div>
              </Label>
            </div>
            {/* category  */}
            <div className='relative'>
              <Label
                htmlFor='Category'
                className='text-paragraph mb-3.5 !text-base font-medium capitalize'
              >
                Category
              </Label>
              <Select defaultValue='compliance'>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                  className='text-heading !h-[51px] w-full pl-3.5 !text-base font-bold'
                >
                  <div className='flex items-center gap-3'>
                    <span>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='20'
                        height='21'
                        viewBox='0 0 20 21'
                        fill='none'
                      >
                        <path
                          d='M16.2656 5.72275C16.3023 6.28192 16.2565 6.91442 16.1465 7.62025L15.4773 11.9194C14.909 15.5036 13.2498 16.7136 9.66564 16.1544L5.36648 15.4761C4.12898 15.2836 3.17564 14.9536 2.47898 14.4586C1.14981 13.5328 0.76481 12.0111 1.13148 9.66442L1.80981 5.36525C2.37814 1.78109 4.03731 0.571086 7.62148 1.13025L11.9206 1.80859C14.799 2.25775 16.1465 3.43109 16.2656 5.72275Z'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M17.9793 11.516L16.6043 15.6502C15.4585 19.0968 13.6252 20.0135 10.1785 18.8677L6.04435 17.4927C3.96352 16.8052 2.80852 15.8518 2.47852 14.4585C3.17518 14.9535 4.12852 15.2835 5.36602 15.476L9.66518 16.1543C13.2493 16.7135 14.9085 15.5035 15.4768 11.9193L16.146 7.62016C16.256 6.91432 16.3018 6.28182 16.2652 5.72266C18.456 6.88682 18.9327 8.64682 17.9793 11.516Z'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M6.74148 7.40094C7.62238 7.40094 8.33648 6.68683 8.33648 5.80594C8.33648 4.92504 7.62238 4.21094 6.74148 4.21094C5.86059 4.21094 5.14648 4.92504 5.14648 5.80594C5.14648 6.68683 5.86059 7.40094 6.74148 7.40094Z'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </span>
                    <SelectValue placeholder='compliance' />
                  </div>
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='compliance'>Compliance</SelectItem>
                  <SelectItem value='change-of-details'>Change of Details</SelectItem>
                  <SelectItem value='change-of-ownership'>Change of Ownership</SelectItem>
                  <SelectItem value='change-of-vehicle'>Change of Vehicle</SelectItem>
                </SelectContent>
              </Select>
              <p className={'mt-[15px] font-light text-black dark:text-[#A6A6A6]'}>
                Compliance {'>'} Change of Details
              </p>
            </div>
          </div>
          {/* items */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Items</h6>
            </div>
            {/* content  */}
            <div className='w-full overflow-x-auto'>
              <div className='mx-auto w-full overflow-x-auto'>
                {[{}, {}, {}].map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      'dark:border-input grid grid-cols-7 gap-11 border-[#BEBEBE] py-3',
                      'min-w-[570px] lg:min-w-auto',
                    )}
                  >
                    <div className='text-paragraph col-span-2 self-center font-medium whitespace-nowrap'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Item</p>}
                      <Select defaultValue='Spark-Plugs'>
                        <SelectTrigger className='text-paragraph !h-[45px] w-full min-w-fit !text-sm font-medium'>
                          <SelectValue placeholder='Spark-Plugs' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          <SelectItem value='Spark-Plugs'>Spark Plugs</SelectItem>
                          <SelectItem value='Brake-Pads'>Brake Pads</SelectItem>
                          <SelectItem value='Brake-Fluid'>Brake Fluid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='text-paragraph col-span-2 self-center justify-self-center font-medium whitespace-nowrap'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Quantity</p>}
                      <Input
                        defaultValue={12}
                        className={'text-paragraph !h-[45px] min-w-fit text-center text-sm'}
                      />
                    </div>
                    <div className='text-paragraph col-span-2 self-center justify-self-center font-medium whitespace-nowrap'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Amount</p>}
                      <Input
                        defaultValue={1002}
                        className={'text-paragraph !h-[45px] min-w-fit text-center text-sm'}
                      />
                    </div>
                    <Button
                      variant={'ghost'}
                      size={'sm'}
                      className={cn('col-span-1 max-w-fit self-center', index === 0 && 'mt-5')}
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16'
                        height='16'
                        viewBox='0 0 16 16'
                        fill='none'
                      >
                        <path
                          d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M5.66602 3.31398L5.81268 2.44065C5.91935 1.80732 5.99935 1.33398 7.12602 1.33398H8.87268C9.99935 1.33398 10.086 1.83398 10.186 2.44732L10.3327 3.31398'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M6.88672 11H9.10672'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M6.33398 8.33398H9.66732'
                          stroke='#D93243'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </Button>
                  </div>
                ))}
                <div className='mt-4'>
                  <Label className={'text-small mb-2.5 !text-base'}>Package Discount</Label>
                  <Select defaultValue='35%-off'>
                    <SelectTrigger className='text-small !h-[45px] w-[220px] !text-sm'>
                      <SelectValue placeholder='Spark-Plugs' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='35%-off'>35% off</SelectItem>
                      <SelectItem value='50%-off'>50% off</SelectItem>
                      <SelectItem value='75%-off'>75% off</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
          {/* Coverages  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='mb-5 flex items-center justify-between pb-1.5'>
              <h6 className='text-heading text-lg font-bold'>Coverages </h6>
            </div>
            {/* content  */}
            <div className='w-full overflow-x-auto'>
              <div className='mx-auto w-full overflow-x-auto'>
                {coverages.map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      'dark:border-input flex items-center justify-between gap-5 border-[#BEBEBE] py-2',
                      'min-w-[340px] md:min-w-auto',
                      index === 0 ? 'border-y' : 'border-b',
                    )}
                  >
                    <p
                      className='text-heading font-medium'
                      onDoubleClick={(e) => e.target.setAttribute('contentEditable', true)}
                    >
                      {item.name}
                    </p>
                    <div className='flex items-center gap-2'>
                      <Select defaultValue='included'>
                        <SelectTrigger className='text-paragraph !h-[45px] max-w-fit border-0 !text-sm font-medium shadow-none'>
                          <SelectValue placeholder='included' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          <SelectItem value='included'>Included</SelectItem>
                          <SelectItem value='not-included'>Not Included</SelectItem>
                          <SelectItem value='optional'>Optional</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        onClick={() => setCoverages(coverages.filter((_, i) => i !== index))}
                        variant={'ghost'}
                        size={'sm'}
                        className={cn()}
                      >
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='16'
                          height='16'
                          viewBox='0 0 16 16'
                          fill='none'
                        >
                          <path
                            d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M5.66602 3.31398L5.81268 2.44065C5.91935 1.80732 5.99935 1.33398 7.12602 1.33398H8.87268C9.99935 1.33398 10.086 1.83398 10.186 2.44732L10.3327 3.31398'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M6.88672 11H9.10672'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M6.33398 8.33398H9.66732'
                            stroke='#D93243'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </Button>{' '}
                    </div>
                  </div>
                ))}
                {/* add Coverages  */}
                <p
                  className='mt-5 flex cursor-pointer items-center gap-1'
                  onClick={() => setModalOpen(true)}
                >
                  <Plus size={16} className='text-small' />
                  <small className='text-paragraph font-medium'>Add coverage</small>
                </p>
              </div>
            </div>
          </div>

          {/* Excess  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Excess</h6>
            </div>
            {/* content  */}
            <div className='flex flex-col gap-5'>
              <div className='flex items-center justify-between gap-5'>
                <Select defaultValue='excess1' onValueChange={(value) => setSelectedExcess(value)}>
                  <SelectTrigger
                    customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                    className='text-paragraph !h-[45px] w-full !text-sm font-medium'
                  >
                    <SelectValue placeholder='Select Excess' />
                  </SelectTrigger>
                  <SelectContent className={'w-full'}>
                    <SelectItem value='excess1'>Excess 1</SelectItem>
                    <SelectItem value='excess2'>Excess 2</SelectItem>
                    <SelectItem value='excess3'>Excess 3</SelectItem>
                  </SelectContent>
                </Select>
                <span className='cursor-pointer'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                  >
                    <path
                      d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M5.66602 3.31398L5.81268 2.44065C5.91935 1.80732 5.99935 1.33398 7.12602 1.33398H8.87268C9.99935 1.33398 10.086 1.83398 10.186 2.44732L10.3327 3.31398'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M6.88672 11H9.10672'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M6.33398 8.33398H9.66732'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </div>
              <div className='flex items-center justify-between gap-5'>
                <Select defaultValue={excessData[selectedExcess][0]?.value}>
                  <SelectTrigger
                    customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                    className='text-paragraph !h-[45px] w-full !text-sm font-medium'
                  >
                    <SelectValue placeholder='Select Excess' />
                  </SelectTrigger>
                  <SelectContent className={'w-full'}>
                    {excessData[selectedExcess]?.map((item, index) => (
                      <SelectItem key={index} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <span className='cursor-pointer'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                  >
                    <path
                      d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M5.66602 3.31398L5.81268 2.44065C5.91935 1.80732 5.99935 1.33398 7.12602 1.33398H8.87268C9.99935 1.33398 10.086 1.83398 10.186 2.44732L10.3327 3.31398'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M6.88672 11H9.10672'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M6.33398 8.33398H9.66732'
                      stroke='#D93243'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Eligibility  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Eligibility </h6>
              <span
                className='text-primary inline-block cursor-pointer'
                onClick={() => setEligibilityModel(true)}
              >
                Edit
              </span>
            </div>
            {/* content  */}
            <h5 className='text-heading font-medium'>Private Car</h5>
          </div>

          {/* variants  */}
          <MoreFormSection />
        </div>
        {/* right side form input  */}
        <div className='w-full space-y-11 lg:w-[440px]'>
          {/* type  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Type</h6>
            </div>
            {/* content  */}
            <div>
              <RadioGroup className={'flex items-center gap-10'}>
                <div className='flex items-center gap-5'>
                  <RadioGroupItem
                    id='Single-item'
                    value='Single-item'
                    className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                  />
                  <Label
                    htmlFor='Single-item'
                    className='text-paragraph cursor-pointer text-base font-medium capitalize'
                  >
                    Single item
                  </Label>
                </div>
                <div className='flex items-center gap-5'>
                  <RadioGroupItem
                    id='package'
                    value='package'
                    className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                  />
                  <Label
                    htmlFor='package'
                    className='text-paragraph cursor-pointer text-base font-medium capitalize'
                  >
                    package
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          {/* markets  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Markets</h6>
            </div>
            {/* content  */}
            <div className='space-y-4'>
              <div className='flex items-center gap-5'>
                <Checkbox
                  id='international-usa-zambia'
                  className={'h-6.5 w-6.5'}
                  // iconClass={'text-primary bg-white dark:bg-gray-900 border-0 shadow-none ring-0'}
                />
                <Label
                  htmlFor='international-usa-zambia'
                  className='text-paragraph cursor-pointer text-sm font-medium capitalize'
                >
                  International, United and Zambia
                </Label>
              </div>
              <div className='flex items-center gap-5'>
                <Checkbox id='international' className={'h-6.5 w-6.5'} />
                <Label
                  htmlFor='international'
                  className='text-paragraph cursor-pointer text-sm font-medium capitalize'
                >
                  International
                </Label>
              </div>
            </div>
          </div>
          {/* Insights  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Insights</h6>
            </div>
            {/* content  */}
            <p className='text-small'>
              Insights will display when the product has had recent sales
            </p>
          </div>
          {/* Status  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Status</h6>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>Active</p>
              <Select defaultValue='active'>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                  className={'text-paragraph my-3 !h-[45px] w-full'}
                >
                  <div className='flex items-center gap-3'>
                    {/* <Checkbox checked={true} iconClass={'text-white'} /> */}
                    <SelectValue placeholder='active' />
                  </div>
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='active'>Active</SelectItem>
                  <SelectItem value='inactive'>Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
      {/* add coverage modal  */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        contentClassName={'w-full sm:!max-w-[640px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Select Coverage'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='relative'>
            <Search className='text-primary absolute top-2.5 left-4 h-4 w-4' />
            <Input
              type='text'
              placeholder='Search'
              className='mb-5 w-full rounded-md py-4.5 pr-9 pl-10'
            />
          </div>
          {[{}, {}, {}].map((item, index) => (
            <div
              key={index}
              className='dark:border-input mb-6 flex items-center gap-5 border-b border-[#BEBEBE] pb-3'
            >
              <Checkbox
                onClick={() =>
                  setCoverages((prev) => {
                    return [...prev, { id: `${index}`, name: `Lorem Ipsum is dummy text` }];
                  })
                }
              />
              <div>
                <Image
                  src={carImage}
                  alt={'car image'}
                  className='bg-primary/10 !w-16 rounded-md object-contain p-2 dark:bg-gray-900'
                />
              </div>
              <h4 className='text-heading font-bold'>Lorem Ipsum is dummy text</h4>
            </div>
          ))}
        </ModalBody>
        <ModalFooter className={'flex items-center justify-center gap-8'}>
          <Button className={'w-full sm:w-1/2'} onClick={() => setModalOpen(false)}>
            Add Coverage
          </Button>
          <Button variant={'ghost'} className={'w-full sm:w-1/2'}>
            Create Coverage
          </Button>
        </ModalFooter>
      </Modal>
      {/* add eligibility modal  */}
      <Modal
        isOpen={eligibilityModel}
        onClose={() => setEligibilityModel(false)}
        contentClassName={'w-full md:!max-w-[768px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Eligibility'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='mt-3 mb-8 flex items-center gap-10'>
            <p className='text-paragraph text-sm'>Vehicles must match</p>
            <RadioGroup className={'flex items-center gap-5'}>
              <div className='flex items-center gap-3'>
                <RadioGroupItem
                  id='new-condition'
                  value='new-condition'
                  className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                />
                <Label
                  htmlFor='new-condition'
                  className='text-paragraph cursor-pointer !text-sm capitalize'
                >
                  New Conditions
                </Label>
              </div>
              <div className='flex items-center gap-3'>
                <RadioGroupItem
                  id='any-condition'
                  value='any-condition'
                  className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                />
                <Label
                  htmlFor='any-condition'
                  className='text-paragraph cursor-pointer !text-sm capitalize'
                >
                  Any Conditions
                </Label>
              </div>
            </RadioGroup>
          </div>
          {[{}, {}, {}].map((item, index) => (
            <div className='mb-6 flex items-center gap-5' key={index}>
              <Select defaultValue='none' key={index} className={'mb-5'}>
                <SelectTrigger
                  className={
                    'dark:border-b-input max-w-32 min-w-32 !rounded-none border-0 border-b border-b-[#BEBEBE] shadow-none'
                  }
                >
                  <SelectValue placeholder='None' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='none'>None</SelectItem>
                  <SelectItem value='excess1'>Excess 1</SelectItem>
                  <SelectItem value='excess2'>Excess 2</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='none' key={index} className={'mb-5'}>
                <SelectTrigger
                  className={
                    'dark:border-b-input max-w-32 min-w-32 !rounded-none border-0 border-b border-b-[#BEBEBE] shadow-none'
                  }
                >
                  <SelectValue placeholder='None' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='none'>None</SelectItem>
                  <SelectItem value='excess1'>Excess 1</SelectItem>
                  <SelectItem value='excess2'>Excess 2</SelectItem>
                </SelectContent>
              </Select>
              <Input />
              <span className='cursor-pointer'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='16'
                  height='16'
                  viewBox='0 0 16 16'
                  fill='none'
                >
                  <path
                    d='M14 3.98763C11.78 3.76763 9.54667 3.6543 7.32 3.6543C6 3.6543 4.68 3.72096 3.36 3.8543L2 3.98763'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.66602 3.31398L5.81268 2.44065C5.91935 1.80732 5.99935 1.33398 7.12602 1.33398H8.87268C9.99935 1.33398 10.086 1.83398 10.186 2.44732L10.3327 3.31398'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M12.5669 6.09375L12.1336 12.8071C12.0603 13.8537 12.0003 14.6671 10.1403 14.6671H5.86026C4.00026 14.6671 3.94026 13.8537 3.86693 12.8071L3.43359 6.09375'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.88672 11H9.10672'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M6.33398 8.33398H9.66732'
                    stroke='#D93243'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
          ))}
        </ModalBody>
        <ModalFooter className={'justify-start'}>
          <Button onClick={() => setEligibilityModel(false)} className={'px-10'}>
            save
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

const excessData = {
  excess1: [
    {
      id: '1',
      label: 'Excess 1 Content 1',
      value: 'excess-1-content-1',
    },
    {
      id: '2',
      label: 'Excess 1 Content 2',
      value: 'excess-1-content-2',
    },
    {
      id: '3',
      label: 'Excess 1 Content 3',
      value: 'excess-1-content-3',
    },
    {
      id: '4',
      label: 'Excess 1 Content 4',
      value: 'excess-1-content-4',
    },
  ],
  excess2: [
    {
      id: '1',
      label: 'Excess 2 Content 1',
      value: 'excess-2-content-1',
    },
    {
      id: '2',
      label: 'Excess 2 Content 2',
      value: 'excess-2-content-2',
    },
    {
      id: '3',
      label: 'Excess 2 Content 3',
      value: 'excess-2-content-3',
    },
    {
      id: '4',
      label: 'Excess 2 Content 4',
      value: 'excess-2-content-4',
    },
  ],
  excess3: [
    {
      id: '1',
      label: 'Excess 3 Content 1',
      value: 'excess-3-content-1',
    },
    {
      id: '2',
      label: 'Excess 3 Content 2',
      value: 'excess-3-content-2',
    },
    {
      id: '3',
      label: 'Excess 3 Content 3',
      value: 'excess-3-content-3',
    },
    {
      id: '4',
      label: 'Excess 3 Content 4',
      value: 'excess-3-content-4',
    },
  ],
};
