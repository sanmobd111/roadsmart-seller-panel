'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { ChevronsUpDown, Minus, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function AddCoverageForm() {
  const router = useRouter();

  return (
    <div>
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
                defaultValue='Replacement of spark plugs, air filter, air con filter for petrol engines'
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
            {/* Policy  */}
            <div className='relative'>
              <Label
                htmlFor='policy'
                className='text-paragraph mb-3.5 !text-base font-medium capitalize'
              >
                Policy
              </Label>
              <Select defaultValue='motor-insurance'>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                  className='text-heading !h-[51px] w-full pl-3.5 !text-base font-bold'
                >
                  <div className='pl-3.5'>
                    <SelectValue placeholder='Motor Insurance' />
                  </div>
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='motor-insurance'>Motor Insurance</SelectItem>
                  <SelectItem value='change-of-details'>Change of Details</SelectItem>
                  <SelectItem value='change-of-ownership'>Change of Ownership</SelectItem>
                  <SelectItem value='change-of-vehicle'>Change of Vehicle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* category  */}
            <div className='relative'>
              <Label
                htmlFor='Category'
                className='text-paragraph mb-3.5 !text-base font-medium capitalize'
              >
                Category
              </Label>
              <Select defaultValue='mandatory'>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                  className='text-heading !h-[51px] w-full pl-3.5 !text-base font-bold'
                >
                  <div className='pl-3.5'>
                    <SelectValue placeholder='Mandatory' />
                  </div>
                </SelectTrigger>
                <SelectContent className={'w-full'}>
                  <SelectItem value='mandatory'>Mandatory</SelectItem>
                  <SelectItem value='change-of-details'>Change of Details</SelectItem>
                  <SelectItem value='change-of-ownership'>Change of Ownership</SelectItem>
                  <SelectItem value='change-of-vehicle'>Change of Vehicle</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Coverages Limit  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='mb-5 flex items-center justify-between pb-1.5'>
              <h6 className='text-heading text-2xl font-bold'>Coverages Limit </h6>
            </div>
            {/* content  */}
            <div className='w-full overflow-x-auto'>
              <div className='mx-auto min-w-[640px] overflow-x-auto sm:w-full'>
                {coveragesLimit.map((coverage, index) => (
                  <div key={index} className='mb-5 flex items-center justify-between gap-5'>
                    {/* limit  */}
                    <div className='w-2/7'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Limit</p>}
                      <Select defaultValue={coverage.limit[0].value}>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                          className='text-heading !h-[51px] min-w-fit !text-base font-bold sm:w-full'
                        >
                          <SelectValue placeholder='Limit' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          {coverage.limit.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* Unit  */}
                    <div className='w-3/7'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Units</p>}
                      <Select defaultValue={coverage.unit[0].value}>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                          className='text-heading !h-[51px] min-w-fit !text-base font-bold sm:w-full'
                        >
                          <SelectValue placeholder='Per person/event' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          {coverage.unit.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* Multiplier   */}
                    <div className='w-1/7'>
                      {index === 0 && <p className='text-small mb-1.5 text-sm'>Multiplier</p>}
                      <Select defaultValue={coverage.multiplier[0].value}>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                          className='text-paragraph !h-[51px] min-w-fit !text-sm font-medium sm:w-full'
                        >
                          <SelectValue placeholder='1.5' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          {coverage.multiplier.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* increment decrement button  */}
                    <div
                      className={cn('ml-4 flex w-1/7 items-center gap-2', index === 0 && 'mt-6')}
                    >
                      <Button variant={'outline'} size={'sm'} className={'h-6 w-6'}>
                        <Minus size={10} />
                      </Button>
                      <Button size={'sm'} className={'h-6 w-6'}>
                        <Plus size={10} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Excess  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <div className='mb-5 flex items-center justify-between pb-1.5'>
              <h6 className='text-heading text-2xl font-bold'>Excess</h6>
            </div>
            {/* content  */}
            <div className='w-full overflow-x-auto'>
              <div className='mx-auto min-w-[540px] overflow-x-auto sm:w-full'>
                {excessData.map((excess, index) => (
                  <div key={index} className='mb-5 flex items-center justify-between gap-5'>
                    {/* excess property  */}
                    <div className='w-2/7'>
                      <Select defaultValue={excess.property[0].value}>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                          className='text-paragraph !h-[51px] min-w-fit !text-sm font-medium sm:w-full'
                        >
                          <SelectValue placeholder='Limit' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          {excess.property.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* excess value  */}
                    <div className='w-4/7'>
                      <Select defaultValue={excess.value[0].value}>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                          className='text-paragraph !h-[51px] min-w-fit !text-sm font-medium sm:w-full'
                        >
                          <SelectValue placeholder='Per person/event' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          {excess.value.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* increment decrement button  */}
                    <div className={cn('ml-4 flex w-1/7 items-center gap-2')}>
                      <Button variant={'outline'} size={'sm'} className={'h-6 w-6'}>
                        <Minus size={10} />
                      </Button>
                      <Button size={'sm'} className={'h-6 w-6'}>
                        <Plus size={10} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Coverage Terms  */}
          <div className='createDiscountBoxShadow card-box w-full'>
            {/* head  */}
            <h6 className='text-heading text-2xl font-bold'>Coverage Terms</h6>
            <span className='mt-[10px] mb-[15px] block border-b-1 border-[#BEBEBE] dark:border-[#707070]'></span>
            {/* content  */}
            <div className='mt-5 w-full space-y-2.5 overflow-x-auto'>
              {coverageTerms.chooseValues.map((item, index) => (
                <p className='flex items-center gap-4' key={index}>
                  <span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='10'
                      height='10'
                      viewBox='0 0 14 14'
                      fill='none'
                    >
                      <circle cx='7' cy='7' r='7' fill='#CA2026' />
                    </svg>
                  </span>
                  <span className='text-small text-sm'>{item.label}</span>
                  <span className='text-small text-sm font-bold'>{item.value}</span>
                </p>
              ))}
              <div className='mx-auto mt-10 min-w-[640px] overflow-x-auto sm:w-full'>
                {coverageTerms.selectData.map((coverageTerm, index) => (
                  <div key={index} className='mb-5 flex items-center justify-between gap-5'>
                    {/* coverageTerm property  */}
                    <div className='w-2/7'>
                      <Select defaultValue={coverageTerm.property[0].value}>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                          className='text-paragraph !h-[51px] min-w-fit !text-sm font-medium sm:w-full'
                        >
                          <SelectValue placeholder='Limit' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          {coverageTerm.property.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* coverageTerm value  */}
                    <div className='w-4/7'>
                      <Select defaultValue={coverageTerm.value[0].value}>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown className='size-4 opacity-50' />}
                          className='text-paragraph !h-[51px] w-full !text-sm font-medium'
                        >
                          <SelectValue placeholder='Per person/event' />
                        </SelectTrigger>
                        <SelectContent className={'w-full'}>
                          {coverageTerm.value.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {/* increment decrement button  */}
                    <div className={cn('ml-4 flex w-1/7 items-center gap-2')}>
                      <Button variant={'outline'} size={'sm'} className={'h-6 w-6'}>
                        <Minus size={10} />
                      </Button>
                      <Button size={'sm'} className={'h-6 w-6'}>
                        <Plus size={10} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* save buttons  */}
          <div className='my-7 flex flex-wrap justify-end gap-4'>
            <Button className={'w-[125px]'} variant={'outline'} onClick={() => router.back()}>
              Back
            </Button>
            <Button className={'w-[125px]'}>Save</Button>
          </div>
        </div>
        {/* right side form input  */}
        <div className='w-full space-y-11 lg:w-[440px]'>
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
                    id='core'
                    value='core'
                    className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                  />
                  <Label
                    htmlFor='core'
                    className='text-paragraph cursor-pointer text-base font-medium capitalize'
                  >
                    Core
                  </Label>
                </div>
                <div className='flex items-center gap-5'>
                  <RadioGroupItem
                    id='add-on'
                    value='add-on'
                    className='text-primary h-4 w-4 border-[#BEBEBE] focus:ring-0'
                  />
                  <Label
                    htmlFor='add-on'
                    className='text-paragraph cursor-pointer text-base font-medium capitalize'
                  >
                    Add-On
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const coveragesLimit = [
  {
    limit: [
      { label: '100/1000', value: '100/1000' },
      { label: '200/2000', value: '200/2000' },
      { label: '300/3000', value: '300/3000' },
    ],
    unit: [
      { label: 'Per person/event', value: 'Per person/event' },
      { label: 'Per vehicle', value: 'Per vehicle' },
      { label: 'Per accident', value: 'Per accident' },
    ],
    multiplier: [
      { label: '1.5', value: '1.5' },
      { label: '2.0', value: '2.0' },
      { label: '2.5', value: '2.5' },
    ],
  },
  {
    limit: [
      { label: '100/1000', value: '100/1000' },
      { label: '200/2000', value: '200/2000' },
      { label: '300/3000', value: '300/3000' },
    ],
    unit: [
      { label: 'Per person/event', value: 'Per person/event' },
      { label: 'Per vehicle', value: 'Per vehicle' },
      { label: 'Per accident', value: 'Per accident' },
    ],
    multiplier: [
      { label: '1.5', value: '1.5' },
      { label: '2.0', value: '2.0' },
      { label: '2.5', value: '2.5' },
    ],
  },
];

const excessData = [
  {
    property: [
      { label: '10%/500 min', value: '10%/500 min' },
      { label: '20%/1000 min', value: '20%/1000 min' },
      { label: '30%/1500 min', value: '30%/1500 min' },
    ],
    value: [
      { label: 'Each and every claim', value: 'Each and every claim' },
      { label: 'Per event', value: 'Per event' },
      { label: 'Per vehicle', value: 'Per vehicle' },
    ],
  },
  {
    property: [
      { label: '20%', value: '20%' },
      { label: '30%', value: '30%' },
      { label: '40%', value: '40%' },
    ],
    value: [
      { label: 'Underage driver', value: 'Underage driver' },
      { label: 'Overseas driver', value: 'Overseas driver' },
      { label: 'Unlicensed driver', value: 'Unlicensed driver' },
    ],
  },
];

const coverageTerms = {
  chooseValues: [
    {
      label: 'Coverage Territory',
      value: 'Zambia',
    },
    {
      label: 'Coverage Period',
      value: 'Policy Period (12 months)',
    },
    {
      label: 'Insured Persons',
      value: 'Named insured',
    },
  ],
  selectData: [
    {
      property: [{ label: 'Coverage territory ', value: 'Coverage territory ' }],
      value: [
        { label: 'Zambia', value: 'Zambia' },
        { label: 'South Africa', value: 'South Africa' },
        { label: 'Botswana', value: 'Botswana' },
      ],
    },
    {
      property: [{ label: 'Coverage period  ', value: 'Coverage period  ' }],
      value: [
        { label: 'Policy period (12 months)', value: 'Policy period (12 months)' },
        { label: 'Policy period (6 months)', value: 'Policy period (6 months)' },
        { label: 'Policy period (3 months)', value: 'Policy period (3 months)' },
      ],
    },
    {
      property: [{ label: 'Insured Persons ', value: 'Insured Persons ' }],
      value: [
        { label: 'Named insured', value: 'Named insured' },
        { label: 'Family members', value: 'Family members' },
        { label: 'Business partners', value: 'Business partners' },
      ],
    },
  ],
};
