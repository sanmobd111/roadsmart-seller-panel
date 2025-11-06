'use client';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Upload } from 'lucide-react';
import { useState } from 'react';

export default function VerificationInformation({ formData, onNext, onPrevious }) {
  const [frontFile, setFrontFile] = useState(null);
  const [backFile, setBackFile] = useState(null);
  const [addressFile, setAddressFile] = useState(null);
  return (
    <div>
      <div className='border-border mb-5 flex justify-between border-b'>
        <h2 className='text-heading pb-3 text-3xl font-bold'>Identity and address verification</h2>
      </div>

      <div className='border-border mb-6 rounded-lg border p-4 lg:px-10'>
        <h2 className='border-border mb-4 border-b pb-1 text-lg font-medium'>
          Business information
        </h2>

        <div className='grid gap-4 sm:grid-cols-3'>
          <div>
            <p className='mb-2 text-sm font-medium'>Business name</p>
            <p className='text-paragraph text-sm'>Lorem ipsum</p>
          </div>
          <div>
            <p className='mb-2 text-sm font-medium'>Company registration number</p>
            <p className='text-paragraph text-sm'>0000000000</p>
          </div>
          <div>
            <p className='mb-2 text-sm font-medium'>Business address</p>
            <p className='text-paragraph text-sm leading-relaxed'>
              Manchinch Road
              <br />
              Lusaka 10101
              <br />
              Lusaka ZM
            </p>
          </div>
        </div>
      </div>

      <div className='border-border rounded-lg border p-6'>
        <div className='grid gap-8 md:grid-cols-2'>
          <div className='space-y-3'>
            <div className='grid grid-cols-2 justify-center gap-10'>
              <p className='text-right text-sm font-medium'>Business name</p>
              <p className='text-paragraph text-sm'>Lorem Ipsum</p>
            </div>
            <div className='grid grid-cols-2 justify-center gap-10'>
              <p className='text-right text-sm font-medium'>Date of birth</p>
              <p className='text-paragraph text-sm'>00 Feb 0000</p>
            </div>
            <div className='grid grid-cols-2 justify-center gap-10'>
              <p className='text-right text-sm font-medium'>Country of birth</p>
              <p className='text-paragraph text-sm'>Zambia</p>
            </div>
            <div className='grid grid-cols-2 justify-center gap-10'>
              <p className='text-right text-sm font-medium'>Country of citizenship</p>
              <p className='text-paragraph text-sm'>Zambia</p>
            </div>
          </div>

          <div>
            <h3 className='border-border text-paragraph mb-4 border-b pb-1 text-sm font-medium'>
              Identity data
            </h3>
            <div className='space-y-3'>
              <div className='grid grid-cols-2 justify-center gap-10'>
                <p className='text-right text-sm font-medium'>National ID</p>
                <p className='text-paragraph text-sm'>0000000000</p>
              </div>
              <div className='grid grid-cols-2 justify-center gap-10'>
                <p className='text-right text-sm font-medium'>Date of expiry</p>
                <p className='text-paragraph text-sm'>00 Feb 0000</p>
              </div>
              <div className='grid grid-cols-2 justify-center gap-10'>
                <p className='text-right text-sm font-medium'>Country of issue</p>
                <p className='text-paragraph text-sm'>Zambia</p>
              </div>
            </div>
          </div>
        </div>

        <div className='mt-8 space-y-10'>
          {/* National ID Document */}
          <div className='grid grid-cols-1 gap-10 lg:grid-cols-2'>
            <div>
              <h3 className='border-border text-paragraph mb-4 border-b pb-1 text-sm font-medium'>
                National ID document
              </h3>
              <div className='space-y-2'>
                {/* Upload Front Side */}
                <div className='flex items-center justify-end gap-10 lg:gap-16'>
                  <p className='text-small mb-2 text-sm'>Upload front side</p>
                  <div className='relative'>
                    <input
                      type='file'
                      onChange={(e) => setFrontFile(e.target.files?.[0] || null)}
                      className='hidden'
                      id='upload-front'
                    />
                    <label
                      htmlFor='upload-front'
                      className='border-primary bg-primary/5 hover:bg-primary/10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-dashed'
                    >
                      <Upload className='text-primary h-4 w-4' />
                    </label>
                    {frontFile && (
                      <p className='mt-1 truncate text-xs text-gray-500'>{frontFile.name}</p>
                    )}
                  </div>
                </div>

                {/* Upload Back Side */}
                <div className='flex items-center justify-end gap-10 lg:gap-16'>
                  <p className='text-small mb-2 text-sm'>Upload back side</p>
                  <div className='relative'>
                    <input
                      type='file'
                      onChange={(e) => setBackFile(e.target.files?.[0] || null)}
                      className='hidden'
                      id='upload-back'
                    />
                    <label
                      htmlFor='upload-back'
                      className='border-primary bg-primary/5 hover:bg-primary/10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-dashed'
                    >
                      <Upload className='text-primary h-4 w-4' />
                    </label>
                    {backFile && (
                      <p className='mt-1 truncate text-xs text-gray-500'>{backFile.name}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className='border-border text-paragraph mb-4 border-b pb-1 text-sm font-medium'>
                Residential
              </h3>
              <div className='text-paragraph space-y-1 text-sm'>
                <p>Manchinch Road</p>
                <p>Lusaka 10101</p>
                <p>Lusaka ZM</p>
              </div>
            </div>
          </div>

          {/* Proof of Address */}
          <div>
            <h3 className='border-border text-paragraph mb-4 border-b pb-1 text-sm font-medium'>
              Proof of address
            </h3>
            <div className='grid items-start gap-6 sm:grid-cols-2'>
              {/* Dropdown */}
              <Select
                // value={formData.identityProof}
                defaultValue='National ID'
                // onValueChange={(val) => updateFormData({ identityProof: val })}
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
              <div>
                <div className='text-paragraph mt-4 flex items-center justify-end gap-6 text-sm'>
                  Upload document
                  <div className='relative'>
                    <input
                      type='file'
                      onChange={(e) => setAddressFile(e.target.files?.[0] || null)}
                      className='hidden'
                      id='upload-address'
                    />
                    <label
                      htmlFor='upload-address'
                      className='border-primary bg-primary/5 hover:bg-primary/10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-dashed'
                    >
                      <Upload className='text-primary h-4 w-4' />
                    </label>
                  </div>
                </div>
                {addressFile && (
                  <p className='mt-2 truncate text-right text-sm text-gray-500'>
                    {addressFile.name}
                  </p>
                )}
              </div>
            </div>

            {/* Upload Document */}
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
