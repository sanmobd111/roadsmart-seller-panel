'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon } from 'lucide-react';
import { ChevronDown, Search, Star, Eye, MessageSquare, Bell, User } from 'lucide-react';
import { BasicDashboardHeader } from '../../components/dashboard-header';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { format } from 'date-fns';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/ui/modal';

export default function page() {
  const [selectedProduct, setSelectedProduct] = useState('Product 1');
  const [selectedStatus, setSelectedStatus] = useState('Active');
  const [showActionDropdown, setShowActionDropdown] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [fromDate, setFromDate] = useState();
  const [toDate, setToDate] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const reviews = [
    {
      id: 1,
      date: '12 Oct 2024',
      rating: 5,
      order: '113-6738865-09',
      review: 'Good quality and affordable',
    },
    {
      id: 2,
      date: '12 Oct 2024',
      rating: 5,
      order: '114-0957237',
      review: 'Very fast shipping',
    },
  ];

  return (
    <>
      {/* Header */}
      <BasicDashboardHeader title='Feedback Profile' />

      {/* Main Content */}
      <>
        <div className='card-box mb-6'>
          {/* Review Table Header */}
          <div className='border-border mb-4 border-b'>
            <div className='flex items-center justify-between pb-4'>
              <h2 className='text-lg font-medium'>Review table</h2>
              <div className='relative lg:w-120'>
                <Search className='text-primary absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform' />
                <Input
                  type='text'
                  placeholder='Search by product or customer'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className='border-border !h-10 pl-10 shadow-none'
                />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div>
            <div className='grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2'>
              {/* Products Dropdown */}
              <div>
                <label className='text-paragraph mb-2 block text-sm font-medium'>Products</label>
                <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                  <SelectTrigger className='border-border !h-10 w-full shadow-none'>
                    <SelectValue placeholder='Select a product' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Product 1'>Product 1</SelectItem>
                    <SelectItem value='Product 2'>Product 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Status Dropdown */}
              <div>
                <label className='text-paragraph mb-2 block text-sm font-medium'>
                  Choose status
                </label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className='border-border !h-10 w-full shadow-none'>
                    <SelectValue placeholder='Select status' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Active'>Active</SelectItem>
                    <SelectItem value='Inactive'>Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* From Date Picker */}
              <div>
                <label className='text-paragraph mb-2 block text-sm font-medium'>From</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className='border-border flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-sm'>
                      {fromDate ? (
                        <span>{format(fromDate, 'dd/MM/yyyy')}</span>
                      ) : (
                        <span className='text-paragraph'>Pick a date</span>
                      )}
                      <CalendarIcon className='text-paragraph ml-2 h-4 w-4' />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar
                      mode='single'
                      selected={fromDate}
                      onSelect={setFromDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* To Date Picker */}
              <div>
                <label className='text-paragraph mb-2 block text-sm font-medium'>To</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className='border-border flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-sm'>
                      {toDate ? (
                        <span>{format(toDate, 'dd/MM/yyyy')}</span>
                      ) : (
                        <span className='text-paragraph'>Pick a date</span>
                      )}
                      <CalendarIcon className='text-paragraph ml-2 h-4 w-4' />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar mode='single' selected={toDate} onSelect={setToDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className='card-box overflow-x-auto !px-0'>
          <table className='w-full'>
            <thead className='border-border border-b'>
              <tr>
                <th className='text-paragraph px-6 py-3 text-left text-xs font-medium tracking-wider uppercase'>
                  Date
                </th>
                <th className='text-paragraph px-6 py-3 text-left text-xs font-medium tracking-wider uppercase'>
                  Rating
                </th>
                <th className='text-paragraph px-6 py-3 text-left text-xs font-medium tracking-wider uppercase'>
                  Order
                </th>
                <th className='text-paragraph px-6 py-3 text-left text-xs font-medium tracking-wider uppercase'>
                  Review
                </th>
                <th className='text-paragraph px-6 py-3 text-right text-xs font-medium tracking-wider uppercase'>
                  Action
                </th>
              </tr>
            </thead>
            <tbody className='divide-border divide-y'>
              {reviews.map((review, index) => (
                <tr key={review.id} className='hover:bg-gray-50 dark:hover:bg-gray-700'>
                  <td className='px-6 py-4 text-sm whitespace-nowrap'>{review.date}</td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center gap-1'>
                      <Star className='fill-primary text-primary h-4 w-4' />
                      <span className='text-sm font-medium'>{review.rating}</span>
                    </div>
                  </td>
                  <td className='px-6 py-4 text-sm whitespace-nowrap'>{review.order}</td>
                  <td className='text-paragraph px-6 py-4 text-sm'>{review.review}</td>
                  <td className='px-6 py-4 text-right text-sm font-medium whitespace-nowrap'>
                    <div className='relative'>
                      <button
                        onClick={() =>
                          setShowActionDropdown(showActionDropdown === index ? null : index)
                        }
                        className='focus:ring-primary inline-flex items-center gap-2 rounded-md border border-gray-300 px-3 py-1 text-sm focus:ring-2 focus:outline-none'
                      >
                        More Actions
                        <ChevronDown className='h-4 w-4' />
                      </button>
                      {showActionDropdown === index && (
                        <div className='absolute top-full right-0 z-30 mt-1 w-48 rounded-md bg-gray-50 shadow-lg dark:bg-gray-800'>
                          <div className='py-1'>
                            <button
                              onClick={() => {
                                setIsOpen(true);
                                setShowActionDropdown(null);
                              }}
                              className='text-paragraph flex w-full items-center gap-2 px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-600'
                            >
                              <Eye className='text-primary h-4 w-4' />
                              View feedback
                            </button>
                            <button className='text-paragraph flex w-full items-center gap-2 px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-600'>
                              <MessageSquare className='text-primary h-4 w-4' />
                              Request feedback
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <ModalHeader
          title='Review ID #00'
          className='border-border/50 border-b font-semibold not-last:text-base'
        />

        <ModalBody className=''>
          <div className=''>
            <div className='mb-6'>
              <div className='mb-4 text-2xl font-bold'>5.0/5</div>
              <div className='mb-4 flex gap-1'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className='fill-primary text-primary h-5 w-5' />
                ))}
              </div>
            </div>
            <div className='mb-6'>
              <p className='text-paragraph text-sm leading-relaxed font-medium'>
                "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry."
              </p>
            </div>

            <div className='text-paragraph text-sm'>Philip28</div>
            <div className='p-6'></div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
}
