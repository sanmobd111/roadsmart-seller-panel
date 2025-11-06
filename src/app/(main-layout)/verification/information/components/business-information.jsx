'use client';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ChevronUp } from 'lucide-react';
import zambiaFlag from '@/assets/images/zambia.png';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export const countries = [
  { code: '+260', name: 'Zambia', flag: zambiaFlag },
  { code: '+1', name: 'United States', flag: zambiaFlag },
  { code: '+44', name: 'United Kingdom', flag: zambiaFlag },
  { code: '+91', name: 'India', flag: zambiaFlag },
  { code: '+234', name: 'Nigeria', flag: zambiaFlag },
];

export default function BusinessInformation({ formData, updateFormData, onNext }) {
  return (
    <div>
      <div className='border-border mb-5 flex justify-between border-b'>
        <h2 className='text-heading pb-3 text-3xl font-bold'>Business Information</h2>
        <ChevronUp className='text-paragraph cursor-pointer' />
      </div>

      <div className='border-border rounded-lg border p-4 lg:px-10'>
        <div className='space-y-6'>
          <div>
            <label className='text-paragraph mb-2 block text-sm'>
              Business name, used to register with your state or federal government
            </label>
            <input
              type='text'
              className='border-border h-10 w-full rounded-md border px-3'
              value={formData.name}
              onChange={(e) => updateFormData({ name: e.target.value })}
            />
          </div>

          <div>
            <label className='text-paragraph mb-2 block text-sm'>Company registration number</label>
            <input
              type='text'
              className='border-border h-10 w-full rounded-md border px-3'
              value={formData.registrationNumber}
              onChange={(e) => updateFormData({ registrationNumber: e.target.value })}
            />
          </div>

          <div>
            <h3 className='text-heading border-border mb-4 border-b pb-1 text-base font-semibold'>
              Registered business address
            </h3>

            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              <div>
                <label className='text-paragraph mb-2 block text-sm'>Country</label>
                <Select defaultValue='Zambia'>
                  <SelectTrigger className='bg-primary/5 mt-1 !h-10 w-full border-none shadow-none'>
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
                <label className='text-paragraph mb-2 block text-sm'>Zip/Postal code</label>
                <input
                  type='text'
                  className='border-border h-10 w-full rounded-md border px-3'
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
                <label className='text-paragraph mb-2 block text-sm'>Address Line 1</label>
                <input
                  type='text'
                  className='border-border h-10 w-full rounded-md border px-3'
                  value={formData.address.addressLine1}
                  onChange={(e) =>
                    updateFormData({
                      address: { ...formData.address, addressLine1: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <label className='text-paragraph mb-2 block text-sm'>Address Line 2</label>
                <input
                  type='text'
                  className='border-border h-10 w-full rounded-md border px-3'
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
                <label className='text-paragraph mb-2 block text-sm'>City/Town</label>
                <input
                  type='text'
                  className='border-border h-10 w-full rounded-md border px-3'
                  value={formData.address.city}
                  onChange={(e) =>
                    updateFormData({
                      address: { ...formData.address, city: e.target.value },
                    })
                  }
                />
              </div>

              <div>
                <label className='text-paragraph mb-2 block text-sm'>State/Region</label>
                <input
                  type='text'
                  className='border-border h-10 w-full rounded-md border px-3'
                  value={formData.address.state}
                  onChange={(e) =>
                    updateFormData({
                      address: { ...formData.address, state: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div>
            <div className='flex items-center'>
              <label className='text-paragraph block text-sm'>Phone number for verification</label>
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

          <div className='pt-4'>
            <Button onClick={onNext} className='rounded-md px-6 py-3 md:w-auto lg:px-24 lg:py-6'>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
