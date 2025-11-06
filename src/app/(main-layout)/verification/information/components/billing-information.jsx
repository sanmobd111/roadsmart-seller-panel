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
import Image from 'next/image';
import { countries } from './business-information';

export default function BillingInformation({ formData, updateFormData, onNext, onPrevious }) {
  return (
    <div>
      <div className='border-border mb-5 flex justify-between border-b'>
        <h2 className='text-heading pb-3 text-3xl font-bold'>Payment Information</h2>
      </div>

      <div>
        <h2 className='text-paragraph -mt-2 mb-4 text-sm'>Credit or debit card details</h2>

        <div className='bg-primary/5 mb-6 rounded-md p-5'>
          <h3 className='mb-2 text-base font-semibold'>
            Lorem Ipsum is simply dummy text of the printing
          </h3>
          <p className='text-paragraph text-sm'>
            Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown
            printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>

        <div className='border-border mb-6 rounded-lg border p-6'>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div>
              <label className='text-paragraph mb-2 block text-sm'>Card number</label>
              <Input
                type='text'
                className='border-border h-10 w-full max-w-[340px] rounded-md border px-3'
                value={formData.cardNumber}
                onChange={(e) => updateFormData({ cardNumber: e.target.value })}
              />
            </div>
            <div className=''>
              <label className='text-paragraph mb-2 block text-sm'>Expires on</label>
              <div className='flex space-x-2'>
                {/* Expiry Month */}
                <div className='w-1/2'>
                  <Select
                    value={formData.expiryMonth}
                    onValueChange={(val) => updateFormData({ expiryMonth: val })}
                  >
                    <SelectTrigger className='border-border !h-10 w-full rounded-md border px-3'>
                      <SelectValue placeholder='Month' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='1'>1</SelectItem>
                      <SelectItem value='2'>2</SelectItem>
                      <SelectItem value='3'>3</SelectItem>
                      <SelectItem value='4'>4</SelectItem>
                      <SelectItem value='5'>5</SelectItem>
                      <SelectItem value='6'>6</SelectItem>
                      <SelectItem value='7'>7</SelectItem>
                      <SelectItem value='8'>8</SelectItem>
                      <SelectItem value='9'>9</SelectItem>
                      <SelectItem value='10'>10</SelectItem>
                      <SelectItem value='11'>11</SelectItem>
                      <SelectItem value='12'>12</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Expiry Year */}
                <div className='w-1/2'>
                  <Select
                    value={formData.expiryYear}
                    onValueChange={(val) => updateFormData({ expiryYear: val })}
                  >
                    <SelectTrigger className='border-border !h-10 w-full rounded-md border px-3'>
                      <SelectValue placeholder='Year' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='2024'>2024</SelectItem>
                      <SelectItem value='2025'>2025</SelectItem>
                      <SelectItem value='2026'>2026</SelectItem>
                      <SelectItem value='2027'>2027</SelectItem>
                      <SelectItem value='2028'>2028</SelectItem>
                      <SelectItem value='2029'>2029</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <div className='mt-4'>
            <label className='text-paragraph mb-2 block text-sm'>Card holder&apos;s name</label>
            <input
              type='text'
              className='border-border h-10 w-full rounded-md border px-3'
              value={formData.cardholderName}
              onChange={(e) => updateFormData({ cardholderName: e.target.value })}
            />
          </div>
        </div>

        <div className='border-border mb-6 rounded-lg border p-6'>
          <h3 className='mb-4 text-base font-semibold'>Billing address</h3>
          <div className='flex items-center'>
            <RadioGroup
              defaultValue={formData.billingAddress}
              onValueChange={(value) => updateFormData({ billingAddress: value })}
            >
              <div className='flex items-center gap-2'>
                <RadioGroupItem defaultChecked value={formData.billingAddress} id='r1' />
                <Label
                  className='text-paragraph text-sm !font-semibold'
                  htmlFor={formData.billingAddress}
                >
                  {formData.billingAddress}
                </Label>
              </div>
            </RadioGroup>
            <span className='text-primary ml-2 text-sm font-medium'>(Add a new address)</span>
          </div>
          <div className='mt-2'>
            <span className='text-paragraph text-sm'>View all saved address</span>
          </div>
        </div>

        <div className='border-border rounded-lg border p-6'>
          <h3 className='mb-4 text-base font-semibold'>Bank account holder name</h3>

          <div className='mb-6 flex items-center space-x-8'>
            <RadioGroup defaultValue='r1' className='flex gap-8'>
              <div className='flex items-center gap-2'>
                <RadioGroupItem id='r3' value='r3' />
                <Label className='text-paragraph text-sm !font-semibold' htmlFor='r3'>
                  Lorem ipsum is simply dummy text
                </Label>
              </div>
              <div className='flex items-center gap-2'>
                <RadioGroupItem id='r2' value='r2' />
                <Label className='text-paragraph text-sm !font-semibold' htmlFor='r2'>
                  Lorem ipsum is simply dummy text
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div>
              <label className='text-paragraph mb-2 block text-sm'>Country</label>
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
              <label className='text-paragraph mb-2 block text-sm'>Card number</label>
              <input
                type='text'
                className='border-border h-10 w-full rounded-md border px-3'
                value={formData.cardNumber}
                onChange={(e) => updateFormData({ cardNumber: e.target.value })}
              />
            </div>
          </div>

          <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div>
              <label className='text-paragraph mb-2 block text-sm'>
                Financial institution name
              </label>
              <input
                type='text'
                className='border-border h-10 w-full rounded-md border px-3'
                value={formData.financialInstitution}
                onChange={(e) => updateFormData({ financialInstitution: e.target.value })}
              />
            </div>

            <div>
              <label className='text-paragraph mb-2 block text-sm'>
                Please specify Financial institution name
              </label>
              <input
                type='text'
                className='border-border h-10 w-full rounded-md border px-3'
                value={formData.financialInstitutionSpecify}
                onChange={(e) => updateFormData({ financialInstitutionSpecify: e.target.value })}
              />
            </div>
          </div>

          <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div>
              <label className='text-paragraph mb-2 block text-sm'>Routing number</label>
              <input
                type='text'
                className='border-border h-10 w-full rounded-md border px-3'
                value={formData.routingNumber}
                onChange={(e) => updateFormData({ routingNumber: e.target.value })}
              />
            </div>

            <div>
              <label className='text-paragraph mb-2 block text-sm'>Bank account number</label>
              <input
                type='text'
                className='border-border h-10 w-full rounded-md border px-3'
                value={formData.bankAccountNumber}
                onChange={(e) => updateFormData({ bankAccountNumber: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      <div className='mt-6 flex gap-4'>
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
