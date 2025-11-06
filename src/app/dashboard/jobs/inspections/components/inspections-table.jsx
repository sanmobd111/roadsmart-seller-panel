'use client';
import carImage from '@/assets/images/carImage.svg';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableContent,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '@/components/data-table/data-table';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal, ModalBody, ModalHeader } from '@/components/ui/modal';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import {
  ArrowDown,
  ArrowUp,
  CircleChevronRight,
  CircleChevronUp,
  Plus,
  Search,
} from 'lucide-react';
import Image from 'next/image';

import React from 'react';

const sortOptions = [
  { id: 'product-title', label: 'Product title' },
  { id: 'created', label: 'Created' },
  { id: 'updated', label: 'Updated' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'product-type', label: 'Product type' },
  { id: 'publishing-error', label: 'Publishing error' },
  { id: 'vendor', label: 'Vendor' },
];

export function InspectionsTable() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedInspections, setSelectedInspections] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('product-title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSortMenu, setShowSortMenu] = React.useState(false);
  const [inspectionOpen, setInspectionOpen] = React.useState(false);

  // Filter inspections based on active tab
  const filteredInspections = React.useMemo(() => {
    if (activeTab === 'All') return inspections;
    return inspections.filter((product) =>
      activeTab === 'open and estimate'
        ? product.status === 'Open' || product.status === 'Estimated Sent'
        : activeTab === 'Open'
          ? product.status === 'Open'
          : activeTab === 'Estimates Sent'
            ? product.status === 'Estimated Sent'
            : activeTab === 'Completed'
              ? product.status === 'Completed'
              : true,
    );
  }, [activeTab, inspections]);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedInspections(filteredInspections.map((p) => p.id));
    } else {
      setSelectedInspections([]);
    }
  };

  // Handle individual product selection
  const handleSelectProduct = (id, checked) => {
    if (checked) {
      setSelectedInspections((prev) => [...prev, id]);
    } else {
      setSelectedInspections((prev) => prev.filter((productId) => productId !== id));
    }
  };

  return (
    <div>
      {/* controls  */}
      <div className='flex items-center gap-2 sm:justify-end'>
        <Button className={'sm:w-40'}>Create Inspections</Button>
        <Button className={'sm:w-40'} variant='outline'>
          Import
        </Button>
      </div>
      {/* table  */}
      <div className='mt-5 flex flex-col justify-start gap-4 px-4 py-2 md:flex-row md:items-center'>
        <div className='flex flex-wrap items-center space-x-1 gap-y-2'>
          <Button
            variant={activeTab === 'All' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'All' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('All')}
          >
            All
          </Button>
          <Button
            variant={activeTab === 'open and estimate' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'open and estimate' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('open and estimate')}
          >
            open and estimate
          </Button>
          <Button
            variant={activeTab === 'Open' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Open' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Open')}
          >
            Open
          </Button>
          <Button
            variant={activeTab === 'Estimates Sent' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Estimates Sent' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Estimates Sent')}
          >
            Estimates Sent
          </Button>
          <Button
            variant={activeTab === 'Completed' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Completed' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Completed')}
          >
            Completed
          </Button>
        </div>
        <div className='flex items-center gap-2 md:ml-auto'>
          <div className='relative flex-1'>
            <Search className='absolute top-3 left-4 h-4 w-4 text-gray-500' />
            <Input
              type='text'
              placeholder='Search'
              className='w-full rounded-xl py-4.5 pr-9 pl-10 sm:w-[290px]'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className='absolute top-px right-3.5 h-6 w-6 rounded-md p-1 dark:brightness-80'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='28'
                height='28'
                viewBox='0 0 28 28'
                fill='none'
              >
                <rect width='28' height='28' rx='7.33' fill='#FCF2F2' />
                <path
                  d='M19.1656 11.5434H16.0656C15.849 11.5434 15.6768 11.3712 15.6768 11.1545C15.6768 10.9378 15.849 10.7656 16.0656 10.7656H19.1656C19.3823 10.7656 19.5545 10.9378 19.5545 11.1545C19.5545 11.3712 19.3823 11.5434 19.1656 11.5434Z'
                  fill='#CA2026'
                />
                <path
                  d='M10.8979 11.5434H8.83127C8.61461 11.5434 8.44238 11.3712 8.44238 11.1545C8.44238 10.9378 8.61461 10.7656 8.83127 10.7656H10.8979C11.1146 10.7656 11.2868 10.9378 11.2868 11.1545C11.2868 11.3712 11.109 11.5434 10.8979 11.5434Z'
                  fill='#CA2026'
                />
                <path
                  d='M12.965 13.3498C14.1769 13.3498 15.1594 12.3673 15.1594 11.1554C15.1594 9.94342 14.1769 8.96094 12.965 8.96094C11.753 8.96094 10.7705 9.94342 10.7705 11.1554C10.7705 12.3673 11.753 13.3498 12.965 13.3498Z'
                  fill='#CA2026'
                />
                <path
                  d='M19.1684 17.2309H17.1018C16.8851 17.2309 16.7129 17.0587 16.7129 16.842C16.7129 16.6253 16.8851 16.4531 17.1018 16.4531H19.1684C19.3851 16.4531 19.5573 16.6253 19.5573 16.842C19.5573 17.0587 19.3851 17.2309 19.1684 17.2309Z'
                  fill='#CA2026'
                />
                <path
                  d='M11.9313 17.2309H8.83127C8.61461 17.2309 8.44238 17.0587 8.44238 16.842C8.44238 16.6253 8.61461 16.4531 8.83127 16.4531H11.9313C12.1479 16.4531 12.3202 16.6253 12.3202 16.842C12.3202 17.0587 12.1424 17.2309 11.9313 17.2309Z'
                  fill='#CA2026'
                />
                <path
                  d='M15.0323 19.0373C16.2443 19.0373 17.2268 18.0548 17.2268 16.8429C17.2268 15.6309 16.2443 14.6484 15.0323 14.6484C13.8204 14.6484 12.8379 15.6309 12.8379 16.8429C12.8379 18.0548 13.8204 19.0373 15.0323 19.0373Z'
                  fill='#CA2026'
                />
              </svg>
            </span>
          </div>
          <div className='relative'>
            <Popover>
              <PopoverTrigger>
                <span
                  className='mt-1.5 inline-block'
                  onClick={() => setShowSortMenu(!showSortMenu)}
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='42'
                    height='42'
                    viewBox='0 0 50 42'
                    fill='none'
                  >
                    <rect x='0.5' y='0.5' width='49' height='41' rx='11.5' stroke='#BEBEBE' />
                    <path
                      d='M23.44 15.72L19.72 12L16 15.72'
                      stroke='#707070'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M19.7188 30V12'
                      stroke='#707070'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M26.5391 26.2812L30.2591 30.0012L33.9791 26.2812'
                      stroke='#707070'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                    <path
                      d='M30.2578 12V30'
                      stroke='#707070'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </PopoverTrigger>
              <PopoverContent className={'absolute top-2 -right-4 w-[200px]'}>
                <div className='mb-3 text-sm font-medium'>Sort by</div>
                <RadioGroup value={sortBy} onValueChange={setSortBy} className='space-y-2'>
                  {sortOptions.map((option) => (
                    <div key={option.id} className='flex items-center space-x-2'>
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label htmlFor={option.id} className='text-heading'>
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                <div className='border-border/30 mt-3 space-y-1 border-t pt-3'>
                  <div
                    onClick={() => setSortDirection('oldest-first')}
                    key={'oldest-first'}
                    className={cn(
                      'flex cursor-pointer items-center gap-1 rounded-md p-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-900',
                      { 'bg-gray-100 dark:bg-gray-900': sortDirection === 'oldest-first' },
                    )}
                  >
                    <ArrowUp size='15' className='text-paragraph' /> Oldest first
                  </div>
                  <div
                    onClick={() => setSortDirection('newest-first')}
                    key={'newest-first'}
                    className={cn(
                      'flex cursor-pointer items-center gap-1 rounded-md p-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-900',
                      { 'bg-gray-100 dark:bg-gray-900': sortDirection === 'newest-first' },
                    )}
                  >
                    <ArrowDown size='15' className='text-paragraph' /> Newest first
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>
      <DataTable className='overflow-hidden rounded-xl md:rounded-[24px]'>
        <DataTableContent>
          <DataTableHeader>
            <DataTableRow isHeader>
              <DataTableHead className='w-[40px] pl-5 sm:pl-10'>
                <Checkbox
                  checked={
                    selectedInspections.length === filteredInspections.length &&
                    filteredInspections.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </DataTableHead>
              <DataTableHead className='whitespace-nowrap'>Draft Request</DataTableHead>
              <DataTableHead>Date</DataTableHead>
              <DataTableHead>Customer</DataTableHead>
              <DataTableHead>Status</DataTableHead>
              <DataTableHead>Total</DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filteredInspections.map((inspection, index) => (
              <DataTableRow
                key={inspection.id}
                className={filteredInspections?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='w-[40px] pl-5 sm:pl-10'>
                  <Checkbox
                    checked={selectedInspections.includes(inspection.id)}
                    onCheckedChange={(checked) => handleSelectProduct(inspection.id, !!checked)}
                  />
                </DataTableCell>
                <DataTableCell>
                  <span
                    className='text-paragraph block max-w-96 cursor-pointer truncate font-semibold'
                    onClick={() => setInspectionOpen(true)}
                  >
                    {inspection.deliveryId}
                  </span>
                </DataTableCell>
                <DataTableCell className='max-w-96 truncate'>{inspection.Date}</DataTableCell>
                <DataTableCell className='max-w-96 truncate'>{inspection.customer}</DataTableCell>
                <DataTableCell>
                  <Badge
                    variant='outline'
                    className={cn(
                      'min-w-36 rounded-xl border-none px-6 py-3',
                      'bg-[#EAF8E2] text-[#56BD18] dark:bg-[#56BD18]/10',
                    )}
                  >
                    {inspection.status}
                  </Badge>
                </DataTableCell>
                <DataTableCell className='whitespace-nowrap'>{inspection.total}</DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTableContent>
      </DataTable>
      {/* inspection details modal */}
      <Modal
        isOpen={inspectionOpen}
        onClose={() => setInspectionOpen(false)}
        contentClassName={'max-w-screen h-screen'}
        primaryCloseButton
      >
        <ModalHeader
          title='Vehicle Inspection Report'
          className='border-border/50 border-b px-10 text-2xl font-semibold dark:bg-gray-900'
        />

        <ModalBody className='px-10'>
          {/* car details  */}
          <div className='my-5 flex flex-col justify-between gap-5 sm:flex-row'>
            <div className='w-full sm:w-1/3'>
              <div className='flex items-center gap-5'>
                <Image
                  src={carImage}
                  alt='car image'
                  width={100}
                  height={70}
                  className='bg-primary/10 h-16 w-20 rounded-xl p-2'
                />
                <div>
                  <h1 className='text-heading max-w-96 truncate font-semibold'>
                    2024 Toyota Hilux
                  </h1>
                  <p className='text-small text-xs'>Created on Jan 12 2023</p>
                </div>
              </div>
              <p className='text-primary mt-4 ml-3 font-bold'>BASIC</p>
            </div>
            <div className='w-full sm:w-1/3'>
              <p className={'mb-1 !text-sm'}>ODO</p>
              <p className={'font-bold'}>13,000 Km</p>
            </div>
            <div className='w-full sm:w-1/3'>
              <p className={'mb-1 !text-sm'}>Date Inspect</p>
              <p className={'font-bold'}>23, Dec 2024</p>
            </div>
          </div>
          {/* result  */}
          <div className='w-full py-10'>
            {/* head  */}
            <div className='dark:border-b-input mb-5 flex items-center justify-between border-b border-b-[#BEBEBE] pb-1'>
              <h6 className='text-heading text-xl font-semibold'>Result</h6>
            </div>
            {/* content  */}
            <div className='space-y-6'>
              {/* Exterior Check */}
              <Accordion type='single' defaultValue='ExteriorCheck' collapsible className='w-full'>
                <AccordionItem value='ExteriorCheck'>
                  <AccordionTrigger
                    customIcon={
                      <CircleChevronUp className='text-primary pointer-events-none size-5 shrink-0 translate-y-0.5 transition-transform duration-200' />
                    }
                    className={'createDiscountBoxShadow bg-white px-10 dark:bg-gray-800'}
                  >
                    <div className='flex items-center gap-5'>
                      <Image
                        src={carImage}
                        alt='car image'
                        width={100}
                        height={70}
                        className='bg-primary/10 h-10 w-16 rounded p-2'
                      />
                      <span className='text-heading text-lg font-semibold'>Exterior Check</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className={'mt-8'}>
                    <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3'>
                      {/* roadwothiness  */}
                      <Accordion
                        type='single'
                        defaultValue='Roadwothiness'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Roadwothiness'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>
                              Roadwothiness
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* windshield  */}
                      <Accordion
                        type='single'
                        defaultValue='windshield'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='windshield'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Windshield</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* body  */}
                      <Accordion type='single' defaultValue='Body' collapsible className='w-full'>
                        <AccordionItem value='Body'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Body</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Side mirror  */}
                      <Accordion
                        type='single'
                        defaultValue='Side Mirror'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Side Mirror'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Side Mirror</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Tires  */}
                      <Accordion type='single' defaultValue='Tires' collapsible className='w-full'>
                        <AccordionItem value='Tires'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Tires</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Exhaust  */}
                      <Accordion
                        type='single'
                        defaultValue='Exhaust'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Exhaust'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Exhaust</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Lamps  */}
                      <Accordion type='single' defaultValue='Lamps' collapsible className='w-full'>
                        <AccordionItem value='Lamps'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Lamps</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              {/* Under The Hood */}
              <Accordion type='single' collapsible className='w-full'>
                <AccordionItem value='UnderTheHood'>
                  <AccordionTrigger
                    customIcon={
                      <CircleChevronUp className='text-primary pointer-events-none size-5 shrink-0 translate-y-0.5 transition-transform duration-200' />
                    }
                    className={'createDiscountBoxShadow bg-white px-10 dark:bg-gray-800'}
                  >
                    <div className='flex items-center gap-5'>
                      <Image
                        src={carImage}
                        alt='car image'
                        width={100}
                        height={70}
                        className='bg-primary/10 h-10 w-16 rounded p-2'
                      />
                      <span className='text-heading text-lg font-semibold'>Under The Hood</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className={'mt-8'}>
                    <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3'>
                      {/* roadwothiness  */}
                      <Accordion
                        type='single'
                        defaultValue='Roadwothiness'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Roadwothiness'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>
                              Roadwothiness
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* windshield  */}
                      <Accordion
                        type='single'
                        defaultValue='windshield'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='windshield'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Windshield</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* body  */}
                      <Accordion type='single' defaultValue='Body' collapsible className='w-full'>
                        <AccordionItem value='Body'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Body</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              {/* Interior Check */}
              <Accordion type='single' collapsible className='w-full'>
                <AccordionItem value='ExteriorCheck'>
                  <AccordionTrigger
                    customIcon={
                      <CircleChevronUp className='text-primary pointer-events-none size-5 shrink-0 translate-y-0.5 transition-transform duration-200' />
                    }
                    className={'createDiscountBoxShadow bg-white px-10 dark:bg-gray-800'}
                  >
                    <div className='flex items-center gap-5'>
                      <Image
                        src={carImage}
                        alt='car image'
                        width={100}
                        height={70}
                        className='bg-primary/10 h-10 w-16 rounded p-2'
                      />
                      <span className='text-heading text-lg font-semibold'>Interior Check</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className={'mt-8'}>
                    <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3'>
                      {/* Dashboard  */}
                      <Accordion
                        type='single'
                        defaultValue='Dashboard'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Dashboard'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Dashboard</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Transmission  */}
                      <Accordion
                        type='single'
                        defaultValue='Transmission'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Transmission'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Transmission</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Electronics  */}
                      <Accordion
                        type='single'
                        defaultValue='Electronics'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Electronics'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Electronics</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Celling & Panels  */}
                      <Accordion
                        type='single'
                        defaultValue='Celling & Panels'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Celling & Panels'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>
                              Celling & Panels
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Seatbelt & Mats  */}
                      <Accordion
                        type='single'
                        defaultValue='Seatbelt & Mats'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Seatbelt & Mats'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>
                              Seatbelt & Mats
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Personal belongings  */}
                      <Accordion
                        type='single'
                        defaultValue='Personal belongings'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Personal belongings'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>
                              Personal belongings
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {[{}].map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Plus
                                    className={'rotate-45 rounded-full bg-red-500 p-px text-white'}
                                    defaultChecked={true}
                                    size={20}
                                  />
                                  <p className='text-small font-semibold'>
                                    {item.title || 'No Item found'}
                                  </p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Accessories/Boot  */}
                      <Accordion
                        type='single'
                        defaultValue='Accessories/Boot'
                        collapsible
                        className='w-full'
                      >
                        <AccordionItem value='Accessories/Boot'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>
                              Accessories/Boot
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      {/* Lamps  */}
                      <Accordion type='single' defaultValue='Lamps' collapsible className='w-full'>
                        <AccordionItem value='Lamps'>
                          <AccordionTrigger
                            className={
                              'dark:border-b-input rounded-none border-b border-b-[#BEBEBE] py-1'
                            }
                          >
                            <span className='text-heading text-lg font-semibold'>Lamps</span>
                          </AccordionTrigger>
                          <AccordionContent className={'mt-8'}>
                            <div>
                              {roadwothiness.map((item, index) => (
                                <div className='mb-2 flex items-center gap-2' key={item.value}>
                                  <Checkbox
                                    className={'rounded-full !border-green-500 !bg-green-500'}
                                    defaultChecked={true}
                                  />
                                  <p className='text-small font-semibold'>{item.title}</p>
                                  <CircleChevronRight size={13} />
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
}

const inspections = [
  {
    deliveryId: '1004',
    Date: 'Today | 12:00 PM',
    customer: 'John Doe',
    status: 'Open',
    total: 'Zk 1,000.00',
  },
  {
    deliveryId: '1005',
    Date: 'Today | 12:00 PM',
    customer: 'Jane Smith',
    status: 'Estimated Sent',
    total: 'Zk 1,500.00',
  },
  {
    deliveryId: '1006',
    Date: 'Today | 12:00 PM',
    customer: 'Alice Johnson',
    status: 'Open',
    total: 'Zk 2,000.00',
  },
  {
    deliveryId: '1007',
    Date: 'Today | 12:00 PM',
    customer: 'Bob Brown',
    status: 'Open',
    total: 'Zk 2,500.00',
  },
  {
    deliveryId: '1008',
    Date: 'Today | 12:00 PM',
    customer: 'Charlie Davis',
    status: 'Open',
    total: 'Zk 3,000.00',
  },
];

const roadwothiness = [
  { title: 'Fitness valid', value: 'fitness-valid' },
  { title: 'Roadworthy', value: 'roadworthy' },
  { title: 'Insurance valid', value: 'insurance-valid' },
  { title: 'Registration valid', value: 'registration-valid' },
  { title: 'No accident history', value: 'no-accident-history' },
  { title: 'No theft history', value: 'no-theft-history' },
];
