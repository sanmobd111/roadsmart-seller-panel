'use client';
import locationImg from '@/assets/icons/location.png';
import storeImg from '@/assets/icons/store.png';
import uploadIcon from '@/assets/icons/upload.svg';
import logo from '@/assets/logo.png';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker, TimePicker } from '@/components/ui/date-inputs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ChevronsUpDown, SquareArrowOutUpRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

export function SettingsContents() {
  const [profile, setProfile] = React.useState(false);
  const [currency, setCurrency] = React.useState(false);
  const [numberSystem, setNumberSystem] = React.useState(false);
  const [openingHours, setOpeningHours] = React.useState(false);
  const [brandAssets, setBrandAssets] = React.useState(false);
  const [transferStore, setTransferStore] = React.useState(false);
  const [vacationMode, setVacationMode] = React.useState(false);
  const [logoUploadModal, setLogoUploadModal] = React.useState(false);
  return (
    <>
      <div className='mt-8'>
        {/* store details  */}
        <div className='createDiscountBoxShadow card-box w-full'>
          {/* head  */}
          <div className='dark:border-input mb-5 flex items-center justify-between pb-2.5'>
            <h6 className='text-heading text-lg font-bold'>Store Details</h6>
          </div>
          {/* content  */}
          <div>
            <div className='flex justify-between gap-5'>
              <div
                className='flex cursor-pointer items-center gap-3'
                onClick={() => setProfile(true)}
              >
                <Image
                  src={storeImg}
                  width={100}
                  height={100}
                  alt='store image'
                  className='h-7 w-7 dark:invert'
                />
                <span className='text-paragraph font-bold'>My Store</span>
              </div>
              <Button size={'sm'} variant={'outline'} onClick={() => setTransferStore(true)}>
                Transferstore
              </Button>
            </div>
            <span className='dark:border-b-input my-8 block w-full border-b border-b-[#dddddd]'></span>
            <div className='flex items-center gap-3'>
              <Image
                src={locationImg}
                width={100}
                height={100}
                alt='store image'
                className='h-7 w-7 dark:invert'
              />
              <div className='grid'>
                <span className='text-paragraph font-bold'>Billing Address</span>
                <span className='text-small'>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* store default  */}
        <div className='createDiscountBoxShadow card-box mt-10 w-full'>
          {/* head  */}
          <div className='dark:border-input mb-5 flex items-center justify-between pb-2.5'>
            <h6 className='text-heading text-lg font-bold'>Store Default</h6>
          </div>
          {/* content  */}
          <div>
            {/* Currency Display  */}
            <div>
              <h4 className='text-small text-lg font-semibold'>Currency Display</h4>
              <div className='flex flex-wrap items-center justify-between gap-5'>
                <p className='text-small'>
                  Lorem Ipsum is simply dummy text of the printing and{' '}
                  <span className='text-red-500'>typesetting industry.</span>
                </p>
                <div className='flex items-center gap-3'>
                  <Select>
                    <SelectTrigger
                      customArrow={true}
                      className={
                        'bg-primary/5 cursor-pointer rounded-full border-none px-10 shadow-none'
                      }
                    >
                      <SelectValue placeholder='Zambian Kwacha (ZMW ZK)' />
                    </SelectTrigger>
                    <SelectContent align='end'>
                      <SelectItem value='Zambian-Kwacha-(ZMW-ZK)'>
                        Zambian Kwacha (ZMW ZK)
                      </SelectItem>
                      <SelectItem value='United-States-Dollar-(USD-$)'>
                        United States Dollar (USD $)
                      </SelectItem>
                      <SelectItem value='Euro-(EUR-€)'>Euro (EUR €)</SelectItem>
                      <SelectItem value='British-Pound-(GBP-£)'>British Pound (GBP £)</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className='cursor-pointer' onClick={() => setCurrency(true)}>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='31'
                      height='7'
                      viewBox='0 0 31 7'
                      fill='none'
                    >
                      <circle cx='3.5' cy='3.5' r='3.5' fill='#CA2026' />
                      <circle cx='15.5' cy='3.5' r='3.5' fill='#CA2026' />
                      <circle cx='27.5' cy='3.5' r='3.5' fill='#CA2026' />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
            {/* select 1 */}
            <div className='mt-10 flex flex-col items-center gap-10 md:flex-row'>
              <div className='w-full md:w-1/2'>
                <p className='text-small mb-3'>Lorem Ipsum</p>
                <Select>
                  <SelectTrigger
                    customArrow={<ChevronsUpDown className='h-4 w-4' />}
                    className={'!h-[51px] w-full pl-2 sm:pl-10'}
                  >
                    <SelectValue placeholder='Lorem Ipsum' />
                  </SelectTrigger>
                  <SelectContent align='end'>
                    <SelectItem value='Lorem-Ipsum1'>Lorem Ipsum</SelectItem>
                    <SelectItem value='Lorem-Ipsum2'>Lorem Ipsum</SelectItem>
                    <SelectItem value='Lorem-Ipsum3'>Lorem Ipsum</SelectItem>
                    <SelectItem value='Lorem-Ipsum4'>Lorem Ipsum</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className='w-full md:w-1/2'>
                <p className='text-small mb-3'>Lorem Ipsum</p>
                <Select>
                  <SelectTrigger
                    customArrow={<ChevronsUpDown className='h-4 w-4' />}
                    className={'!h-[51px] w-full pl-2 sm:pl-10'}
                  >
                    <SelectValue placeholder='Lorem Ipsum' />
                  </SelectTrigger>
                  <SelectContent align='end'>
                    <SelectItem value='Lorem-Ipsum1'>Lorem Ipsum</SelectItem>
                    <SelectItem value='Lorem-Ipsum2'>Lorem Ipsum</SelectItem>
                    <SelectItem value='Lorem-Ipsum3'>Lorem Ipsum</SelectItem>
                    <SelectItem value='Lorem-Ipsum4'>Lorem Ipsum</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {/* timezone  */}
            <div className='mt-10 w-full'>
              <p className='text-small mb-3'>Timezone</p>
              <Select>
                <SelectTrigger
                  customArrow={<ChevronsUpDown className='h-4 w-4' />}
                  className={'!h-[51px] w-full pl-2 sm:pl-10'}
                >
                  <SelectValue placeholder='(UTC-04:00)Georgetown, La Paz, Manaus, San Juan' />
                </SelectTrigger>
                <SelectContent align='end'>
                  <SelectItem value='(UTC-04:00)Georgetown,-La-Paz,-Manaus,-San-Juan1'>
                    (UTC-04:00)Georgetown, La Paz, Manaus, San Juan
                  </SelectItem>
                  <SelectItem value='(UTC-04:00)Georgetown,-La-Paz,-Manaus,-San-Juan2'>
                    (UTC-04:30)Georgetown, La Paz, Manaus, San Juan
                  </SelectItem>
                  <SelectItem value='(UTC-04:00)Georgetown,-La-Paz,-Manaus,-San-Juan3'>
                    (UTC-05:00)Georgetown, La Paz, Manaus, San Juan
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* fao text  */}
            <p className='text-small mt-5'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>{' '}
            <p className='text-small mt-8'>
              Lorem Ipsum is simply dummy text of the printing and{' '}
              <span className='text-red-500'>typesetting industry.</span>
            </p>
          </div>
        </div>
        {/* opening hours  */}
        <div className='createDiscountBoxShadow card-box mt-10 flex w-full flex-wrap justify-between'>
          <div className='dark:border-input mb-5 flex flex-col justify-between gap-4 pb-2.5'>
            <h6 className='text-heading text-lg font-bold'>Opening Hours</h6>
            <p className='text-small'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          <Button
            className='bg-primary/5 text-heading hover:bg-primary/5 hover:text-heading px-10'
            onClick={() => setOpeningHours(true)}
          >
            Manage
          </Button>
        </div>
        {/* Numbering System  */}
        <div className='createDiscountBoxShadow card-box mt-10 flex w-full flex-wrap justify-between'>
          <div className='dark:border-input mb-5 flex flex-col justify-between gap-4 pb-2.5'>
            <h6 className='text-heading text-lg font-bold'>Numbering System</h6>
            <p className='text-small'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          <Button
            className='bg-primary/5 text-heading hover:bg-primary/5 hover:text-heading px-10'
            onClick={() => setNumberSystem(true)}
          >
            Manage
          </Button>
        </div>
        {/* Order Processing */}
        <div className='createDiscountBoxShadow card-box mt-10 flex w-full flex-col justify-between'>
          {/* head  */}
          <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
            <h6 className='text-heading text-lg font-bold'>Order Processing</h6>
          </div>
          {/* content  */}
          <div>
            <div>
              {[{}, {}, {}, {}, {}].map((_, index) => (
                <RadioGroup
                  defaultValue={index}
                  className={'mb-4 flex items-center gap-3'}
                  key={index}
                >
                  <RadioGroupItem value={index} id={index} />
                  <Label htmlFor={index} className={'!text-small'}>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </Label>
                </RadioGroup>
              ))}
            </div>
            <p className={'text-small'}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <div className={'my-4 flex items-center gap-3'}>
              <Checkbox id='checkbox-1' defaultChecked />
              <Label htmlFor={'checkbox-1'} className={'!text-small'}>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </Label>
            </div>
            <p className={'text-small sm:pl-8'}>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
        </div>
        {/* Numbering System  */}
        <div className='createDiscountBoxShadow card-box mt-10 flex w-full flex-wrap justify-between'>
          <div className='dark:border-input mb-5 flex flex-col justify-between gap-4 pb-2.5'>
            <h6 className='text-heading text-lg font-bold'>Numbering System</h6>
            <p className='text-small'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          <Button className='bg-primary/5 text-heading hover:bg-primary/5 hover:text-heading px-10'>
            Manage
          </Button>
        </div>
        {/* Numbering System  */}
        <div className='createDiscountBoxShadow card-box mt-10 flex w-full flex-wrap justify-between'>
          <div className='dark:border-input mb-5 flex flex-col justify-between gap-4 pb-2.5'>
            <h6 className='text-heading text-lg font-bold'>Numbering System</h6>
            <p className='text-small'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          <Button className='bg-primary/5 text-heading hover:bg-primary/5 hover:text-heading px-10'>
            Manage
          </Button>
        </div>
        <Button className={'mt-12 px-16'}>Save</Button>
      </div>
      {/* edit profile modal  */}
      <Modal
        isOpen={profile}
        onClose={() => setProfile(false)}
        contentClassName='w-full lg:!max-w-[921px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Edit Profile'
          className='border-border/50 border-b p-12 py-6 text-base font-semibold dark:bg-gray-900'
        />

        <ModalBody className={'space-y-6 p-12 pt-5'}>
          <p className='text-small'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <div>
            <Label htmlFor='storename' className={'mb-3 !text-sm'}>
              Store Name
            </Label>
            <Input
              id='storename'
              className='text-paragraph mt-1.5 h-[40px] w-full rounded-lg pl-10 font-medium shadow-none'
              defaultValue={'Lorem Ipsum'}
            />
          </div>
          <div>
            <Label htmlFor='aboutname' className={'mb-3 !text-sm'}>
              About Store
            </Label>
            <Input
              id='aboutname'
              className='text-paragraph mt-1.5 h-[40px] w-full rounded-lg pl-10 font-medium shadow-none'
              defaultValue={'Lorem Ipsum'}
            />
          </div>
          <div>
            <h4
              className='text-heading flex cursor-pointer items-center gap-2 text-lg font-bold'
              onClick={() => {
                setProfile(false);
                setBrandAssets(true);
              }}
            >
              <span>Brand Assets</span>
              <SquareArrowOutUpRight size={20} />
            </h4>
            <p className='text-small mb-10'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          <div>
            <Button className={'mr-5 w-40'}>Save</Button>
            <Button variant={'outline'} className={'w-40'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* currency modal  */}
      <Modal
        isOpen={currency}
        onClose={() => setCurrency(false)}
        contentClassName='w-full lg:!max-w-[921px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Change Store Currency'
          className='border-border/50 border-b p-12 py-6 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className={'p-12 pt-5'}>
          <div className='mb-6'>
            <Label htmlFor='currency' className={'mb-3 !text-sm'}>
              Lorem Ipsum
            </Label>
            <Select defaultValue='US-Dollar-(USD-$)'>
              <SelectTrigger
                customArrow={<ChevronsUpDown className='h-4 w-4' />}
                className={'!h-[51px] w-full pl-2 font-medium sm:pl-10'}
              >
                <SelectValue placeholder='US Dollar (USD $)' />
              </SelectTrigger>
              <SelectContent align='end'>
                <SelectItem value='US-Dollar-(USD-$)'>US Dollar (USD $)</SelectItem>
                <SelectItem value='Euro-(EUR-€)'>Euro (EUR €)</SelectItem>
                <SelectItem value='British-Pound-(GBP-£)'>British Pound (GBP £)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <p className='text-small bg-primary/10 mb-4 rounded-xl p-6'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>

          <div>
            <h5 className='text-heading text-lg font-bold'>Reason For Changing</h5>
            <div className='my-4 mb-8'>
              {[{}, {}, {}, {}, {}].map((_, index) => (
                <RadioGroup
                  defaultValue={index}
                  className={'mb-4 flex items-center gap-3'}
                  key={index}
                >
                  <RadioGroupItem value={index} id={index} />
                  <Label htmlFor={index} className={'!text-small'}>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </Label>
                </RadioGroup>
              ))}
            </div>
          </div>

          <div>
            <Button className={'mr-5 w-40'}>Save</Button>
            <Button variant={'outline'} className={'w-40'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* currency modal  */}
      <Modal
        isOpen={numberSystem}
        onClose={() => setNumberSystem(false)}
        contentClassName='w-full lg:!max-w-[921px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Numbering'
          className='border-border/50 border-b p-12 py-6 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className={'p-12 pt-5'}>
          <div>
            {[{ title: 'Order Id' }, {}, {}, {}, { title: 'Claim Id' }].map((item, index) => (
              <div key={index}>
                <h6 className='text-lg font-semibold'>{item.title || 'Policy Id'}</h6>
                <p className='text-small'>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </p>
                <div className='my-5 flex items-center gap-5'>
                  <div className='w-full sm:w-1/2'>
                    <Label htmlFor='lorem' className={'mb-3 !text-sm'}>
                      Lorem
                    </Label>
                    <Input
                      id='lorem'
                      className='text-paragraph mt-1.5 h-[40px] w-full rounded-lg pl-10 font-medium shadow-none'
                      defaultValue={'Lorem Ipsum'}
                    />
                  </div>
                  <div className='relative w-full sm:w-1/2'>
                    <Label htmlFor='lorem' className={'mb-3 !text-sm'}>
                      Lorem
                    </Label>
                    <Input
                      id='lorem'
                      className='text-paragraph mt-1.5 h-[40px] w-full rounded-lg pl-10 font-medium shadow-none'
                      defaultValue={'Lorem Ipsum'}
                    />
                    {!item.title && (
                      <span className='absolute top-9 left-3 cursor-pointer'>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='21'
                          height='21'
                          viewBox='0 0 21 21'
                          fill='none'
                        >
                          <path
                            d='M7.11719 12.2981C7.11719 13.4806 8.02469 14.434 9.15219 14.434H11.453C12.4339 14.434 13.2314 13.5998 13.2314 12.5731C13.2314 11.4548 12.7455 11.0606 12.0214 10.804L8.32719 9.52063C7.60302 9.26396 7.11719 8.86979 7.11719 7.75146C7.11719 6.72479 7.91469 5.89062 8.89552 5.89062H11.1964C12.3239 5.89062 13.2314 6.84396 13.2314 8.02646'
                            stroke='#CA2026'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M10.168 4.66406V15.6641'
                            stroke='#CA2026'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M10.1667 19.3333C15.2293 19.3333 19.3333 15.2293 19.3333 10.1667C19.3333 5.10406 15.2293 1 10.1667 1C5.10406 1 1 5.10406 1 10.1667C1 15.2293 5.10406 19.3333 10.1667 19.3333Z'
                            stroke='#CA2026'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </span>
                    )}
                  </div>
                </div>
                <p className='text-small mb-8'>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </p>
              </div>
            ))}
          </div>

          <div>
            <Button className={'mr-5 w-40'}>Save</Button>
            <Button variant={'outline'} className={'w-40'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* Store Operating hours */}
      <Modal
        isOpen={openingHours}
        onClose={() => setOpeningHours(false)}
        contentClassName='w-full md:!max-w-[768px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Store Operating hours'
          className='border-border/50 border-b p-12 py-6 text-lg font-semibold dark:bg-gray-900'
        />

        <ModalBody className={'p-12 pt-5'}>
          <div>
            <p className='text-small'>Mark store opening and closing hours</p>
            <div className='my-6 mb-4 flex flex-col justify-between gap-5 md:flex-row md:items-end'>
              <div className='w-full'>
                <Label className={'text-paragraph mb-2.5'}>Opens At</Label>
                <TimePicker placeholder='Select a time' buttonClassName={'w-full'} />
              </div>
              <span className='text-paragraph hidden font-medium md:block'>to</span>
              <div className='w-full'>
                <Label className={'text-paragraph mb-2.5'}>Closes at</Label>
                <TimePicker placeholder='Select a time' buttonClassName={'w-full'} />
              </div>
            </div>
            <p className='text-small mb-5'>+Add time slots</p>

            <div>
              <h4 className='text-heading text-lg font-bold'>Mark open days</h4>
              <p className='text-small'>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
              <div className='my-5 grid grid-cols-2 gap-4'>
                {[{}, {}, {}, {}, {}, {}, {}].map((_, index) => (
                  <div key={index} className='flex items-center gap-4'>
                    <Checkbox id={index} />
                    <Label htmlFor={index}>Lorem Ipsum</Label>
                  </div>
                ))}
              </div>
              <div>
                <h4
                  className='text-heading flex cursor-pointer items-center gap-2 text-lg font-bold'
                  onClick={() => {
                    setOpeningHours(false);
                    setVacationMode(true);
                  }}
                >
                  <span>Vacation mode</span>
                  <SquareArrowOutUpRight size={20} />
                </h4>
                <p className='text-small mb-10'>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </p>
              </div>
            </div>
          </div>

          <div>
            <Button className={'mr-5 w-40'}>Save</Button>
            <Button variant={'outline'} className={'w-40'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* Brand Assets */}
      <Modal
        isOpen={brandAssets}
        onClose={() => {
          setBrandAssets(false);
          setProfile(true);
        }}
        contentClassName='w-full lg:!max-w-[921px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Brand'
          className='border-border/50 border-b p-12 py-6 text-base font-semibold dark:bg-gray-900'
        />

        <ModalBody className={'p-12 pt-5'}>
          <div className='bg-primary/5 relative h-[290px] w-full rounded-lg'>
            <div
              className='absolute -bottom-20 left-16 h-40 w-40 cursor-pointer rounded-full bg-[#fce6e6]'
              onClick={() => {
                setBrandAssets(false);
                setLogoUploadModal(true);
              }}
            ></div>
          </div>

          <div className='mt-32 mb-16 space-y-10'>
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              <div className='mb-8 flex justify-between gap-5'>
                <div>
                  <h3 className='text-heading text-lg font-bold'>Logo</h3>
                  <p className='text-small text-sm'>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='15'
                    height='15'
                    viewBox='0 0 15 15'
                    fill='none'
                  >
                    <path
                      d='M7.5293 0C3.40986 0 0 3.35127 0 7.4707C0 11.5901 3.40986 15 7.5293 15C11.6487 15 15 11.5901 15 7.4707C15 3.35127 11.6487 0 7.5293 0ZM11.4844 8.34961H8.4082V11.4844C8.4082 11.9689 8.01357 12.3633 7.5293 12.3633C7.04473 12.3633 6.65039 11.9689 6.65039 11.4844V8.34961H3.51562C3.03105 8.34961 2.63672 7.95527 2.63672 7.4707C2.63672 6.98613 3.03105 6.5918 3.51562 6.5918H6.65039V3.51562C6.65039 3.03105 7.04473 2.63672 7.5293 2.63672C8.01357 2.63672 8.4082 3.03105 8.4082 3.51562V6.5918H11.4844C11.9687 6.5918 12.3633 6.98613 12.3633 7.4707C12.3633 7.95527 11.9687 8.34961 11.4844 8.34961Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>
              </div>
              <div className='flex gap-6'>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='53'
                    height='41'
                    viewBox='0 0 53 41'
                    fill='none'
                  >
                    <path
                      d='M49.3674 0H3.347C1.49865 0 0 1.49855 0 3.3469V37.6532C0 39.5014 1.49865 41 3.347 41H49.3674C51.2159 41 52.7145 39.5014 52.7145 37.6531V3.3469C52.7145 1.49855 51.216 0 49.3674 0ZM49.3674 3.3469V27.6884L42.7714 21.6915C41.78 20.7903 40.2554 20.8263 39.3082 21.7744L32.6326 28.4489L19.4701 12.7267C18.4751 11.5385 16.6527 11.5268 15.6428 12.7007L3.347 26.9906V3.3469H49.3674ZM35.143 12.1326C35.143 9.59061 37.2029 7.53056 39.7449 7.53056C42.287 7.53056 44.347 9.59061 44.347 12.1326C44.347 14.6747 42.2871 16.7346 39.7449 16.7346C37.203 16.7347 35.143 14.6747 35.143 12.1326Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>
                <div>
                  <h3 className='text-heading font-bold'>Logo</h3>
                  <p className='text-small text-sm'>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              <div className='mb-8 flex justify-between gap-5'>
                <div>
                  <h3 className='text-heading text-lg font-bold'>Cover Image</h3>
                  <p className='text-small text-sm'>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='15'
                    height='15'
                    viewBox='0 0 15 15'
                    fill='none'
                  >
                    <path
                      d='M7.5293 0C3.40986 0 0 3.35127 0 7.4707C0 11.5901 3.40986 15 7.5293 15C11.6487 15 15 11.5901 15 7.4707C15 3.35127 11.6487 0 7.5293 0ZM11.4844 8.34961H8.4082V11.4844C8.4082 11.9689 8.01357 12.3633 7.5293 12.3633C7.04473 12.3633 6.65039 11.9689 6.65039 11.4844V8.34961H3.51562C3.03105 8.34961 2.63672 7.95527 2.63672 7.4707C2.63672 6.98613 3.03105 6.5918 3.51562 6.5918H6.65039V3.51562C6.65039 3.03105 7.04473 2.63672 7.5293 2.63672C8.01357 2.63672 8.4082 3.03105 8.4082 3.51562V6.5918H11.4844C11.9687 6.5918 12.3633 6.98613 12.3633 7.4707C12.3633 7.95527 11.9687 8.34961 11.4844 8.34961Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>
              </div>
              <div className='flex gap-6'>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='53'
                    height='41'
                    viewBox='0 0 53 41'
                    fill='none'
                  >
                    <path
                      d='M49.3674 0H3.347C1.49865 0 0 1.49855 0 3.3469V37.6532C0 39.5014 1.49865 41 3.347 41H49.3674C51.2159 41 52.7145 39.5014 52.7145 37.6531V3.3469C52.7145 1.49855 51.216 0 49.3674 0ZM49.3674 3.3469V27.6884L42.7714 21.6915C41.78 20.7903 40.2554 20.8263 39.3082 21.7744L32.6326 28.4489L19.4701 12.7267C18.4751 11.5385 16.6527 11.5268 15.6428 12.7007L3.347 26.9906V3.3469H49.3674ZM35.143 12.1326C35.143 9.59061 37.2029 7.53056 39.7449 7.53056C42.287 7.53056 44.347 9.59061 44.347 12.1326C44.347 14.6747 42.2871 16.7346 39.7449 16.7346C37.203 16.7347 35.143 14.6747 35.143 12.1326Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>
                <div>
                  <h3 className='text-heading font-bold'>Logo</h3>
                  <p className='text-small text-sm'>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>
            <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
              <div className='mb-8 flex justify-between gap-5'>
                <div>
                  <h3 className='text-heading text-lg font-bold'>Short Description</h3>
                  <p className='text-small text-sm'>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='15'
                    height='15'
                    viewBox='0 0 15 15'
                    fill='none'
                  >
                    <path
                      d='M7.5293 0C3.40986 0 0 3.35127 0 7.4707C0 11.5901 3.40986 15 7.5293 15C11.6487 15 15 11.5901 15 7.4707C15 3.35127 11.6487 0 7.5293 0ZM11.4844 8.34961H8.4082V11.4844C8.4082 11.9689 8.01357 12.3633 7.5293 12.3633C7.04473 12.3633 6.65039 11.9689 6.65039 11.4844V8.34961H3.51562C3.03105 8.34961 2.63672 7.95527 2.63672 7.4707C2.63672 6.98613 3.03105 6.5918 3.51562 6.5918H6.65039V3.51562C6.65039 3.03105 7.04473 2.63672 7.5293 2.63672C8.01357 2.63672 8.4082 3.03105 8.4082 3.51562V6.5918H11.4844C11.9687 6.5918 12.3633 6.98613 12.3633 7.4707C12.3633 7.95527 11.9687 8.34961 11.4844 8.34961Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>
              </div>
              <div className='flex items-center gap-6'>
                <span>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='32'
                    height='41'
                    viewBox='0 0 32 41'
                    fill='none'
                  >
                    <path
                      d='M29.853 8.50974L22.1316 1.20486C21.3103 0.427857 20.2353 0 19.1048 0H4.4043C1.97577 0 0 1.97577 0 4.4043V36.5957C0 39.0242 1.97577 41 4.4043 41H26.8262C29.2547 41 31.2305 39.0242 31.2305 36.5957V11.7092C31.2305 10.5041 30.7284 9.33791 29.853 8.50974ZM27.5197 9.60938H21.541C21.3202 9.60938 21.1406 9.42976 21.1406 9.20898V3.57437L27.5197 9.60938ZM26.8262 38.5977H4.4043C3.30042 38.5977 2.40234 37.6996 2.40234 36.5957V4.4043C2.40234 3.30042 3.30042 2.40234 4.4043 2.40234H18.7383V9.20898C18.7383 10.7544 19.9956 12.0117 21.541 12.0117H28.8281V36.5957C28.8281 37.6996 27.93 38.5977 26.8262 38.5977Z'
                      fill='#CA2026'
                    />
                    <path
                      d='M24.1836 16.0156H6.56641C5.90304 16.0156 5.36523 16.5534 5.36523 17.2168C5.36523 17.8802 5.90304 18.418 6.56641 18.418H24.1836C24.847 18.418 25.3848 17.8802 25.3848 17.2168C25.3848 16.5534 24.847 16.0156 24.1836 16.0156Z'
                      fill='#CA2026'
                    />
                    <path
                      d='M24.1836 22.4219H6.56641C5.90304 22.4219 5.36523 22.9597 5.36523 23.623C5.36523 24.2864 5.90304 24.8242 6.56641 24.8242H24.1836C24.847 24.8242 25.3848 24.2864 25.3848 23.623C25.3848 22.9597 24.847 22.4219 24.1836 22.4219Z'
                      fill='#CA2026'
                    />
                    <path
                      d='M12.3897 28.8281H6.56641C5.90304 28.8281 5.36523 29.3659 5.36523 30.0293C5.36523 30.6927 5.90304 31.2305 6.56641 31.2305H12.3897C13.0531 31.2305 13.5909 30.6927 13.5909 30.0293C13.5909 29.3659 13.0531 28.8281 12.3897 28.8281Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>
                <div>
                  <p className='text-small text-sm'>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='flex items-center gap-2'>
            <Button className={'sm:w-40'}>Save</Button>
            <Button className={'sm:w-40'} variant={'outline'}>
              Cancel
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* Transfer Store */}
      <Modal
        isOpen={transferStore}
        onClose={() => setTransferStore(false)}
        contentClassName='w-full lg:!max-w-[921px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Group or transfer store'
          className='border-border/50 border-b p-12 py-6 text-xl font-semibold dark:bg-gray-900'
        />

        <ModalBody className={'p-12 pt-5'}>
          <p className='text-small mb-4'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 
          </p>
          <p className='text-small mb-4'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>

          <div className='my-6'>
            <Label htmlFor='email' className={'mb-3 !text-sm'}>
              Email Address
            </Label>
            <Input
              id='email'
              className='text-paragraph mt-1.5 h-[40px] w-full rounded-lg pl-10 font-medium shadow-none'
            />
          </div>

          <div className='mt-10'>
            <Button className={'mr-5 w-40'}>Save</Button>
            <Button variant={'outline'} className={'w-40'}>
              Discard
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* Vacation Mode */}
      <Modal
        isOpen={vacationMode}
        onClose={() => {
          setOpeningHours(true);
          setVacationMode(false);
        }}
        contentClassName='w-full lg:!max-w-[921px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Vacation Mode'
          className='border-border/50 border-b p-12 py-6 text-xl font-semibold dark:bg-gray-900'
        />

        <ModalBody className={'p-12 pt-5'}>
          <p className='text-small mb-4'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 
          </p>
          <p className='text-small mb-4'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>

          <div className='my-6 flex items-center gap-7'>
            <div className='w-full lg:w-1/2'>
              <Label htmlFor='vacationStart' className={'mb-1 !text-sm'}>
                Vacation Start
              </Label>
              <DatePicker
                initialDate={new Date()}
                buttonClassName='text-paragraph mt-1.5 h-[40px] w-full rounded-lg pl-10 font-medium shadow-none'
                iconClassName={'text-primary opacity-100'}
              />
            </div>
            <div className='w-full lg:w-1/2'>
              <Label htmlFor='vacationEnd' className={'mb-1 !text-sm'}>
                Vacation End
              </Label>
              <DatePicker
                initialDate={new Date()}
                buttonClassName='text-paragraph mt-1.5 h-[40px] w-full rounded-lg pl-10 font-medium shadow-none'
                iconClassName={'text-primary opacity-100'}
              />
            </div>
          </div>

          <div className='my-6'>
            <Label htmlFor='vacationNote' className={'mb-3 !text-sm'}>
              Vacation note
            </Label>
            <Textarea
              id='vacationNote'
              className='text-paragraph mt-1.5 h-[200px] w-full rounded-lg pl-10 font-medium shadow-none'
            />
          </div>

          <div className='mt-10'>
            <Button className={'mr-5 w-40'}>Save</Button>
            <Button variant={'outline'} className={'w-40'}>
              Discard
            </Button>
          </div>
        </ModalBody>
      </Modal>
      {/* logo upload Modal */}
      <Modal
        isOpen={logoUploadModal}
        onClose={() => {
          setLogoUploadModal(false);
          setBrandAssets(true);
        }}
        contentClassName='w-full lg:!max-w-[921px]'
        primaryCloseButton
      >
        <ModalHeader
          title='Select Image'
          className='border-border/50 border-b p-12 py-6 text-xl font-semibold dark:bg-gray-900'
        />

        <ModalBody className={'p-12 pt-5'}>
          {/* top search and filter options  */}
          <div className='flex flex-wrap items-center gap-y-3'>
            <div className='relative flex-1'>
              <Input
                placeholder='Search Image'
                className={'text-small h-[45px] w-full min-w-40 pl-10 text-sm'}
              />
              <span className='absolute top-3.5 left-3'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='17'
                  height='16'
                  viewBox='0 0 17 16'
                  fill='none'
                >
                  <path
                    d='M15.8351 13.763L12.1062 10.0338C12.7397 9.02518 13.1074 7.83301 13.1074 6.55359C13.1074 2.93393 10.1731 0 6.55359 0C2.93407 0 0 2.93393 0 6.55359C0 10.1734 2.93393 13.107 6.55359 13.107C7.94593 13.107 9.23559 12.6717 10.2968 11.9321L13.9813 15.6169C14.2373 15.8726 14.573 16 14.9082 16C15.2438 16 15.579 15.8726 15.8355 15.6169C16.3471 15.1047 16.3471 14.275 15.8351 13.763ZM6.55359 10.9838C4.10712 10.9838 2.12368 9.00046 2.12368 6.55386C2.12368 4.10726 4.10712 2.12381 6.55359 2.12381C9.00019 2.12381 10.9835 4.10726 10.9835 6.55386C10.9835 9.00046 9.00019 10.9838 6.55359 10.9838Z'
                    fill='#CA2026'
                  />
                </svg>
              </span>
            </div>
            <Select>
              <SelectTrigger className={'text-small border-0 text-sm shadow-none'}>
                <SelectValue placeholder='File size' />
              </SelectTrigger>
              <SelectContent align='end'>
                <SelectItem value='1mb'>1 MB</SelectItem>
                <SelectItem value='2mb'>2 MB</SelectItem>
                <SelectItem value='3mb'>3 MB</SelectItem>
                <SelectItem value='4mb'>4 MB</SelectItem>
                <SelectItem value='5mb'>5 MB</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className={'text-small border-0 text-sm shadow-none'}>
                <SelectValue placeholder='Used in' />
              </SelectTrigger>
              <SelectContent align='end'>
                <SelectItem value='logo'>Logo</SelectItem>
                <SelectItem value='coverImage'>Cover Image</SelectItem>
                <SelectItem value='shortDescription'>Short Description</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {/* upload image section  */}
          <Input type={'file'} id='brandfiles' hidden />
          <div className='border-primary bg-primary/5 mt-8 rounded-lg border-2 border-dashed px-6 py-10'>
            <Label
              htmlFor='brandfiles'
              className='mx-auto flex max-w-sm flex-col items-center justify-center gap-5'
            >
              <div className='min-h-10 min-w-10'>
                <Image src={uploadIcon} alt='upload' className='h-10 w-10 object-contain' />
              </div>
              <div>
                <p className='text-paragraph text-center text-sm'>
                  Drag and drop or <span className='text-primary'>browse</span> to choose file{' '}
                  <br />
                  <span className='text-primary underline underline-offset-2'>Add From URL</span>
                </p>
              </div>
            </Label>
          </div>
          {/* image grid section  */}
          <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
            {[{}, {}].map((_, index) => (
              <div className='border-border/50 relative flex h-32 items-center justify-center rounded-lg border-2 p-3'>
                <Image src={logo} width={200} height={200} alt='brand files' />
                <Checkbox className={'absolute top-1.5 left-1.5'} />
              </div>
            ))}
          </div>
          <div className='mt-10 flex items-center gap-2'>
            <Button
              className={'sm:w-40'}
              onClick={() => {
                setLogoUploadModal(false);
                setBrandAssets(true);
              }}
            >
              Save
            </Button>
            <Button
              className={'sm:w-40'}
              variant={'outline'}
              onClick={() => setLogoUploadModal(false)}
            >
              Discard
            </Button>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
}
