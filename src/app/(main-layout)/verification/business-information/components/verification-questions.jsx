'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Check, ChevronRight, CircleAlert } from 'lucide-react';
import Link from 'next/link';

const VerificationQuestions = () => {
  const [questions, setQuestions] = useState([
    {
      id: 1,
      type: 'text',
      question: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      defaultText: {
        title: 'Lorem Ipsum',
        value: 'Lorem Ipsum',
      },
      answer: 'Lorem Ipsum',
      isEditing: false,
      isCompleted: false,
      isSaved: true,
    },
    {
      id: 2,
      type: 'radio',
      question: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      defaultText: [
        {
          title: 'Lorem Ipsum',
          value: 'Lorem Ipsum',
        },
        {
          title: 'Lorem Ipsum',
          value: 'Lorem Ipsum',
        },
      ],
      options: [
        {
          id: 'option1',
          label: 'Lorem Ipsum Is Simply Dummy Text',
          subText: 'Lorem Ipsum Is Simply Dummy Text of the printing and typesetting industry',
          hasInput: true,
        },
        {
          id: 'option2',
          label: 'Lorem Ipsum Is Simply Dummy Text',
          subText: 'Lorem Ipsum Is Simply Dummy Text of the printing and typesetting industry',
          hasInput: false,
        },
        {
          id: 'option3',
          label: 'Lorem Ipsum Is Simply Dummy Text',
          subText: 'Lorem Ipsum Is Simply Dummy Text of the printing and typesetting industry',
          hasInput: false,
        },
        {
          id: 'option4',
          label: 'Lorem Ipsum Is Simply Dummy Text',
          subText: 'Lorem Ipsum Is Simply Dummy Text of the printing and typesetting industry',
          hasInput: false,
        },
        {
          id: 'option5',
          label: 'Lorem Ipsum Is Simply Dummy Text',
          hasInput: true,
          hasNameFields: true,
        },
      ],
      selectedOption: 'option5',
      additionalInput: '',
      nameFields: {
        firstName: '',
        lastName: '',
        middleName: '',
      },
      isEditing: false,
      isCompleted: false,
      isSaved: true,
    },
  ]);

  const [multipleChoiceAnswers, setMultipleChoiceAnswers] = useState([
    'Lorem Ipsum is simply dummy text',
    'Lorem Ipsum is simply dummy text of the printing',
    'Lorem Ipsum is simply dummy text',
    'Lorem Ipsum is simply dummy text of the printing',
  ]);

  const [agreement, setAgreement] = useState(false);

  const handleEditQuestion = (questionId) => {
    setQuestions(questions.map((q) => (q.id === questionId ? { ...q, isEditing: true } : q)));
  };

  const handleSaveQuestion = (questionId, newAnswer) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? { ...q, answer: newAnswer, isEditing: false, isCompleted: true, isSaved: true }
          : q,
      ),
    );
  };

  const handleRadioChange = (questionId, optionId) => {
    setQuestions(
      questions.map((q) => (q.id === questionId ? { ...q, selectedOption: optionId } : q)),
    );
  };

  const handleAdditionalInputChange = (questionId, value) => {
    setQuestions(
      questions.map((q) => (q.id === questionId ? { ...q, additionalInput: value } : q)),
    );
  };

  const handleNameFieldChange = (questionId, field, value) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              nameFields: { ...q.nameFields, [field]: value },
            }
          : q,
      ),
    );
  };

  const handleSaveRadioQuestion = (questionId) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId ? { ...q, isEditing: false, isCompleted: true, isSaved: true } : q,
      ),
    );
  };

  return (
    <div className=''>
      <div>
        <h2 className='text-heading border-border mb-8 border-b pb-3 text-3xl font-bold'>
          Answer a few questions to get started
        </h2>

        <div className='space-y-6'>
          {/* Question 1 - Text Input */}
          <div className='border-border rounded-lg border p-4 py-5 lg:px-10'>
            <div className='mb-3 flex items-start justify-between'>
              <div className='flex-1'>
                <h3 className='text-paragraph text-lg font-semibold'>1. {questions[0].question}</h3>
              </div>
              {questions[0].isSaved && !questions[0].isEditing && (
                <Check className='ml-4 h-6 w-6 rounded-full bg-[#66bc44] p-1 text-white' />
              )}
            </div>

            {questions[0].isEditing ? (
              <div className='space-y-4'>
                <Input
                  value={questions[0].answer}
                  onChange={(e) =>
                    setQuestions(
                      questions.map((q) => (q.id === 1 ? { ...q, answer: e.target.value } : q)),
                    )
                  }
                  className='h-10 w-full'
                />
                <button
                  onClick={() => handleSaveQuestion(1, questions[0].answer)}
                  className='text-primary hover:!text-primary flex items-center gap-1'
                >
                  Save and continue <ChevronRight className='h-4 w-4 pt-0.5' />
                </button>
              </div>
            ) : (
              <div className='space-y-4'>
                <p className='text-paragraph'>
                  <span>{questions[0].defaultText.title}</span>:{' '}
                  <span className='font-semibold'>{questions[0].defaultText.value}</span>
                </p>
                <button
                  onClick={() => handleEditQuestion(1)}
                  className='text-primary hover:text-primary/80 flex h-auto items-center gap-1 p-0 font-normal'
                >
                  Edit <ChevronRight className='h-4 w-4 pt-0.5' />
                </button>
              </div>
            )}
          </div>

          {/* Question 2 - Radio with Conditional Inputs */}
          <div className='border-border rounded-lg border p-4 py-5 lg:px-10'>
            <div className='mb-3 flex items-start justify-between'>
              <div className='flex-1'>
                <h3 className='text-paragraph text-lg font-semibold'>2. {questions[1].question}</h3>
              </div>
              {questions[1].isSaved && !questions[1].isEditing && (
                <Check className='ml-4 h-6 w-6 rounded-full bg-[#66bc44] p-0.5 text-white' />
              )}
            </div>

            {questions[1].isEditing ? (
              <>
                <RadioGroup
                  value={questions[1].selectedOption}
                  onValueChange={(value) => handleRadioChange(2, value)}
                  className='space-y-4'
                >
                  {questions[1].options.map((option) => (
                    <div key={option.id} className=''>
                      <div className='flex items-center space-x-3'>
                        <RadioGroupItem value={option.id} id={option.id} className='text-primary' />
                        <Label htmlFor={option.id} className='text-paragraph !font-semibold'>
                          {option.label}
                        </Label>
                      </div>
                      {questions[1].selectedOption === option.id && (
                        <p className='text-paragraph mt-1 pl-7 text-sm font-normal'>
                          {option?.subText}
                        </p>
                      )}
                    </div>
                  ))}
                </RadioGroup>

                {/* Conditional Input shown at the bottom for selected option */}
                {questions[1].options.find((opt) => opt.id === questions[1].selectedOption)
                  ?.hasInput && (
                  <div className='mt-6 space-y-4'>
                    <p className='text-paragraph font-medium'>
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </p>

                    {questions[1].options.find((opt) => opt.id === questions[1].selectedOption)
                      ?.hasNameFields ? (
                      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
                        <div>
                          <Label htmlFor='firstName' className='text-paragraph text-sm'>
                            First name
                          </Label>
                          <Input
                            id='firstName'
                            value={questions[1].nameFields.firstName}
                            onChange={(e) => handleNameFieldChange(2, 'firstName', e.target.value)}
                            className='mt-1 h-10'
                          />
                        </div>
                        <div>
                          <Label htmlFor='lastName' className='text-paragraph text-sm'>
                            Last name
                          </Label>
                          <Input
                            id='lastName'
                            value={questions[1].nameFields.lastName}
                            onChange={(e) => handleNameFieldChange(2, 'lastName', e.target.value)}
                            className='mt-1 h-10'
                          />
                        </div>
                        <div>
                          <Label htmlFor='middleName' className='text-paragraph text-sm'>
                            Middle name
                          </Label>
                          <Input
                            id='middleName'
                            value={questions[1].nameFields.middleName}
                            onChange={(e) => handleNameFieldChange(2, 'middleName', e.target.value)}
                            className='mt-1 h-10'
                          />
                        </div>
                      </div>
                    ) : (
                      <Input
                        value={questions[1].additionalInput}
                        onChange={(e) => handleAdditionalInputChange(2, e.target.value)}
                        className='h-10 w-full'
                      />
                    )}
                  </div>
                )}

                <button
                  onClick={() => handleSaveRadioQuestion(2)}
                  className='text-primary hover:!text-primary mt-3 flex items-center gap-1'
                >
                  Save and continue <ChevronRight className='h-4 w-4 pt-0.5' />
                </button>
              </>
            ) : (
              <div className='space-y-2'>
                {questions[1].defaultText.map((text, index) => (
                  <p key={index} className='text-paragraph'>
                    <span>{text.title}: </span>
                    <span className='font-semibold'>{text.value}</span>
                  </p>
                ))}
                <button
                  onClick={() => handleEditQuestion(2)}
                  className='text-primary hover:text-primary/80 flex h-auto items-center gap-1 p-0 font-normal'
                >
                  Edit <ChevronRight className='h-4 w-4 pt-0.5' />
                </button>
              </div>
            )}
          </div>

          {/* Multiple Choice Section */}
          <div className='border-border rounded-lg border p-4 py-5 lg:px-10'>
            <h3 className='text-heading mb-4 text-lg font-bold'>
              Lorem Ipsum is simply dummy text of the printing
            </h3>

            <div className='space-y-2'>
              {multipleChoiceAnswers.map((answer, index) => (
                <div key={index} className='flex items-center space-x-4'>
                  <Check className='aspect-square h-4 w-4 rounded-full bg-[#66bc44] p-1 text-white' />
                  <span className='text-heading'>{answer}</span>
                  {index < 3 && <CircleAlert className='h-4 w-4 text-red-400 hover:text-red-500' />}
                </div>
              ))}
            </div>
          </div>

          {/* Description Text */}
          <div className='text-paragraph space-y-4'>
            <p>
              Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry's standard dummy text ever since the 1500s, when an unknown
              printer took a galley of type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into electronic typesetting,
              remaining essentially unchanged.
            </p>
            <p>
              Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
              has been the industry's standard dummy text ever since the 1500s, when an unknown
              printer took a galley of type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into electronic typesetting,
              remaining essentially unchanged.
            </p>
          </div>

          {/* Agreement Checkbox */}
          <div className='flex items-center space-x-3'>
            <Checkbox
              id='agreement'
              checked={agreement}
              onCheckedChange={setAgreement}
              className=''
            />
            <Label htmlFor='agreement' className='text-paragraph'>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </Label>
          </div>

          {/* Final Button */}
          <Link href='/verification/information'>
          <Button
            className='bg-primary hover:bg-primary/90 mt-10 w-full px-8 py-3 text-white md:w-auto md:py-5.5 lg:px-28'
            disabled={!agreement}
          >
            Agree and continue
          </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerificationQuestions;
