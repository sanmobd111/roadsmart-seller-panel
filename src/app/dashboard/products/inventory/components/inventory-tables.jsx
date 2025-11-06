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
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  ChevronDown,
  ChevronsUpDown,
  PlusCircle,
  Search,
  Trash2,
} from 'lucide-react';
import * as React from 'react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Select, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SelectContent } from '@radix-ui/react-select';
import Image from 'next/image';

const sortOptions = [
  { id: 'inventory-title', label: 'inventory title' },
  { id: 'created', label: 'Created' },
  { id: 'updated', label: 'Updated' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'inventory-type', label: 'inventory type' },
  { id: 'publishing-error', label: 'Publishing error' },
  { id: 'vendor', label: 'Vendor' },
];

export function InventoryTable() {
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedInventories, setSelectedInventories] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('inventory-title');
  const [sortDirection, setSortDirection] = React.useState('newest-first');
  const [searchQuery, setSearchQuery] = React.useState('');

  // Filter inventory based on active tab
  const filteredInventories = React.useMemo(() => {
    if (activeTab === 'All') return inventories;
    return inventories.filter((product) =>
      activeTab === 'Stock'
        ? product.available !== 0
        : activeTab === 'StockOut'
          ? product.available === 0
          : true,
    );
  }, [activeTab, inventories]);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedInventories(filteredInventories.map((p) => p.id));
    } else {
      setSelectedInventories([]);
    }
  };

  // Handle individual product selection
  const handleSelectProduct = (id, checked) => {
    if (checked) {
      setSelectedInventories((prev) => [...prev, id]);
    } else {
      setSelectedInventories((prev) => prev.filter((productId) => productId !== id));
    }
  };

  return (
    <div className='w-full'>
      {/* controls  */}
      <div className='mb-3 flex w-full flex-wrap items-center gap-2 md:justify-end'>
        <Button variant='outline' size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
          Export
        </Button>
        <Button variant='outline' size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
          Import
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger className='!border-none'>
            <Button size='sm' className='!h-9 !rounded-xl px-2 lg:w-[128px]'>
              More Actions
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem disabled={selectedInventories.length === 0}>
              Delete Selected
            </DropdownMenuItem>
            <DropdownMenuItem>Download Template</DropdownMenuItem>
            <DropdownMenuItem>Manage Columns</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className='flex flex-col justify-start gap-4 px-4 py-2 lg:flex-row lg:items-center'>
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
            variant={activeTab === 'Stock' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'Stock' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('Stock')}
          >
            Stock
          </Button>
          <Button
            variant={activeTab === 'StockOut' ? 'default' : 'ghost'}
            size='sm'
            className={cn(
              'rounded-md px-3.5 text-sm font-medium',
              activeTab === 'StockOut' ? 'bg-primary hover:bg-primary/90 text-white' : '',
            )}
            onClick={() => setActiveTab('StockOut')}
          >
            Stock Out
          </Button>
        </div>
        <div className='flex flex-col gap-2 sm:flex-row sm:items-center lg:ml-auto'>
          <div className='flex items-center gap-2'>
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
                  <span className='mt-1.5 inline-block cursor-pointer'>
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
      </div>
      <DataTable className='overflow-hidden rounded-xl md:rounded-[24px]'>
        <DataTableContent>
          <DataTableHeader>
            <DataTableRow isHeader>
              <DataTableHead className='w-[40px] pl-5 sm:pl-10'>
                <Checkbox
                  checked={
                    selectedInventories.length === filteredInventories.length &&
                    filteredInventories.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </DataTableHead>
              <DataTableHead></DataTableHead>
              <DataTableHead>Product</DataTableHead>
              <DataTableHead>SKU</DataTableHead>
              <DataTableHead>
                <Popover>
                  <PopoverTrigger>
                    <div className='flex items-center gap-1'>
                      <span>Unavailable</span>
                      <ArrowUpDown size={18} />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent align='end'>
                    <p className='mb-3.5 font-semibold'>Unavailable Inventory</p>
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between gap-3'>
                        <p>Damaged</p>
                        <Popover>
                          <PopoverTrigger>
                            <div className='text-primary border-primary flex items-center gap-2 rounded-lg border px-2 py-1'>
                              <span>0</span>
                              <ChevronDown size={18} />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent align='start'>
                            <div className='space-y-4'>
                              <div className='text-paragraph flex cursor-pointer items-center gap-2 font-medium'>
                                <PlusCircle size={18} />
                                <span>Add Inventory</span>
                              </div>
                              <div className='text-small flex cursor-pointer items-center gap-2'>
                                <ArrowRight size={18} />
                                <span>Move to available</span>
                              </div>
                              <div className='text-small flex cursor-pointer items-center gap-2'>
                                <Trash2 size={18} />
                                <span>Delete Inventory</span>
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className='flex items-center justify-between gap-3'>
                        <p>Quality control</p>
                        <Popover>
                          <PopoverTrigger>
                            <div className='text-primary border-primary flex items-center gap-2 rounded-lg border px-2 py-1'>
                              <span>0</span>
                              <ChevronDown size={18} />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent align='start'>
                            <div className='space-y-4'>
                              <div className='text-paragraph flex cursor-pointer items-center gap-2 font-medium'>
                                <PlusCircle size={18} />
                                <span>Add Inventory</span>
                              </div>
                              <div className='text-small flex cursor-pointer items-center gap-2'>
                                <ArrowRight size={18} />
                                <span>Move to available</span>
                              </div>
                              <div className='text-small flex cursor-pointer items-center gap-2'>
                                <Trash2 size={18} />
                                <span>Delete Inventory</span>
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className='flex items-center justify-between gap-3'>
                        <p>Safety stock</p>
                        <Popover>
                          <PopoverTrigger>
                            <div className='text-primary border-primary flex items-center gap-2 rounded-lg border px-2 py-1'>
                              <span>0</span>
                              <ChevronDown size={18} />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent align='start'>
                            <div className='space-y-4'>
                              <Popover>
                                <PopoverTrigger>
                                  <div className='text-paragraph flex cursor-pointer items-center gap-2 font-medium'>
                                    <PlusCircle size={18} />
                                    <span>Add Inventory</span>
                                  </div>
                                </PopoverTrigger>
                                <PopoverContent align='start'>
                                  <p className='mb-3.5 font-semibold'>Add Safety Stock</p>
                                  <div>
                                    <Label
                                      htmlFor='quantity'
                                      className={'text-paragraph text-sm !font-medium'}
                                    >
                                      Quantity
                                    </Label>
                                    <Input
                                      id='quantity'
                                      type='number'
                                      placeholder='0'
                                      className='mt-1 w-full'
                                      defaultValue={0}
                                    />
                                    <p className='text-small text-sm'>Move to up</p>
                                  </div>
                                </PopoverContent>
                              </Popover>
                              <Popover>
                                <PopoverTrigger>
                                  <div className='text-small flex cursor-pointer items-center gap-2'>
                                    <ArrowRight size={18} />
                                    <span>Move to available</span>
                                  </div>
                                </PopoverTrigger>
                                <PopoverContent align='start'>
                                  <p className='mb-3.5 font-semibold'>
                                    Move Safety Stock to Quantity
                                  </p>
                                  <div>
                                    <Label
                                      htmlFor='sstoquantity'
                                      className={'text-paragraph text-sm !font-medium'}
                                    >
                                      Quantity
                                    </Label>
                                    <Input
                                      id='sstoquantity'
                                      type='number'
                                      placeholder='0'
                                      className='mt-1 w-full'
                                      defaultValue={0}
                                    />
                                    <p className='text-small text-sm'>Move up to 4</p>
                                  </div>
                                </PopoverContent>
                              </Popover>
                              <Popover>
                                <PopoverTrigger>
                                  <div className='text-small flex cursor-pointer items-center gap-2'>
                                    <Trash2 size={18} />
                                    <span>Delete Inventory</span>
                                  </div>
                                </PopoverTrigger>
                                <PopoverContent align='start'>
                                  <p className='mb-3.5 font-semibold'>Delete safety stock</p>
                                  <div>
                                    <Label
                                      htmlFor='deleteQuantity'
                                      className={'text-paragraph text-sm !font-medium'}
                                    >
                                      Quantity
                                    </Label>
                                    <Input
                                      id='deleteQuantity'
                                      type='number'
                                      placeholder='0'
                                      className='mt-1 w-full'
                                      defaultValue={0}
                                    />
                                    <p className='text-small text-sm'>Delete up to 4</p>
                                  </div>
                                </PopoverContent>
                              </Popover>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className='flex items-center justify-between gap-3'>
                        <p>Other</p>
                        <Popover>
                          <PopoverTrigger>
                            <div className='text-primary border-primary flex items-center gap-2 rounded-lg border px-2 py-1'>
                              <span>0</span>
                              <ChevronDown size={18} />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent align='start'>
                            <div className='space-y-4'>
                              <div className='text-paragraph flex cursor-pointer items-center gap-2 font-medium'>
                                <PlusCircle size={18} />
                                <span>Add Inventory</span>
                              </div>
                              <div className='text-small flex cursor-pointer items-center gap-2'>
                                <ArrowRight size={18} />
                                <span>Move to available</span>
                              </div>
                              <div className='text-small flex cursor-pointer items-center gap-2'>
                                <Trash2 size={18} />
                                <span>Delete Inventory</span>
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </DataTableHead>
              <DataTableHead>
                <Popover>
                  <PopoverTrigger>
                    <div className='flex items-center gap-1'>
                      <span>Committed</span>
                      <ArrowUpDown size={18} />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent align='end'>
                    <p className='mb-3 font-semibold'>Orders</p>
                    <div>
                      <p className='flex items-center justify-between gap-2 text-sm'>
                        <span className='text-primary cursor-pointer underline'>#1001</span>
                        <span className='text-paragraph'>1</span>
                      </p>
                    </div>
                  </PopoverContent>
                </Popover>
              </DataTableHead>
              <DataTableHead>
                <Popover>
                  <PopoverTrigger>
                    <div className='flex items-center gap-1'>
                      <span>Available</span>
                      <ArrowUpDown size={18} />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent align='end'>
                    <div className='space-y-5'>
                      <Select defaultValue='adjust-available'>
                        <SelectTrigger
                          customArrow={<ChevronsUpDown size={18} className='opacity-50' />}
                          className={'w-full'}
                        >
                          <SelectValue placeholder='Select an option' />
                        </SelectTrigger>
                        <SelectContent portal className='bg-white dark:bg-zinc-900'>
                          <SelectItem value='adjust-available'>Adjust Available</SelectItem>
                          <SelectItem value='move-to-unavailable'>Move to Unavailable</SelectItem>
                        </SelectContent>
                      </Select>
                      <div>
                        <Label
                          htmlFor='adjust-available'
                          className={'text-paragraph mb-2 !text-sm !font-medium'}
                        >
                          Adjust By
                        </Label>
                        <Input
                          id='adjust-available'
                          type='number'
                          placeholder='0'
                          className='mt-1 w-full'
                          defaultValue={0}
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor='reason'
                          className={'text-paragraph mb-2 !text-sm !font-medium'}
                        >
                          Reason
                        </Label>
                        <Select defaultValue='correction'>
                          <SelectTrigger
                            customArrow={<ChevronsUpDown size={18} className='opacity-50' />}
                            className={'w-full'}
                          >
                            <SelectValue placeholder='Select an option' />
                          </SelectTrigger>
                          <SelectContent portal className='bg-white dark:bg-zinc-900'>
                            <SelectItem value='correction'>Correction (Default)</SelectItem>
                            <SelectItem value='count'>Count</SelectItem>
                            <SelectItem value='receive'>Received</SelectItem>
                            <SelectItem value='return-restock'>Return restock</SelectItem>
                            <SelectItem value='damage'>Damage</SelectItem>
                            <SelectItem value='theft-loss'>Theft or Loss</SelectItem>
                            <SelectItem value='promotion-donation'>
                              Promotion or Donation
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </DataTableHead>
              <DataTableHead className='whitespace-nowrap'>
                <Popover>
                  <PopoverTrigger>
                    <div className='flex items-center gap-1'>
                      <span>On Hold</span>
                      <ArrowUpDown size={18} />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent align='end'>
                    <div className='space-y-5'>
                      <div>
                        <Label
                          htmlFor='adjust-available'
                          className={'text-paragraph mb-2 !text-sm !font-medium'}
                        >
                          Adjust By
                        </Label>
                        <Input
                          id='adjust-available'
                          type='number'
                          placeholder='0'
                          className='mt-1 w-full'
                          defaultValue={0}
                        />
                        <p className='text-small mt-1.5 text-xs'>(Original quantity: 0)</p>
                      </div>
                      <div>
                        <Label
                          htmlFor='reason'
                          className={'text-paragraph mb-2 !text-sm !font-medium'}
                        >
                          Reason
                        </Label>
                        <Select defaultValue='correction'>
                          <SelectTrigger
                            customArrow={<ChevronsUpDown size={18} className='opacity-50' />}
                            className={'w-full'}
                          >
                            <SelectValue placeholder='Select an option' />
                          </SelectTrigger>
                          <SelectContent portal className='bg-white dark:bg-zinc-900'>
                            <SelectItem value='correction'>Correction (Default)</SelectItem>
                            <SelectItem value='count'>Count</SelectItem>
                            <SelectItem value='receive'>Received</SelectItem>
                            <SelectItem value='return-restock'>Return restock</SelectItem>
                            <SelectItem value='damage'>Damage</SelectItem>
                            <SelectItem value='theft-loss'>Theft or Loss</SelectItem>
                            <SelectItem value='promotion-donation'>
                              Promotion or Donation
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </DataTableHead>
            </DataTableRow>
          </DataTableHeader>
          <DataTableBody>
            {filteredInventories.map((inventory, index) => (
              <DataTableRow
                key={inventory.id}
                className={filteredInventories?.length === index + 1 ? 'border-none' : ''}
              >
                <DataTableCell className='w-[40px] pl-5 sm:pl-10'>
                  <Checkbox
                    checked={selectedInventories.includes(inventory.id)}
                    onCheckedChange={(checked) => handleSelectProduct(inventory.id, !!checked)}
                  />
                </DataTableCell>
                <DataTableCell className='min-w-[100px]'>
                  <Image
                    src={carImage}
                    alt={inventory.name}
                    className='h-14 !w-20 rounded-md bg-gray-50 object-contain p-2 dark:bg-gray-900'
                  />
                </DataTableCell>
                <DataTableCell className='max-w-96 truncate'>{inventory.name}</DataTableCell>
                <DataTableCell className='max-w-96 truncate'>{inventory.sku}</DataTableCell>
                <DataTableCell>{inventory.unavailable}</DataTableCell>
                <DataTableCell>{inventory.committed}</DataTableCell>
                <DataTableCell
                  onDoubleClick={(e) => e.target.setAttribute('contentEditable', true)}
                >
                  {inventory.available}
                </DataTableCell>
                <DataTableCell>{inventory.onHold}</DataTableCell>
              </DataTableRow>
            ))}
          </DataTableBody>
        </DataTableContent>
      </DataTable>
    </div>
  );
}

const inventories = [
  {
    id: 1,
    name: 'Third Party Liability',
    slug: 'third-party-liability',
    sku: 'TPL-12345',
    unavailable: 2,
    committed: 5,
    available: 10,
    onHold: 1,
  },
  {
    id: 2,
    name: 'Comprehensive Own Damage',
    slug: 'comprehensive-own-damage',
    sku: 'COD-12345',
    unavailable: 1,
    committed: 2,
    available: 0,
    onHold: 0,
  },
  {
    id: 3,
    name: 'Fire and Theft Coverage',
    slug: 'fire-theft-coverage',
    sku: 'FTC-67890',
    unavailable: 0,
    committed: 3,
    available: 12,
    onHold: 2,
  },
  {
    id: 4,
    name: 'Personal Accident Cover',
    slug: 'personal-accident-cover',
    sku: 'PAC-24680',
    unavailable: 4,
    committed: 1,
    available: 0,
    onHold: 0,
  },
  {
    id: 5,
    name: 'Roadside Assistance',
    slug: 'roadside-assistance',
    sku: 'RSA-13579',
    unavailable: 0,
    committed: 0,
    available: 15,
    onHold: 3,
  },
];
