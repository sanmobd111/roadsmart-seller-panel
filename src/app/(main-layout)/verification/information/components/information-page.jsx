'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import BusinessInformation from './business-information';
import SellerInformation from './seller-information';
import BillingInformation from './billing-information';
import StoreInformation from './store-information';
import VerificationInformation from './verification-information';
import zambiaFlag from '@/assets/images/zambia.png';
import { useRouter } from 'next/navigation';
const InformationPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();
  const [formData, setFormData] = useState({
    business: {
      name: '',
      registrationNumber: '',
      address: {
        country: {
          name: 'Zambia',
          code: '+260',
          flag: zambiaFlag,
        },
        zipCode: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
      },
      phoneNumber: '+260967000587',
    },
    seller: {
      firstName: '',
      lastName: '',
      middleName: '',
      citizenship: 'Zambia',
      birthCountry: 'Zambia',
      birthDate: { day: '01', month: 'Feb', year: '2000' },
      identityProof: 'National ID',
      identityNumber: '0000000000',
      issueCountry: 'Zambia',
      expiryDate: { day: '01', month: 'Feb', year: '2000' },
      address: {
        country: 'Zambia',
        zipCode: '00000',
        addressLine1: 'Lorem Ipsum',
        addressLine2: 'Lorem Ipsum',
        city: 'Lusaka',
      },
      phoneNumber: '+260967000587',
    },
    billing: {
      cardNumber: '',
      expiryMonth: '1',
      expiryYear: '2024',
      cardholderName: '',
      billingAddress: 'ZM, 10101, Lusaka, Lusaka, Manchinch Road',
      bankAccountHolder: 'Lorem ipsum is simply dummy text',
      country: 'Zambia',
      financialInstitution: '',
      financialInstitutionSpecify: '',
      routingNumber: '',
      bankAccountNumber: '',
    },
    store: {
      name: '',
      isAvailable: true,
      questions: [
        {
          question: 'Lorem ipsum is simply dummy text of the printing and typesetting industry.',
          answer: 'Yes',
        },
        {
          question: 'Lorem ipsum is simply dummy text of the printing and typesetting industry.',
          answer: 'Yes',
        },
        {
          question: 'Lorem ipsum is simply dummy text of the printing and typesetting industry.',
          answer: 'Yes',
        },
      ],
      businessCategory: 'Car Rental/Hire',
      services: ['Insurance', 'Auto Detailing', 'Other', 'Auto Repairs', 'Auto Finance'],
    },
  });

  const updateFormData = (section, data) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...data,
      },
    }));
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }else {
      router.push('/dashboard')
    }
    
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const steps = [
    { id: 1, name: 'Business Information' },
    { id: 2, name: 'Seller Information' },
    { id: 3, name: 'Billing' },
    { id: 4, name: 'Store' },
    { id: 5, name: 'Verification' },
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <BusinessInformation
            formData={formData.business}
            updateFormData={(data) => updateFormData('business', data)}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <SellerInformation
            formData={formData.seller}
            updateFormData={(data) => updateFormData('seller', data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 3:
        return (
          <BillingInformation
            formData={formData.billing}
            updateFormData={(data) => updateFormData('billing', data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 4:
        return (
          <StoreInformation
            formData={formData.store}
            updateFormData={(data) => updateFormData('store', data)}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 5:
        return (
          <VerificationInformation
            formData={formData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className=''>
      {/* Progress Steps */}
      <div className='mb-12 grid grid-cols-5 gap-2 text-center'>
        {steps.map((step) => (
          <div key={step.id} className='flex flex-col items-center'>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded ${
                step.id < currentStep
                  ? 'bg-primary text-white'
                  : step.id === currentStep
                    ? 'bg-primary text-white'
                    : 'bg-primary text-white'
              }`}
            >
              {step.id < currentStep ? <Check className='h-5 w-5' /> : <span>{step.id}</span>}
            </div>
            <span className='mt-2 text-xs text-gray-500'>{step.name}</span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      {renderStepContent()}
    </div>
  );
};

export default InformationPage;
