'use client';
import carImage from '@/assets/images/carImage.svg';
import redCar from '@/assets/images/redcar.svg';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DatePicker } from '@/components/ui/date-inputs';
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
import { Switch } from '@/components/ui/switch';
import { Check, ChevronLeft, ChevronRight, ChevronsUpDown, Plus, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export function CreatePolicyForm() {
  const [selectVehicleModal, setSelectVehicleModal] = React.useState(false);
  const [selectVehicleModal2, setSelectVehicleModal2] = React.useState(false);
  const [selectDriversModal2, setSelectDriversModal2] = React.useState(false);
  const [addVehicleModal, setAddVehicleModal] = React.useState(false);
  const [addVehicleModal2, setAddVehicleModal2] = React.useState(false);
  const [selectDriverModal, setSelectDriverModal] = React.useState(false);
  const [addDriverModal2, setAddDriverModal2] = React.useState(false);
  const [addDriverModal, setAddDriverModal] = React.useState(false);
  const [addVehicleStep, setAddVehicleStep] = React.useState(1);
  const [addDriverStep, setAddDriverStep] = React.useState(1);
  const [vehicles, setVehicles] = React.useState([]);
  const [drivers, setDrivers] = React.useState([]);
  return (
    <div>
      {/* from  */}
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-heading text-xl font-bold'>Create Policy</h1>
        <div className='flex gap-3'>
          <Button variant='outline'>Back</Button>
          <Button asChild>
            <Link href='/dashboard/policies/1004'>Save</Link>
          </Button>
        </div>
      </div>
      <div className='mt-10 flex flex-col gap-11 xl:flex-row'>
        {/* left side  */}
        <div className='createDiscountBoxShadow card-box flex-1 space-y-11'>
          <h1 className='text-heading font-bold'>Policy Overview</h1>
          {/* inputs  */}
          <div className='space-y-5'>
            <div className='relative w-full'>
              <Label htmlFor='policy' className={'text-small mb-2 !text-sm'}>
                Policy
              </Label>
              <Select id='policy' defaultValue='Majorie Brown'>
                <SelectTrigger
                  className='text-heading !h-[45px] w-full font-medium'
                  customArrow={<ChevronsUpDown />}
                >
                  <div className='flex items-center gap-2'>
                    <span>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='18'
                        height='21'
                        viewBox='0 0 18 21'
                        fill='none'
                      >
                        <path
                          d='M16.5833 5.62V14.7133C16.5833 16.1067 16.455 17.0967 16.125 17.8025C16.125 17.8117 16.1158 17.83 16.1066 17.8392C15.905 18.0958 15.6392 18.2242 15.3275 18.2242C14.8417 18.2242 14.255 17.9033 13.6225 17.225C12.8709 16.4183 11.7158 16.4825 11.0558 17.3625L10.13 18.5908C9.76335 19.0858 9.2775 19.3333 8.79167 19.3333C8.30583 19.3333 7.81998 19.0858 7.45331 18.5908L6.51835 17.3533C5.86752 16.4825 4.72166 16.4183 3.96999 17.2158L3.96082 17.225C2.92498 18.3342 2.00835 18.4992 1.47668 17.8392C1.46752 17.83 1.45833 17.8117 1.45833 17.8025C1.12833 17.0967 1 16.1067 1 14.7133V5.62C1 4.22667 1.12833 3.23666 1.45833 2.53083C1.45833 2.52166 1.45835 2.5125 1.47668 2.50333C1.99918 1.83417 2.92498 1.99917 3.96082 3.10833L3.96999 3.1175C4.72166 3.915 5.86752 3.85083 6.51835 2.98L7.45331 1.7425C7.81998 1.2475 8.30583 1 8.79167 1C9.2775 1 9.76335 1.2475 10.13 1.7425L11.0558 2.97083C11.7158 3.85083 12.8709 3.915 13.6225 3.10833C14.255 2.43 14.8417 2.10917 15.3275 2.10917C15.6392 2.10917 15.905 2.24667 16.1066 2.50333C16.125 2.5125 16.125 2.52166 16.125 2.53083C16.455 3.23666 16.5833 4.22667 16.5833 5.62Z'
                          stroke='#CA2026'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M5.58398 8.5625H12.9173'
                          stroke='#CA2026'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M5.58398 11.7656H11.084'
                          stroke='#CA2026'
                          strokeWidth='1.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                    </span>
                    <SelectValue placeholder='Select a policy' />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='Majorie Brown'>Majorie Brown</SelectItem>
                  <SelectItem value='John Doe'>John Doe</SelectItem>
                  <SelectItem value='Jane Smith'>Jane Smith</SelectItem>
                  <SelectItem value='Alice Johnson'>Alice Johnson</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex gap-5'>
              <div className='relative w-full'>
                <Label htmlFor='Customer' className={'text-small mb-2 !text-sm'}>
                  Customer
                </Label>
                <Input
                  id='Customer'
                  className={'text-heading h-[45px] font-medium'}
                  defaultValue='Majorie Brown '
                />
              </div>
              <div className='relative w-full'>
                <Label htmlFor='policy-holder' className={'text-small mb-2 !text-sm'}>
                  Policy Holder
                </Label>
                <Select id='policy-holder' defaultValue='Majorie Brown'>
                  <SelectTrigger
                    className='text-heading !h-[45px] w-full font-medium'
                    customArrow={<ChevronsUpDown />}
                  >
                    <SelectValue placeholder='Select a policy holder' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Majorie Brown'>Majorie Brown</SelectItem>
                    <SelectItem value='John Doe'>John Doe</SelectItem>
                    <SelectItem value='Jane Smith'>Jane Smith</SelectItem>
                    <SelectItem value='Alice Johnson'>Alice Johnson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className='flex gap-5'>
              <div className='relative w-full'>
                <Label htmlFor='Comprehensive' className={'text-small mb-2 !text-sm'}>
                  Comprehensive
                </Label>
                <Input
                  id='Comprehensive '
                  className={'text-heading h-[45px] font-medium'}
                  defaultValue='Comprehensive'
                />
              </div>
              <div className='relative w-full'>
                <Label htmlFor='Currency' className={'text-small mb-2 !text-sm'}>
                  Currency
                </Label>
                <Select id='currency' defaultValue='USD'>
                  <SelectTrigger
                    className='text-heading !h-[45px] w-full font-medium'
                    customArrow={<ChevronsUpDown />}
                  >
                    <SelectValue placeholder='Select a currency' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='USD'>USD</SelectItem>
                    <SelectItem value='EUR'>EUR</SelectItem>
                    <SelectItem value='GBP'>GBP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className='relative w-full'>
              <Label htmlFor='policy-number' className={'text-small mb-2 !text-sm'}>
                Policy Number
              </Label>
              <Input
                id='policy-number'
                className={'text-heading h-[45px] pl-10 font-medium'}
                defaultValue='LUS3456890/2024 '
              />
              <span className='absolute bottom-[11.5px] left-[13px]'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='18'
                  height='21'
                  viewBox='0 0 18 21'
                  fill='none'
                >
                  <path
                    d='M16.5833 5.62V14.7133C16.5833 16.1067 16.455 17.0967 16.125 17.8025C16.125 17.8117 16.1158 17.83 16.1066 17.8392C15.905 18.0958 15.6392 18.2242 15.3275 18.2242C14.8417 18.2242 14.255 17.9033 13.6225 17.225C12.8709 16.4183 11.7158 16.4825 11.0558 17.3625L10.13 18.5908C9.76335 19.0858 9.2775 19.3333 8.79167 19.3333C8.30583 19.3333 7.81998 19.0858 7.45331 18.5908L6.51835 17.3533C5.86752 16.4825 4.72166 16.4183 3.96999 17.2158L3.96082 17.225C2.92498 18.3342 2.00835 18.4992 1.47668 17.8392C1.46752 17.83 1.45833 17.8117 1.45833 17.8025C1.12833 17.0967 1 16.1067 1 14.7133V5.62C1 4.22667 1.12833 3.23666 1.45833 2.53083C1.45833 2.52166 1.45835 2.5125 1.47668 2.50333C1.99918 1.83417 2.92498 1.99917 3.96082 3.10833L3.96999 3.1175C4.72166 3.915 5.86752 3.85083 6.51835 2.98L7.45331 1.7425C7.81998 1.2475 8.30583 1 8.79167 1C9.2775 1 9.76335 1.2475 10.13 1.7425L11.0558 2.97083C11.7158 3.85083 12.8709 3.915 13.6225 3.10833C14.255 2.43 14.8417 2.10917 15.3275 2.10917C15.6392 2.10917 15.905 2.24667 16.1066 2.50333C16.125 2.5125 16.125 2.52166 16.125 2.53083C16.455 3.23666 16.5833 4.22667 16.5833 5.62Z'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58398 8.5625H12.9173'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M5.58398 11.7656H11.084'
                    stroke='#CA2026'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
            </div>
            <div className='flex gap-5'>
              <div className='relative w-full'>
                <Label htmlFor='start-date' className={'text-small mb-2 !text-sm'}>
                  Start Date
                </Label>
                <DatePicker
                  id='start-date'
                  buttonClassName={'text-heading w-full h-[45px] !pl-10 font-medium'}
                  initialDate={new Date()}
                />
                <span className='absolute bottom-[11.5px] left-[13px]'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='18'
                    height='21'
                    viewBox='0 0 18 21'
                    fill='none'
                  >
                    <path
                      d='M16.5833 5.62V14.7133C16.5833 16.1067 16.455 17.0967 16.125 17.8025C16.125 17.8117 16.1158 17.83 16.1066 17.8392C15.905 18.0958 15.6392 18.2242 15.3275 18.2242C14.8417 18.2242 14.255 17.9033 13.6225 17.225C12.8709 16.4183 11.7158 16.4825 11.0558 17.3625L10.13 18.5908C9.76335 19.0858 9.2775 19.3333 8.79167 19.3333C8.30583 19.3333 7.81998 19.0858 7.45331 18.5908L6.51835 17.3533C5.86752 16.4825 4.72166 16.4183 3.96999 17.2158L3.96082 17.225C2.92498 18.3342 2.00835 18.4992 1.47668 17.8392C1.46752 17.83 1.45833 17.8117 1.45833 17.8025C1.12833 17.0967 1 16.1067 1 14.7133V5.62C1 4.22667 1.12833 3.23666 1.45833 2.53083C1.45833 2.52166 1.45835 2.5125 1.47668 2.50333C1.99918 1.83417 2.92498 1.99917 3.96082 3.10833L3.96999 3.1175C4.72166 3.915 5.86752 3.85083 6.51835 2.98L7.45331 1.7425C7.81998 1.2475 8.30583 1 8.79167 1C9.2775 1 9.76335 1.2475 10.13 1.7425L11.0558 2.97083C11.7158 3.85083 12.8709 3.915 13.6225 3.10833C14.255 2.43 14.8417 2.10917 15.3275 2.10917C15.6392 2.10917 15.905 2.24667 16.1066 2.50333C16.125 2.5125 16.125 2.52166 16.125 2.53083C16.455 3.23666 16.5833 4.22667 16.5833 5.62Z'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M5.58398 8.5625H12.9173'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M5.58398 11.7656H11.084'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </div>
              <div className='relative w-full'>
                <Label htmlFor='end-date' className={'text-small mb-2 !text-sm'}>
                  End Date
                </Label>
                <DatePicker
                  id='end-date'
                  buttonClassName={'text-heading w-full h-[45px] !pl-10 font-medium'}
                  initialDate={new Date()}
                />
                <span className='absolute bottom-[11.5px] left-[13px]'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='18'
                    height='21'
                    viewBox='0 0 18 21'
                    fill='none'
                  >
                    <path
                      d='M16.5833 5.62V14.7133C16.5833 16.1067 16.455 17.0967 16.125 17.8025C16.125 17.8117 16.1158 17.83 16.1066 17.8392C15.905 18.0958 15.6392 18.2242 15.3275 18.2242C14.8417 18.2242 14.255 17.9033 13.6225 17.225C12.8709 16.4183 11.7158 16.4825 11.0558 17.3625L10.13 18.5908C9.76335 19.0858 9.2775 19.3333 8.79167 19.3333C8.30583 19.3333 7.81998 19.0858 7.45331 18.5908L6.51835 17.3533C5.86752 16.4825 4.72166 16.4183 3.96999 17.2158L3.96082 17.225C2.92498 18.3342 2.00835 18.4992 1.47668 17.8392C1.46752 17.83 1.45833 17.8117 1.45833 17.8025C1.12833 17.0967 1 16.1067 1 14.7133V5.62C1 4.22667 1.12833 3.23666 1.45833 2.53083C1.45833 2.52166 1.45835 2.5125 1.47668 2.50333C1.99918 1.83417 2.92498 1.99917 3.96082 3.10833L3.96999 3.1175C4.72166 3.915 5.86752 3.85083 6.51835 2.98L7.45331 1.7425C7.81998 1.2475 8.30583 1 8.79167 1C9.2775 1 9.76335 1.2475 10.13 1.7425L11.0558 2.97083C11.7158 3.85083 12.8709 3.915 13.6225 3.10833C14.255 2.43 14.8417 2.10917 15.3275 2.10917C15.6392 2.10917 15.905 2.24667 16.1066 2.50333C16.125 2.5125 16.125 2.52166 16.125 2.53083C16.455 3.23666 16.5833 4.22667 16.5833 5.62Z'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M5.58398 8.5625H12.9173'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M5.58398 11.7656H11.084'
                      stroke='#CA2026'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </div>
            </div>
            <div className='flex gap-5'>
              <div className='relative w-full'>
                <Label htmlFor='Place of issues' className={'text-small mb-2 !text-sm'}>
                  Place of issues
                </Label>
                <Select id='Place of issues' defaultValue=''>
                  <SelectTrigger
                    className='text-heading !h-[45px] w-full font-medium'
                    customArrow={<ChevronsUpDown />}
                  >
                    <SelectValue placeholder='Select an issue' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='issue1'>Issue 1</SelectItem>
                    <SelectItem value='issue2'>Issue 2</SelectItem>
                    <SelectItem value='issue3'>Issue 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className='relative w-full'>
                <Label htmlFor='Issuing Agent' className={'text-small mb-2 !text-sm'}>
                  Issuing Agent
                </Label>
                <Select id='Issuing Agent' defaultValue=''>
                  <SelectTrigger
                    className='text-heading !h-[45px] w-full font-medium'
                    customArrow={<ChevronsUpDown />}
                  >
                    <SelectValue placeholder='Select an agent' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='agent1'>Agent 1</SelectItem>
                    <SelectItem value='agent2'>Agent 2</SelectItem>
                    <SelectItem value='agent3'>Agent 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className='flex gap-5'>
              <div className='relative w-full'>
                <Label htmlFor='Payment Plan' className={'text-small mb-2 !text-sm'}>
                  Payment Plan
                </Label>
                <Select id='Payment Plan' defaultValue='Annual'>
                  <SelectTrigger
                    className='text-heading !h-[45px] w-full font-medium'
                    customArrow={<ChevronsUpDown />}
                  >
                    <SelectValue placeholder='Select a payment plan' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Annual'>Annual</SelectItem>
                    <SelectItem value='Monthly'>Monthly</SelectItem>
                    <SelectItem value='Weekly'>Weekly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className='relative w-full'>
                <Label htmlFor='OrderId' className={'text-small mb-2 !text-sm'}>
                  Order ID
                </Label>
                <Select id='OrderId' defaultValue='1003'>
                  <SelectTrigger
                    className='text-heading !h-[45px] w-full font-medium'
                    customArrow={<ChevronsUpDown />}
                  >
                    <SelectValue placeholder='Select an order ID' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='1003'>#1003</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          {/* coverage  */}
          <div className='w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex flex-wrap items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-paragraph text-lg font-bold'>Coverage</h6>
              <div className='space-x-6'>
                <button onClick={() => setSelectVehicleModal2(true)}>+ Add Vehicles</button>
                <button onClick={() => setSelectDriversModal2(true)}>+ Add Drivers</button>
              </div>
            </div>
            {/* content  */}
            <div className='space-y-3'>
              <p className='text-sm'>No coverage</p>
            </div>
          </div>
          {/* vehicles  */}
          <div className='w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-paragraph font-bold'>Vehicles</h6>
            </div>
            {/* content  */}
            <div className='space-y-3'>
              {vehicles.length > 0 &&
                vehicles.map((vehicle, index) => (
                  <div key={index} className='flex items-center justify-between gap-4'>
                    <div className='flex items-center gap-4'>
                      <span>
                        {' '}
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='65'
                          height='65'
                          viewBox='0 0 65 65'
                          fill='none'
                        >
                          <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
                          <path
                            d='M36.4701 22.75H29.3404C26.8115 22.75 26.2529 24.0094 25.9279 25.5531L24.7803 31.0477H41.0303L39.8826 25.5531C39.5576 24.0094 38.999 22.75 36.4701 22.75Z'
                            stroke='#CA2026'
                            strokeWidth='1.625'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M43.0511 40.0047C43.1628 41.193 42.2081 42.2187 40.9894 42.2187H39.08C37.9831 42.2187 37.8308 41.7516 37.6378 41.1727L37.4347 40.5633C37.1503 39.7305 36.9675 39.1719 35.505 39.1719H30.305C28.8425 39.1719 28.6292 39.8016 28.3753 40.5633L28.1722 41.1727C27.9792 41.7516 27.8269 42.2187 26.73 42.2187H24.8206C23.6019 42.2187 22.6472 41.193 22.7589 40.0047L23.3276 33.8195C23.4698 32.2961 23.7644 31.0469 26.4253 31.0469H39.3847C42.0456 31.0469 42.3401 32.2961 42.4823 33.8195L43.0511 40.0047Z'
                            stroke='#CA2026'
                            strokeWidth='1.625'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M24.7803 28H23.7646'
                            stroke='#CA2026'
                            strokeWidth='1.625'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M42.0459 28H41.0303'
                            stroke='#CA2026'
                            strokeWidth='1.625'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M32.9053 22.9219V24.9531'
                            stroke='#CA2026'
                            strokeWidth='1.625'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M31.3818 24.9531H34.4287'
                            stroke='#CA2026'
                            strokeWidth='1.625'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M26.8115 35.1094H29.8584'
                            stroke='#CA2026'
                            strokeWidth='1.625'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                          <path
                            d='M35.9521 35.1094H38.999'
                            stroke='#CA2026'
                            strokeWidth='1.625'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      </span>
                      <div className='flex flex-col gap-1'>
                        <h6 className='text-heading text-md font-semibold'>Acura MDX BCB1569</h6>
                        <p className='text-small flex items-center gap-4 text-sm'>
                          <span>VIN: 234345356554</span>
                        </p>
                      </div>
                    </div>
                    <button
                      className='text-small flex items-center gap-4 text-sm'
                      onClick={() => {
                        setVehicles((prev) => prev.filter((_, i) => i !== index));
                      }}
                    >
                      <span>Remove Vehicle</span>
                    </button>
                  </div>
                ))}
              {vehicles.length === 0 && <p className='text-sm'>No vehicles</p>}
            </div>
          </div>
          {/* Drivers  */}
          <div className='w-full'>
            {/* head  */}
            <div className='dark:border-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-paragraph font-bold'>Drivers</h6>
            </div>
            {/* content  */}
            <div className='space-y-3'>
              {drivers.length > 0 &&
                drivers.map((driver, index) => (
                  <div key={index} className='flex items-center justify-between gap-4'>
                    <div className='flex items-center gap-4'>
                      <span>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='65'
                          height='65'
                          viewBox='0 0 65 65'
                          fill='none'
                        >
                          <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
                          <path
                            d='M42.4609 34.8289L40.4298 29.8052C39.9025 28.5011 38.653 27.6585 37.2463 27.6585H36.0429C36.9236 26.7384 37.4655 25.4914 37.4655 24.1202C37.4655 21.297 35.1686 19 32.3452 19C29.5219 19 27.2249 21.297 27.2249 24.1203C27.2249 25.4915 27.7668 26.7385 28.6476 27.6585H27.4441C26.0375 27.6585 24.7879 28.5012 24.2606 29.8053L22.2295 34.8289C21.7208 36.087 22.076 37.5203 23.1133 38.3954L25.9032 40.7487C26.5181 43.7419 29.1727 46 32.3452 46C35.5179 46 38.1729 43.7418 38.7876 40.7483L41.5771 38.3953C42.6144 37.5203 42.9696 36.087 42.4609 34.8289ZM28.807 24.1203C28.807 22.1693 30.3942 20.582 32.3452 20.582C34.2963 20.582 35.8835 22.1693 35.8835 24.1203C35.8835 26.0713 34.2963 27.6585 32.3452 27.6585C30.3942 27.6585 28.807 26.0713 28.807 24.1203ZM27.6998 41.2558L28.4246 41.3746L28.8026 40.2142H30.0132C30.2591 40.9369 30.8315 41.5094 31.5542 41.7551V44.3541C29.7942 44.0727 28.3385 42.8694 27.6998 41.2558ZM28.9774 35.738C29.8661 34.925 31.0487 34.4283 32.3452 34.4283C33.6417 34.4283 34.8238 34.9253 35.7125 35.7382L34.539 36.0739L35.3725 38.6322H34.6773C34.3469 37.661 33.4267 36.9601 32.3452 36.9601C31.2638 36.9601 30.3435 37.661 30.0132 38.6322H29.318L30.1514 36.0739L28.9774 35.738ZM32.3452 40.3042C31.8594 40.3042 31.4642 39.909 31.4642 39.4232C31.4642 38.9374 31.8594 38.5421 32.3452 38.5421C32.831 38.5421 33.2263 38.9374 33.2263 39.4232C33.2263 39.909 32.831 40.3042 32.3452 40.3042ZM33.1363 44.3541V41.7551C33.8589 41.5094 34.4314 40.9369 34.6773 40.2142H35.8878L36.2658 41.3746L36.9901 41.2559C36.3513 42.8693 34.8962 44.0727 33.1363 44.3541ZM40.557 37.186L37.7878 39.522L37.3495 39.5938L36.5513 37.1436L37.2219 36.9518L38.1091 36.9764L38.1529 35.395L37.5263 35.3776C36.3216 33.838 34.4472 32.8463 32.3452 32.8463C30.2432 32.8463 28.3693 33.8381 27.1645 35.3776L26.5375 35.395L26.5813 36.9764L27.4685 36.9518L28.139 37.1436L27.3409 39.5938L26.9026 39.522L24.1333 37.186C23.6202 36.7532 23.4445 36.0442 23.6961 35.4218L25.7272 30.3982C26.0116 29.6949 26.6855 29.2405 27.4441 29.2405H37.2463C38.0048 29.2405 38.6787 29.6949 38.9631 30.3982L40.9942 35.4219C41.2459 36.0442 41.0701 36.7532 40.557 37.186Z'
                            fill='#CA2026'
                          />
                        </svg>
                      </span>
                      <div className='flex flex-col gap-1'>
                        <h6 className='text-heading text-md font-semibold'>Martin Smith </h6>
                        <p className='text-small flex items-center gap-4 text-sm'>
                          <span>38 year old male, currently insured </span>
                        </p>
                      </div>
                    </div>
                    <button
                      className='text-small flex items-center gap-4 text-sm'
                      onClick={() => {
                        setDrivers((prev) => prev.filter((_, i) => i !== index));
                      }}
                    >
                      <span>Remove driver</span>
                    </button>
                  </div>
                ))}
              {drivers.length === 0 && <p className='text-sm'>No drivers</p>}
            </div>
          </div>
        </div>
        {/* right side  */}
        <div className='w-full space-y-11 xl:w-[30%]'>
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
                  className={'text-paragraph ! my-3 w-full'}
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
          {/* tags  */}
          <div className='createDiscountBoxShadow card-box flex w-full flex-col flex-wrap justify-between'>
            {/* head  */}
            <div className='dark:border-input dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-2.5'>
              <h6 className='text-heading text-lg font-bold'>Tags</h6>
              <Link href={'#'} className='text-primary'>
                Edit
              </Link>
            </div>
            {/* content  */}
            <div>
              <p className='text-small'>No tags</p>
            </div>
          </div>
        </div>
      </div>

      {/* add vehicle modal  */}
      <Modal
        isOpen={addVehicleModal}
        onClose={() => {
          setAddVehicleModal(false);
          setSelectVehicleModal(true);
        }}
        primaryCloseButton
      >
        <ModalHeader
          title={
            addVehicleStep === 1
              ? 'Select the production year'
              : addVehicleStep === 2
                ? `Select the car’s manufacturer`
                : addVehicleStep === 3
                  ? 'Select the model'
                  : addVehicleStep === 4
                    ? 'Select the car trim'
                    : addVehicleStep === 5
                      ? 'Vehicle  Usage'
                      : addVehicleStep === 6
                        ? 'Plan'
                        : addVehicleStep === 7
                          ? 'Vehicle Value'
                          : addVehicleStep === 8
                            ? 'Enter Registration number'
                            : 'No title'
          }
          className={
            'dark:border-b-input border-b border-b-[#BEBEBE] bg-white font-bold dark:bg-gray-900'
          }
        />
        <ModalBody>
          {addVehicleStep === 1 && (
            <div>
              <Label htmlFor='year' className={'text-small mb-2 !text-sm'}>
                Year
              </Label>
              <Input type='search' id='year' placeholder={'2024'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 2 && (
            <div>
              <Label htmlFor='manufacturer' className={'text-small mb-2 !text-sm'}>
                Make
              </Label>
              <Input type='search' id='manufacturer' placeholder={'MBW'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 3 && (
            <div>
              <Label htmlFor='model' className={'text-small mb-2 !text-sm'}>
                Model
              </Label>
              <Input type='search' id='model' placeholder={'X3'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 4 && (
            <div>
              <Label htmlFor='trim' className={'text-small mb-2 !text-sm'}>
                Trim
              </Label>
              <Input type='search' id='trim' placeholder={'XDrive30i'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 5 && (
            <div>
              <Label htmlFor='use' className={'text-small mb-2 !text-sm'}>
                Use
              </Label>
              <Input type='search' id='use' placeholder={'Commercial'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 6 && (
            <div>
              <Label htmlFor='cover' className={'text-small mb-2 !text-sm'}>
                Cover
              </Label>
              <Input type='search' id='cover' placeholder={'Comprehensive'} className='w-full' />
            </div>
          )}
          {addVehicleStep === 7 && (
            <div>
              <Label htmlFor='price' className={'text-small mb-2 !text-sm'}>
                Price
              </Label>
              <Input type='search' id='price' placeholder={'ZMW 500,000 '} className='w-full' />
            </div>
          )}
          {addVehicleStep === 8 && (
            <div>
              <Label htmlFor='regnumber' className={'text-small mb-2 !text-sm'}>
                Reg Number
              </Label>
              <Input
                type='search'
                id='regnumber'
                placeholder={'Enter Reg Number'}
                className='w-full'
              />
            </div>
          )}

          {/* indicator slide  */}
          {addVehicleStep !== 8 && (
            <div className='relative mt-5 h-3 w-full rounded-full bg-neutral-100'>
              <span
                className='bg-primary absolute top-0 left-0 block h-full rounded-full transition-all'
                style={{ width: `${(addVehicleStep / 8) * 100}%` }}
              ></span>
            </div>
          )}
        </ModalBody>
        <ModalFooter className={'justify-center'}>
          {addVehicleStep === 8 ? (
            <Button
              className={'w-32'}
              onClick={() => {
                setAddVehicleModal(false);
                setSelectVehicleModal(true);
                setAddVehicleStep(1);
              }}
            >
              Add Vehicle
            </Button>
          ) : (
            <div className='flex items-center gap-2'>
              <Button
                size='icon'
                variant={'outline'}
                className={'size-5 cursor-pointer rounded-lg'}
                onClick={() => addVehicleStep > 1 && setAddVehicleStep((prev) => prev - 1)}
              >
                <ChevronLeft />
              </Button>
              <Button
                size='icon'
                className={'size-5 cursor-pointer rounded-lg'}
                onClick={() => addVehicleStep < 8 && setAddVehicleStep((prev) => prev + 1)}
              >
                <ChevronRight />
              </Button>
            </div>
          )}
        </ModalFooter>
      </Modal>
      {/* select vehicle modal  */}
      <Modal
        isOpen={selectVehicleModal}
        onClose={() => setSelectVehicleModal(false)}
        primaryCloseButton
      >
        <ModalHeader
          title={'Vehicles'}
          className={
            'dark:border-b-input border-b border-b-[#BEBEBE] bg-white text-xl font-bold dark:bg-gray-900'
          }
        />
        <ModalBody>
          <div className='space-y-3'>
            {[{}, {}].map((item, index) => (
              <div
                key={index}
                className='dark:border-input flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#BEBEBE] p-2'
              >
                <div className='flex items-center gap-2'>
                  <Image src={redCar} width={100} height={60} />
                  <span className='text-heading font-bold'>2025 BMW X3 ALJ3405</span>
                </div>
                <Switch defaultChecked />
              </div>
            ))}
            <Button
              variant={'ghost'}
              className={'w-full'}
              onClick={() => {
                setAddVehicleModal(true);
                setSelectVehicleModal(false);
              }}
            >
              <Plus /> Add Vehicle
            </Button>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button className={'w-32'}>Next</Button>
        </ModalFooter>
      </Modal>
      {/* select driver modal  */}
      <Modal
        isOpen={selectDriverModal}
        onClose={() => setSelectDriverModal(false)}
        primaryCloseButton
      >
        <ModalHeader
          title={'Drivers'}
          className={
            'dark:border-b-input border-b border-b-[#BEBEBE] bg-white text-xl font-bold dark:bg-gray-900'
          }
        />
        <ModalBody>
          <div className='space-y-3'>
            {[{}, {}].map((item, index) => (
              <div
                key={index}
                className='dark:border-input flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#BEBEBE] p-2'
              >
                <div className='flex items-center gap-2'>
                  <span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='22'
                      height='28'
                      viewBox='0 0 27 33'
                      fill='none'
                    >
                      <path
                        d='M25.8593 19.3464L23.3769 13.2063C22.7324 11.6125 21.2052 10.5826 19.4859 10.5826H18.0151C19.0916 9.45805 19.7538 7.93399 19.7538 6.25808C19.7539 2.80738 16.9465 0 13.4957 0C10.045 0 7.2376 2.80738 7.2376 6.25814C7.2376 7.93405 7.89992 9.45811 8.97635 10.5826H7.50547C5.78624 10.5826 4.25903 11.6125 3.61456 13.2064L1.13208 19.3464C0.51037 20.8842 0.944461 22.6359 2.21232 23.7055L5.62208 26.5818C6.37367 30.2401 9.61824 33 13.4957 33C17.3734 33 20.6184 30.24 21.3698 26.5813L24.7791 23.7054C26.047 22.6359 26.4811 20.8842 25.8593 19.3464ZM9.17119 6.25814C9.17119 3.87357 11.1112 1.93359 13.4957 1.93359C15.8803 1.93359 17.8203 3.87357 17.8203 6.25814C17.8203 8.64265 15.8803 10.5826 13.4957 10.5826C11.1112 10.5826 9.17119 8.64265 9.17119 6.25814ZM7.81794 27.2015L8.70391 27.3467L9.16591 25.9285H10.6455C10.946 26.8117 11.6457 27.5114 12.5289 27.8118V30.9884C10.3778 30.6444 8.59866 29.1737 7.81794 27.2015ZM9.37944 20.4576C10.4657 19.4639 11.9111 18.8569 13.4957 18.8569C15.0803 18.8569 16.5251 19.4643 17.6113 20.4577L16.1771 20.8681L17.1957 23.9949H16.346C15.9423 22.8079 14.8175 21.9513 13.4957 21.9513C12.174 21.9513 11.0492 22.8079 10.6455 23.9949H9.79581L10.8144 20.8681L9.37944 20.4576ZM13.4957 26.0384C12.902 26.0384 12.4189 25.5554 12.4189 24.9617C12.4189 24.3679 12.902 23.8848 13.4957 23.8848C14.0895 23.8848 14.5726 24.3679 14.5726 24.9617C14.5726 25.5554 14.0895 26.0384 13.4957 26.0384ZM14.4625 30.9884V27.8118C15.3458 27.5114 16.0455 26.8117 16.346 25.9285H17.8256L18.2876 27.3467L19.1728 27.2016C18.392 29.1736 16.6135 30.6444 14.4625 30.9884ZM23.5324 22.2274L20.1478 25.0824L19.6121 25.1702L18.6365 22.1755L19.4561 21.9411L20.5405 21.9711L20.594 20.0383L19.8282 20.0171C18.3557 18.1353 16.0648 16.9233 13.4957 16.9233C10.9266 16.9233 8.63623 18.1354 7.16374 20.017L6.39739 20.0383L6.45088 21.9711L7.53524 21.9411L8.35483 22.1755L7.37927 25.1702L6.8436 25.0824L3.45897 22.2274C2.83184 21.6983 2.61702 20.8318 2.92459 20.0711L5.40707 13.9312C5.75466 13.0715 6.57824 12.5162 7.5054 12.5162H19.4859C20.413 12.5162 21.2366 13.0715 21.5842 13.9311L24.0667 20.0712C24.3743 20.8318 24.1595 21.6983 23.5324 22.2274Z'
                        fill='#CA2026'
                      />
                    </svg>
                  </span>
                  <span className='text-heading text-sm font-bold'>PETER TOSH</span>
                </div>
                <Switch defaultChecked />
              </div>
            ))}
            <Button
              variant={'ghost'}
              className={'w-full'}
              onClick={() => {
                setAddDriverModal(true);
                setSelectDriverModal(false);
              }}
            >
              <Plus /> Add Driver
            </Button>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button className={'w-32'}>Next</Button>
        </ModalFooter>
      </Modal>
      {/* add driver modal  */}
      <Modal
        isOpen={addDriverModal}
        onClose={() => {
          setAddDriverModal(false);
          setSelectDriverModal(true);
        }}
        primaryCloseButton
      >
        <ModalHeader
          title={
            addDriverStep === 1
              ? 'What’s their legal name?'
              : addDriverStep === 2
                ? `What’s the status of Betty’s license?`
                : addDriverStep === 3
                  ? 'What is their license number?'
                  : addDriverStep === 4
                    ? 'How are they listed on their license?'
                    : addDriverStep === 5
                      ? 'How are they listed on their license?'
                      : 'No title'
          }
          className={
            'dark:border-b-input border-b border-b-[#BEBEBE] bg-white font-bold dark:bg-gray-900'
          }
        />
        <ModalBody>
          {addDriverStep === 1 && (
            <div className='flex items-center gap-4'>
              <div className='w-full'>
                <Label htmlFor='firstName' className={'text-small mb-2 !text-sm'}>
                  First Name
                </Label>
                <Input id='firstName' placeholder={'Betty'} className='w-full' />
              </div>
              <div className='w-full'>
                <Label htmlFor='lastName' className={'text-small mb-2 !text-sm'}>
                  Last Name
                </Label>
                <Input id='lastName' placeholder={'Sombo'} className='w-full' />
              </div>
            </div>
          )}
          {addDriverStep === 2 && (
            <div>
              <Label htmlFor='status' className={'text-small mb-2 !text-sm'}>
                Choose status
              </Label>
              <Select defaultValue='valid'>
                <SelectTrigger className={'w-full'}>
                  <SelectValue placeholder='Choose status' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='valid'>Valid</SelectItem>
                  <SelectItem value='suspended'>Suspended</SelectItem>
                  <SelectItem value='expired'>Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          {addDriverStep === 3 && (
            <div>
              <Label htmlFor='experience' className={'text-small mb-2 !text-sm'}>
                Year of Experience
              </Label>
              <Select defaultValue='1'>
                <SelectTrigger className={'w-full'}>
                  <SelectValue placeholder='experience' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1'>1 year</SelectItem>
                  <SelectItem value='2'>2 years</SelectItem>
                  <SelectItem value='3'>3 years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          {addDriverStep === 4 && (
            <div>
              <Label htmlFor='license' className={'text-small mb-2 !text-sm'}>
                License
              </Label>
              <Input id='license' placeholder={'XDrive30i'} className='w-full' />
            </div>
          )}
          {addDriverStep === 5 && (
            <div>
              <Label htmlFor='sex' className={'text-small mb-2 !text-sm'}>
                Choose Sex
              </Label>
              <Select defaultValue='male'>
                <SelectTrigger className={'w-full'}>
                  <SelectValue placeholder='sex' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='male'>Male</SelectItem>
                  <SelectItem value='female'>Female</SelectItem>
                  <SelectItem value='other'>Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* indicator slide  */}
          <div className='relative mt-5 h-3 w-full rounded-full bg-neutral-100'>
            <span
              className='bg-primary absolute top-0 left-0 block h-full rounded-l-full transition-all'
              style={{ width: `${(addDriverStep / 5) * 100}%` }}
            ></span>
          </div>
        </ModalBody>
        <ModalFooter className={'justify-center'}>
          {addDriverStep === 5 ? (
            <Button
              className={'w-32'}
              onClick={() => {
                setAddDriverModal(false);
                setSelectDriverModal(true);
                setAddDriverStep(1);
              }}
            >
              Add Driver
            </Button>
          ) : (
            <div className='flex items-center gap-2'>
              <Button
                size='icon'
                variant={'outline'}
                className={'cursor-pointer rounded-lg'}
                onClick={() => addDriverStep > 1 && setAddDriverStep((prev) => prev - 1)}
              >
                <Plus className='rotate-45' />
              </Button>
              <Button
                size='icon'
                className={'cursor-pointer rounded-lg'}
                onClick={() => addDriverStep < 5 && setAddDriverStep((prev) => prev + 1)}
              >
                <Check />
              </Button>
            </div>
          )}
        </ModalFooter>
      </Modal>
      {/* select vehicle modal  */}
      <Modal
        isOpen={selectVehicleModal2}
        onClose={() => setSelectVehicleModal2(false)}
        contentClassName={'w-full lg:!max-w-[991px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Select Vehicles'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex flex-wrap items-center gap-5'>
            <div className='relative flex-1'>
              <Input placeholder='Search reg. number' className={'rounded-xl pl-10'} />
              <Search
                size={16}
                className='absolute top-[19px] left-2.5 -translate-y-1/2 opacity-50'
              />
            </div>
            <Button
              variant={'outline'}
              className={
                'border-primary text-primary hover:bg-primary/5 bg-primary/5 hover:text-primary !rounded-xl px-10'
              }
              onClick={() => {
                setSelectVehicleModal2(false);
                setAddVehicleModal2(true);
              }}
            >
              Add New
            </Button>
          </div>
          <div className='mt-5 space-y-5'>
            {[{}, {}].map((item, index) => (
              <div key={index} className='flex items-center gap-3 border-t pt-4'>
                <Checkbox className={'mr-7'} />
                <Image
                  src={carImage}
                  alt='product'
                  className='bg-primary/5 w-20 min-w-10 rounded-lg object-cover p-2'
                  width={50}
                  height={50}
                />
                <div>
                  <h6 className='text-paragraph mb-1.5 text-sm font-medium whitespace-nowrap'>
                    Toyota Hilux ALD3476ZM
                  </h6>
                </div>
              </div>
            ))}
          </div>
          <div className='mt-5 flex items-center justify-between'>
            <div className='flex flex-wrap items-center gap-3'>
              <Button size={'sm'} className={'min-w-32'}>
                Add
              </Button>
              <Button variant={'outline'} size={'sm'} className={'min-w-32'}>
                Cancel
              </Button>
            </div>
            <div>
              <Button variant={'ghost'} className={'bg-primary/3 hover:bg-primary/5'}>
                0 Variant Selected{' '}
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
      {/* select drivers modal  */}
      <Modal
        isOpen={selectDriversModal2}
        onClose={() => setSelectDriversModal2(false)}
        contentClassName={'w-full lg:!max-w-[991px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Select Drivers'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />

        <ModalBody className=''>
          <div className='flex flex-wrap items-center gap-5'>
            <div className='relative flex-1'>
              <Input placeholder='Search reg. number' className={'rounded-xl pl-10'} />
              <Search
                size={16}
                className='absolute top-[19px] left-2.5 -translate-y-1/2 opacity-50'
              />
            </div>
            <Button
              variant={'outline'}
              className={
                'border-primary text-primary hover:bg-primary/5 bg-primary/5 hover:text-primary !rounded-xl px-10'
              }
              onClick={() => {
                setSelectDriversModal2(false);
                setAddDriverModal2(true);
              }}
            >
              Add New
            </Button>
          </div>
          <div className='mt-5'>
            {[{}, {}].map((item, index) => (
              <div key={index} className='hover:bg-primary/5 flex items-center gap-3 border-t py-4'>
                <Checkbox className={'mr-7'} />

                <span className='bg-primary/5 flex items-center justify-center rounded-lg object-cover p-3.5 px-5'>
                  <svg
                    width='21'
                    height='27'
                    viewBox='0 0 21 27'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M20.4609 15.8289L18.4298 10.8052C17.9025 9.5011 16.653 8.65846 15.2463 8.65846H14.0429C14.9236 7.7384 15.4655 6.49144 15.4655 5.12024C15.4655 2.29695 13.1686 0 10.3452 0C7.52189 0 5.22494 2.29695 5.22494 5.1203C5.22494 6.4915 5.76684 7.73845 6.64756 8.65851H5.4441C4.03747 8.65851 2.78793 9.50115 2.26064 10.8053L0.229518 15.8289C-0.279158 17.087 0.0760079 18.5203 1.11335 19.3954L3.90315 21.7487C4.51809 24.7419 7.17274 27 10.3452 27C13.5179 27 16.1729 24.7418 16.7876 21.7483L19.5771 19.3953C20.6144 18.5203 20.9696 17.087 20.4609 15.8289ZM6.80697 5.1203C6.80697 3.16928 8.39422 1.58203 10.3452 1.58203C12.2963 1.58203 13.8835 3.16928 13.8835 5.1203C13.8835 7.07126 12.2963 8.65851 10.3452 8.65851C8.39422 8.65851 6.80697 7.07126 6.80697 5.1203ZM5.69976 22.2558L6.42465 22.3746L6.80265 21.2142H8.01322C8.25906 21.9369 8.83155 22.5094 9.55422 22.7551V25.3541C7.79421 25.0727 6.33853 23.8694 5.69976 22.2558ZM6.97736 16.738C7.86609 15.925 9.04871 15.4283 10.3452 15.4283C11.6417 15.4283 12.8238 15.9253 13.7125 16.7382L12.539 17.0739L13.3725 19.6322H12.6773C12.3469 18.661 11.4267 17.9601 10.3452 17.9601C9.26381 17.9601 8.34354 18.661 8.01322 19.6322H7.31802L8.15143 17.0739L6.97736 16.738ZM10.3452 21.3042C9.85945 21.3042 9.4642 20.909 9.4642 20.4232C9.4642 19.9374 9.85945 19.5421 10.3452 19.5421C10.831 19.5421 11.2263 19.9374 11.2263 20.4232C11.2263 20.909 10.831 21.3042 10.3452 21.3042ZM11.1363 25.3541V22.7551C11.8589 22.5094 12.4314 21.9369 12.6773 21.2142H13.8878L14.2658 22.3746L14.9901 22.2559C14.3513 23.8693 12.8962 25.0727 11.1363 25.3541ZM18.557 18.186L15.7878 20.522L15.3495 20.5938L14.5513 18.1436L15.2219 17.9518L16.1091 17.9764L16.1529 16.395L15.5263 16.3776C14.3216 14.838 12.4472 13.8463 10.3452 13.8463C8.24324 13.8463 6.36928 14.8381 5.16451 16.3776L4.53749 16.395L4.58126 17.9764L5.46847 17.9518L6.13904 18.1436L5.34085 20.5938L4.90258 20.522L2.13333 18.186C1.62023 17.7532 1.44447 17.0442 1.69611 16.4218L3.72723 11.3982C4.01163 10.6949 4.68547 10.2405 5.44405 10.2405H15.2463C16.0048 10.2405 16.6787 10.6949 16.9631 11.3982L18.9942 16.4219C19.2459 17.0442 19.0701 17.7532 18.557 18.186Z'
                      fill='#CA2026'
                    />
                  </svg>
                </span>

                <div>
                  <h6 className='text-heading'>Peter Mbale</h6>
                  <p className='text-paragraph text-sm'>Mbella08</p>
                </div>
              </div>
            ))}
          </div>
          <div className='mt-5 flex items-center justify-between'>
            <div className='flex flex-wrap items-center gap-3'>
              <Button size={'sm'} className={'min-w-32'}>
                Add
              </Button>
              <Button variant={'outline'} size={'sm'} className={'min-w-32'}>
                Cancel
              </Button>
            </div>
            <div>
              <Button variant={'ghost'} className={'bg-primary/3 hover:bg-primary/5'}>
                0 Variant Selected{' '}
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
      {/* add vehicle2 modal  */}
      <Modal
        isOpen={addVehicleModal2}
        onClose={() => setAddVehicleModal2(false)}
        contentClassName={'w-full md:!max-w-[768px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Vehicle'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />
        <ModalBody className='max-h-[700px] space-y-5'>
          <Input placeholder='CHASSIS NUMBER' className={'h-12'} />
          <Input placeholder='ENGINE NUMBER' className={'h-12'} />
          <Input placeholder='YEAR' className={'h-12'} />
          <Input placeholder='MAKE' className={'h-12'} />
          <Input placeholder='MODEL' className={'h-12'} />
          <Input placeholder='VARIANT' className={'h-12'} />
          <Input placeholder='TYPE' className={'h-12'} />
          <Input placeholder='CHASSIS' className={'h-12'} />
          <Input placeholder='ENGINE' className={'h-12'} />
          <Input placeholder='COLOR' className={'h-12'} />
        </ModalBody>
        <ModalFooter className={'justify-center'}>
          <Button
            className={'w-32'}
            onClick={() => {
              setAddVehicleModal2(false);
              setVehicles((prev) => [...prev, { id: vehicles.length + 1, name: 'New Vehicle' }]);
            }}
          >
            Add Vehicle
          </Button>
        </ModalFooter>
      </Modal>
      {/* add Driver2 modal  */}
      <Modal
        isOpen={addDriverModal2}
        onClose={() => setAddDriverModal2(false)}
        contentClassName={'w-full md:!max-w-[768px] p-10'}
        primaryCloseButton
      >
        <ModalHeader
          title='Add Driver'
          className='text-heading border-0 border-b border-[#F5F5F5] bg-white text-lg font-bold dark:border-[#232323] dark:bg-[#0A0A0A]'
        />
        <ModalBody className='max-h-[700px] space-y-5'>
          <div className='flex gap-5'>
            <Input placeholder='FIRST NAME' className={'h-12'} />
            <Input placeholder='LAST NAME' className={'h-12'} />
          </div>
          <div className='flex gap-5'>
            <Select>
              <SelectTrigger className={'!h-12 w-full'}>
                <SelectValue placeholder='LICENSE VALIDITY' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='valid'>Valid</SelectItem>
                <SelectItem value='suspended'>Suspended</SelectItem>
                <SelectItem value='expired'>Expired</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className={'!h-12 w-full'}>
                <SelectValue placeholder='PERIOD LICENSED ' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='1 year'>1 Year</SelectItem>
                <SelectItem value='2 years'>2 Years</SelectItem>
                <SelectItem value='3 years'>3 Years</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='flex gap-5'>
            <Input placeholder='LICENSE NUMBER' className={'h-12'} />
            <Select>
              <SelectTrigger className={'!h-12 w-full'}>
                <SelectValue placeholder='SEX' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='male'>Male</SelectItem>
                <SelectItem value='female'>Female</SelectItem>
                <SelectItem value='other'>Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </ModalBody>
        <ModalFooter className={'justify-center'}>
          <Button
            className={'w-32'}
            onClick={() => {
              setAddDriverModal2(false);
              setDrivers((prev) => [...prev, { id: drivers.length + 1, name: 'New Driver' }]);
            }}
          >
            Add Driver
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

const documents = [
  {
    id: 1,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M26.036 19C25.1128 19 24.3574 19.7554 24.3574 20.6786V44.1786C24.3574 45.1018 25.1128 45.8571 26.036 45.8571H42.8217C43.7449 45.8571 44.5003 45.1018 44.5003 44.1786V25.7143L37.786 19H26.036Z'
          fill='#E2E5E7'
        />
        <path
          d='M39.4647 25.7143H44.5004L37.7861 19V24.0357C37.7861 24.9589 38.5415 25.7143 39.4647 25.7143Z'
          fill='#B0B7BD'
        />
        <path d='M44.4996 30.7545L39.4639 25.7188H44.4996V30.7545Z' fill='#CAD1D8' />
        <path
          d='M41.1429 40.8259C41.1429 41.2875 40.7652 41.6652 40.3036 41.6652H21.8393C21.3777 41.6652 21 41.2875 21 40.8259V32.433C21 31.9714 21.3777 31.5938 21.8393 31.5938H40.3036C40.7652 31.5938 41.1429 31.9714 41.1429 32.433V40.8259Z'
          fill='#F15642'
        />
        <path
          d='M24.6582 34.9008C24.6582 34.6792 24.8328 34.4375 25.1139 34.4375H26.6641C27.537 34.4375 28.3225 35.0216 28.3225 36.1412C28.3225 37.2021 27.537 37.793 26.6641 37.793H25.5436V38.6792C25.5436 38.9747 25.3556 39.1417 25.1139 39.1417C24.8924 39.1417 24.6582 38.9747 24.6582 38.6792V34.9008ZM25.5436 35.2827V36.9545H26.6641C27.114 36.9545 27.4698 36.5575 27.4698 36.1412C27.4698 35.6721 27.114 35.2827 26.6641 35.2827H25.5436Z'
          fill='white'
        />
        <path
          d='M29.6371 39.1438C29.4155 39.1438 29.1738 39.0229 29.1738 38.7283V34.9163C29.1738 34.6754 29.4155 34.5 29.6371 34.5H31.1738C34.2406 34.5 34.1735 39.1438 31.2343 39.1438H29.6371ZM30.0601 35.3191V38.3255H31.1738C32.9859 38.3255 33.0664 35.3191 31.1738 35.3191H30.0601Z'
          fill='white'
        />
        <path
          d='M35.2607 35.3737V36.4404H36.972C37.2137 36.4404 37.4554 36.6821 37.4554 36.9163C37.4554 37.1379 37.2137 37.3192 36.972 37.3192H35.2607V38.7283C35.2607 38.9633 35.0937 39.1438 34.8587 39.1438C34.5633 39.1438 34.3828 38.9633 34.3828 38.7283V34.9163C34.3828 34.6754 34.5641 34.5 34.8587 34.5H37.2146C37.51 34.5 37.6846 34.6754 37.6846 34.9163C37.6846 35.1311 37.51 35.3729 37.2146 35.3729H35.2607V35.3737Z'
          fill='white'
        />
        <path
          d='M40.3039 41.6596H24.3574V42.4989H40.3039C40.7655 42.4989 41.1431 42.1212 41.1431 41.6596V40.8203C41.1431 41.2819 40.7655 41.6596 40.3039 41.6596Z'
          fill='#CAD1D8'
        />
      </svg>
    ),
    name: 'Policy Schedule',
    description: 'Added by Mark Smith on  25 Sep 2025',
  },
  {
    id: 2,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='65'
        height='65'
        viewBox='0 0 65 65'
        fill='none'
      >
        <rect width='65' height='65' rx='8.125' fill='#FCF2F2' />
        <path
          d='M26.036 19C25.1128 19 24.3574 19.7554 24.3574 20.6786V44.1786C24.3574 45.1018 25.1128 45.8571 26.036 45.8571H42.8217C43.7449 45.8571 44.5003 45.1018 44.5003 44.1786V25.7143L37.786 19H26.036Z'
          fill='#E2E5E7'
        />
        <path
          d='M39.4647 25.7143H44.5004L37.7861 19V24.0357C37.7861 24.9589 38.5415 25.7143 39.4647 25.7143Z'
          fill='#B0B7BD'
        />
        <path d='M44.4996 30.7545L39.4639 25.7188H44.4996V30.7545Z' fill='#CAD1D8' />
        <path
          d='M41.1429 40.8259C41.1429 41.2875 40.7652 41.6652 40.3036 41.6652H21.8393C21.3777 41.6652 21 41.2875 21 40.8259V32.433C21 31.9714 21.3777 31.5938 21.8393 31.5938H40.3036C40.7652 31.5938 41.1429 31.9714 41.1429 32.433V40.8259Z'
          fill='#F15642'
        />
        <path
          d='M24.6582 34.9008C24.6582 34.6792 24.8328 34.4375 25.1139 34.4375H26.6641C27.537 34.4375 28.3225 35.0216 28.3225 36.1412C28.3225 37.2021 27.537 37.793 26.6641 37.793H25.5436V38.6792C25.5436 38.9747 25.3556 39.1417 25.1139 39.1417C24.8924 39.1417 24.6582 38.9747 24.6582 38.6792V34.9008ZM25.5436 35.2827V36.9545H26.6641C27.114 36.9545 27.4698 36.5575 27.4698 36.1412C27.4698 35.6721 27.114 35.2827 26.6641 35.2827H25.5436Z'
          fill='white'
        />
        <path
          d='M29.6371 39.1438C29.4155 39.1438 29.1738 39.0229 29.1738 38.7283V34.9163C29.1738 34.6754 29.4155 34.5 29.6371 34.5H31.1738C34.2406 34.5 34.1735 39.1438 31.2343 39.1438H29.6371ZM30.0601 35.3191V38.3255H31.1738C32.9859 38.3255 33.0664 35.3191 31.1738 35.3191H30.0601Z'
          fill='white'
        />
        <path
          d='M35.2607 35.3737V36.4404H36.972C37.2137 36.4404 37.4554 36.6821 37.4554 36.9163C37.4554 37.1379 37.2137 37.3192 36.972 37.3192H35.2607V38.7283C35.2607 38.9633 35.0937 39.1438 34.8587 39.1438C34.5633 39.1438 34.3828 38.9633 34.3828 38.7283V34.9163C34.3828 34.6754 34.5641 34.5 34.8587 34.5H37.2146C37.51 34.5 37.6846 34.6754 37.6846 34.9163C37.6846 35.1311 37.51 35.3729 37.2146 35.3729H35.2607V35.3737Z'
          fill='white'
        />
        <path
          d='M40.3039 41.6596H24.3574V42.4989H40.3039C40.7655 42.4989 41.1431 42.1212 41.1431 41.6596V40.8203C41.1431 41.2819 40.7655 41.6596 40.3039 41.6596Z'
          fill='#CAD1D8'
        />
      </svg>
    ),
    name: 'Certificate and Insurance',
    description: 'Added by Mark Smith on  25 Sep 2025',
  },
];
