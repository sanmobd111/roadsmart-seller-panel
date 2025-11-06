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
import { Check, ChevronUp } from 'lucide-react';
import Image from 'next/image';
import { countries } from './business-information';

const days = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'));
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const years = Array.from({ length: 100 }, (_, i) => String(new Date().getFullYear() - i));

export default function SellerInformation({ formData, updateFormData, onNext, onPrevious }) {
  return (
    <div>
      <div className='border-border mb-5 flex justify-between border-b'>
        <h2 className='text-heading pb-3 text-3xl font-bold'>Primary contact person Information</h2>
        <ChevronUp className='text-paragraph cursor-pointer' />
      </div>

      <div className='border-border rounded-lg border p-4 lg:px-10'>
        <div className='space-y-6'>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
            <div>
              <label className='text-paragraph mb-2 block text-sm'>First name</label>
              <input
                type='text'
                className='border-border h-10 w-full rounded-md border px-3'
                value={formData.firstName}
                onChange={(e) => updateFormData({ firstName: e.target.value })}
              />
            </div>
            <div>
              <label className='text-paragraph mb-2 block text-sm'>Last name</label>
              <input
                type='text'
                className='border-border h-10 w-full rounded-md border px-3'
                value={formData.lastName}
                onChange={(e) => updateFormData({ lastName: e.target.value })}
              />
            </div>
            <div>
              <label className='text-paragraph mb-2 block text-sm'>Middle name</label>
              <input
                type='text'
                className='border-border h-10 w-full rounded-md border px-3'
                value={formData.middleName}
                onChange={(e) => updateFormData({ middleName: e.target.value })}
              />
            </div>
          </div>

          <div>
            <p className='-mt-3 mb-4 text-sm font-semibold'>
              Enter your complete name, as it appears on the passport or ID
            </p>

            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div>
                <label className='text-paragraph mb-2 block text-sm'>Country of citizenship</label>
                <Select defaultValue='Zambia'>
                  <SelectTrigger className='border-border mt-1 !h-10 w-full shadow-none'>
                    <SelectValue placeholder='Select country' />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.name} value={country.name}>
                        <div className='flex items-center space-x-2'>
                          <Image
                            src={country.flag}
                            alt={country.name}
                            width={20}
                            height={20}
                            className='aspect-square rounded-full'
                          />
                          <span>{country.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <br />
              <div>
                <label className='text-paragraph mb-2 block text-sm'>Country of birth</label>
                <Select defaultValue='Zambia'>
                  <SelectTrigger className='border-border mt-1 !h-10 w-full shadow-none'>
                    <SelectValue placeholder='Select country' />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.name} value={country.name}>
                        <div className='flex items-center space-x-2'>
                          <Image
                            src={country.flag}
                            alt={country.name}
                            width={20}
                            height={20}
                            className='aspect-square rounded-full'
                          />
                          <span>{country.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className='text-paragraph mb-2 block text-sm'>Date of birth</label>
                <div className='flex h-10 items-center rounded-md border'>
                  {/* Day */}
                  <Select
                    value={formData.birthDate.day}
                    defaultValue='01'
                    onValueChange={(val) =>
                      updateFormData({ birthDate: { ...formData.birthDate, day: val } })
                    }
                  >
                    <SelectTrigger className='!h-8 w-full rounded-md border-none px-3 shadow-none'>
                      <SelectValue placeholder='Day' />
                    </SelectTrigger>
                    <SelectContent>
                      {days.map((day) => (
                        <SelectItem key={day} value={day}>
                          {day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Month */}
                  <Select
                    value={formData.birthDate.month}
                    onValueChange={(val) =>
                      updateFormData({ birthDate: { ...formData.birthDate, month: val } })
                    }
                  >
                    <SelectTrigger className='border-border !h-8 w-full rounded-none !border-y-0 px-3 shadow-none'>
                      <SelectValue placeholder='Month' />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Year */}
                  <Select
                    value={formData.birthDate.year}
                    onValueChange={(val) =>
                      updateFormData({ birthDate: { ...formData.birthDate, year: val } })
                    }
                  >
                    <SelectTrigger className='!h-8 w-full rounded-md border-none px-3 shadow-none'>
                      <SelectValue placeholder='Year' />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((year) => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div>
                <label className='text-paragraph mb-2 block text-sm'>Identity proof</label>
                <div className='relative'>
                  <Select
                    value={formData.identityProof}
                    onValueChange={(val) => updateFormData({ identityProof: val })}
                  >
                    <SelectTrigger className='border-border h-10 w-full rounded-md border px-3'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='National ID'>National ID</SelectItem>
                      <SelectItem value='Passport'>Passport</SelectItem>
                      <SelectItem value='Driver License'>Driver License</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className='text-paragraph mb-2 block text-sm'>Country of issue</label>
                <Select defaultValue='Zambia'>
                  <SelectTrigger className='border-border mt-1 !h-10 w-full shadow-none'>
                    <SelectValue placeholder='Select country' />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.name} value={country.name}>
                        <div className='flex items-center space-x-2'>
                          <Image
                            src={country.flag}
                            alt={country.name}
                            width={20}
                            height={20}
                            className='aspect-square rounded-full'
                          />
                          <span>{country.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div>
                <label className='text-paragraph mb-2 block text-sm'>National ID number</label>
                <div className='relative'>
                  <Input
                    type='text'
                    className='border-border h-10 w-full rounded-md border px-3'
                    value={formData.identityNumber}
                    onChange={(e) => updateFormData({ identityNumber: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className='text-paragraph mb-2 block text-sm'>Date of expiry</label>
                <div className='flex h-10 items-center rounded-md border'>
                  {/* Day */}
                  <Select
                    value={formData.birthDate.day}
                    defaultValue='01'
                    onValueChange={(val) =>
                      updateFormData({ birthDate: { ...formData.birthDate, day: val } })
                    }
                  >
                    <SelectTrigger className='!h-8 w-full rounded-md border-none px-3 shadow-none'>
                      <SelectValue placeholder='Day' />
                    </SelectTrigger>
                    <SelectContent>
                      {days.map((day) => (
                        <SelectItem key={day} value={day}>
                          {day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Month */}
                  <Select
                    value={formData.birthDate.month}
                    onValueChange={(val) =>
                      updateFormData({ birthDate: { ...formData.birthDate, month: val } })
                    }
                  >
                    <SelectTrigger className='border-border !h-8 w-full rounded-none !border-y-0 px-3 shadow-none'>
                      <SelectValue placeholder='Month' />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Year */}
                  <Select
                    value={formData.birthDate.year}
                    onValueChange={(val) =>
                      updateFormData({ birthDate: { ...formData.birthDate, year: val } })
                    }
                  >
                    <SelectTrigger className='!h-8 w-full rounded-md border-none px-3 shadow-none'>
                      <SelectValue placeholder='Year' />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((year) => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className='mb-4 flex items-center justify-between'>
              <h3 className='text-base font-semibold'>Residential address</h3>
              <span className='text-primary text-sm'>View all saved address</span>
            </div>

            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <Select defaultValue='Zambia'>
                <SelectTrigger className='border-border mt-1 !h-10 w-full shadow-none'>
                  <SelectValue placeholder='Select country' />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.name} value={country.name}>
                      <div className='flex items-center space-x-2'>
                        <Image
                          src={country.flag}
                          alt={country.name}
                          width={20}
                          height={20}
                          className='aspect-square rounded-full'
                        />
                        <span>{country.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div>
                <input
                  type='text'
                  className='border-border h-10 w-full rounded-md border px-3'
                  placeholder='00000'
                  value={formData.address.zipCode}
                  onChange={(e) =>
                    updateFormData({
                      address: { ...formData.address, zipCode: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div>
                <input
                  type='text'
                  className='border-border h-10 w-full rounded-md border px-3'
                  placeholder='Lorem Ipsum'
                  value={formData.address.addressLine1}
                  onChange={(e) =>
                    updateFormData({
                      address: { ...formData.address, addressLine1: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <input
                  type='text'
                  className='border-border h-10 w-full rounded-md border px-3'
                  placeholder='Address Line 2'
                  value={formData.address.addressLine2}
                  onChange={(e) =>
                    updateFormData({
                      address: { ...formData.address, addressLine2: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div>
                <input
                  type='text'
                  className='border-border bg-primary-light h-10 w-full rounded-md border px-3'
                  placeholder='Lorem Ipsum'
                  value={formData.address.addressLine1}
                  onChange={(e) =>
                    updateFormData({
                      address: { ...formData.address, addressLine1: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <input
                  type='text'
                  className='bg-primary/5 h-10 w-full rounded-md border-none px-3'
                  placeholder='Lusaka'
                  value={formData.address.city}
                  onChange={(e) =>
                    updateFormData({
                      address: { ...formData.address, city: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div>
            <div className='flex items-center'>
              <Label className='text-paragraph block text-sm'>Phone number for verification</Label>
              <div className='ml-4 flex items-center'>
                <RadioGroup
                  defaultValue={formData.phoneNumber}
                  onValueChange={(value) => updateFormData({ phoneNumber: value })}
                >
                  <div className='flex items-center gap-1'>
                    <RadioGroupItem defaultChecked value={formData.phoneNumber} id='r1' />
                    <Label
                      className='!font-semibold text-gray-900 dark:text-gray-300'
                      htmlFor={formData.phoneNumber}
                    >
                      {formData.phoneNumber}
                    </Label>
                  </div>
                </RadioGroup>

                <span className='text-primary ml-2 text-sm'>(Change number)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='border-border mt-6 rounded-lg border p-4 lg:px-10'>
        <h3 className='mb-4 text-base font-semibold'>
          Lorem Ipsum is simply dummy text of the printing
        </h3>
        <div className='space-y-2'>
          <div className='flex items-center space-x-2'>
            <Check className='aspect-square h-4 w-4 rounded-full bg-[#66bc44] p-1 text-white' />
            <span className='text-paragraph'>Lorem Ipsum is simply dummy text</span>
          </div>
          <div className='flex items-center space-x-2'>
            <Check className='aspect-square h-4 w-4 rounded-full bg-[#66bc44] p-1 text-white' />
            <span className='text-paragraph'>Lorem Ipsum is simply dummy text of the printing</span>
          </div>
        </div>
      </div>

      <div className='border-border mt-6 rounded-lg border p-4 lg:px-10'>
        <h3 className='mb-4 text-base font-semibold'>
          Lorem Ipsum is simply dummy text of the printing
        </h3>
        <RadioGroup defaultValue='yes'>
          <div className='flex items-center gap-12'>
            <div className='flex items-center gap-1'>
              <RadioGroupItem defaultChecked value='yes' id='yes' />
              <Label className='text-gray-900 dark:text-gray-300' htmlFor='yes'>
                Yes
              </Label>
            </div>

            <div className='flex items-center gap-2'>
              <RadioGroupItem value='no' id='no' />
              <Label className='text-gray-900 dark:text-gray-300' htmlFor='no'>
                No
              </Label>
            </div>
          </div>
        </RadioGroup>
      </div>

      <div className='mt-6 flex items-center'>
        <input type='checkbox' className='text-primary h-4 w-4 rounded border-2 border-gray-300' />
        <span className='text-paragraph ml-2'>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </span>
      </div>

      <div className='mt-8 flex gap-4'>
        <Button
          variant='outline'
          onClick={onPrevious}
          className='rounded-md px-6 py-3 md:w-auto lg:px-22 lg:py-6'
        >
          Previous
        </Button>
        <Button onClick={onNext} className='rounded-md px-6 py-3 md:w-auto lg:px-24 lg:py-6'>
          Next
        </Button>
      </div>
    </div>
  );
}
