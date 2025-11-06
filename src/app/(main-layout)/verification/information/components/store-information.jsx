'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Check } from 'lucide-react';

export default function StoreInformation({ formData, updateFormData, onNext, onPrevious }) {
  const handleServiceToggle = (service) => {
    const updatedServices = formData.services.includes(service)
      ? formData.services.filter((s) => s !== service)
      : [...formData.services, service];

    updateFormData({ services: updatedServices });
  };

  const handleQuestionChange = (index, answer) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions[index] = { ...updatedQuestions[index], answer };
    updateFormData({ questions: updatedQuestions });
  };

  return (
    <div>
      <div className='border-border mb-5 flex justify-between border-b'>
        <h2 className='text-heading pb-3 text-3xl font-bold'>Store and product information</h2>
      </div>

      <p className='text-paragraph mb-6'>
        Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
        been the industry's standard dummy text ever since the 1500s, when an unknown printer took a
        galley of type and scrambled it to make a type specimen book.
      </p>

      <div className='border-border mb-6 rounded-lg border p-6'>
        <label className='text-paragraph mb-2 block text-sm'>Store name</label>
        <Input
          type='text'
          className='border-border h-10 w-full border px-3'
          value={formData.name}
          onChange={(e) => updateFormData({ name: e.target.value })}
        />
        <div className='mt-4 flex items-center gap-2'>
          <Check className='aspect-square h-4 w-4 rounded-full bg-[#66bc44] p-1 text-white' />
          <span className='text-sm'>Available</span>
        </div>
      </div>

      <div className='border-border mb-6 rounded-lg border p-6'>
        {formData.questions.map((q, index) => (
          <div key={index} className='mb-6 last:mb-0'>
            <p className='text-heading mb-3'>{q.question}</p>
            <RadioGroup
              value={q.answer}
              onValueChange={(value) => handleQuestionChange(index, value)}
              className='flex items-center space-x-8'
            >
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='Yes' id={`yes-${index}`} />
                <label htmlFor={`yes-${index}`} className='text-sm'>
                  Yes
                </label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='No' id={`no-${index}`} />
                <label htmlFor={`no-${index}`} className='text-sm'>
                  No
                </label>
              </div>
              <div className='flex items-center space-x-2'>
                <RadioGroupItem value='Some of them' id={`some-${index}`} />
                <label htmlFor={`some-${index}`} className='text-sm'>
                  Some of them
                </label>
              </div>
            </RadioGroup>
          </div>
        ))}
      </div>

      <div className='border-border mb-6 rounded-lg border p-6'>
        <h3 className='text-heading mb-4 text-base font-medium'>Select your business category</h3>
        <div>
          <RadioGroup
            value={formData.businessCategory}
            onValueChange={(value) => updateFormData({ businessCategory: value })}
            className='space-y-3'
          >
            <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
              {[
                'Insurance Company',
                'Car Dealership',
                'Car Repairer',
                'Parts Dealer/Auto Shop',
                'Auto Finance',
                'Car Rental/Hire',
                'Other',
              ].map((category) => (
                <div key={category} className='flex items-center space-x-2'>
                  <RadioGroupItem value={category} id={category} />
                  <label htmlFor={category} className='text-sm'>
                    {category}
                  </label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>
      </div>

      <div className='border-border mb-6 rounded-lg border p-6'>
        <h3 className='text-heading mb-4 text-base font-medium'>
          Indicate which services you provide
        </h3>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
          {[
            'Insurance',
            'Auto Repairs',
            'Towing',
            'Auto Detailing',
            'Auto Finance',
            'Agency Services',
            'Other',
          ].map((service) => (
            <div key={service} className='flex items-center'>
              <div
                className={`h-4 w-4 rounded ${formData.services.includes(service) ? 'bg-primary text-white' : 'border border-gray-300'} mr-2 flex items-center justify-center`}
                onClick={() => handleServiceToggle(service)}
              >
                {formData.services.includes(service) && <Check className='h-3 w-3 text-white' />}
              </div>
              <span>{service}</span>
            </div>
          ))}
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
