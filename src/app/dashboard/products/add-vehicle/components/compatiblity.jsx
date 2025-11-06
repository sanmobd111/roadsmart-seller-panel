'use client';

import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { compatibilityData } from '@/constants/compatibility-data';
import { Button } from '@/components/ui/button';

const Compatibility = () => {
  const [activeTab, setActiveTab] = useState('compatible');
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedVariant, setSelectedVariant] = useState('');
  const [expandedModels, setExpandedModels] = useState(new Set(['bmw-3-series']));
  const [expandedTrims, setExpandedTrims] = useState(new Set(['325i']));

  const toggleModel = (modelId) => {
    const newExpanded = new Set(expandedModels);
    if (newExpanded.has(modelId)) {
      newExpanded.delete(modelId);
    } else {
      newExpanded.add(modelId);
    }
    setExpandedModels(newExpanded);
  };

  const toggleTrim = (trimId) => {
    const newExpanded = new Set(expandedTrims);
    if (newExpanded.has(trimId)) {
      newExpanded.delete(trimId);
    } else {
      newExpanded.add(trimId);
    }
    setExpandedTrims(newExpanded);
  };

  return (
    <div className='bg-background'>
      <div className='space-y-6'>
        {/* Tab Navigation */}
        <div className='flex border-b pb-3'>
          <button
            onClick={() => setActiveTab('compatible')}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${
              activeTab === 'compatible'
                ? 'bg-primary rounded-lg border-red-600 text-white'
                : 'text-paragraph hover:text-foreground border-transparent'
            }`}
          >
            Compatible vehicles
          </button>
          <button
            onClick={() => setActiveTab('details')}
            className={`ml-4 border-b-2 px-4 py-2 text-sm font-medium ${
              activeTab === 'details'
                ? 'border-red-600 bg-red-50 text-red-600'
                : 'text-paragraph hover:text-foreground border-transparent'
            }`}
          >
            Part details
          </button>
        </div>

        {activeTab === 'compatible' && (
          <div className='space-y-6'>
            {/* Title */}
            <h1 className='text-foreground text-lg font-bold'>
              Use The Drop-downs To Jump To Your Selected Vehicle Trims
            </h1>

            {/* Filter Dropdowns */}
            <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
              <div className='space-y-3'>
                <label className='text-paragraph text-sm font-medium'>
                  Make <span className='text-paragraph'>(5 Compatible)</span>
                </label>
                <Select value={selectedMake} onValueChange={setSelectedMake}>
                  <SelectTrigger className='!h-10 w-full rounded-lg py-3 shadow-none'>
                    <SelectValue placeholder='Select A Make' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='bmw'>BMW</SelectItem>
                    <SelectItem value='daihatsu'>Daihatsu</SelectItem>
                    <SelectItem value='fiat'>Fiat</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className='space-y-2'>
                <label className='text-paragraph text-sm font-medium'>Model</label>
                <Select value={selectedModel} onValueChange={setSelectedModel}>
                  <SelectTrigger className='!h-10 w-full rounded-lg py-3 shadow-none'>
                    <SelectValue placeholder='Select A Model' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='3-series'>3 Series</SelectItem>
                    <SelectItem value='228i'>228i</SelectItem>
                    <SelectItem value='mira'>Mira</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className='space-y-2'>
                <label className='text-paragraph text-sm font-medium'>Variant</label>
                <Select value={selectedVariant} onValueChange={setSelectedVariant}>
                  <SelectTrigger className='!h-10 w-full rounded-lg py-3 shadow-none'>
                    <SelectValue placeholder='Select A Variant' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='rwd-e30'>RWD-E30</SelectItem>
                    <SelectItem value='fwd'>FWD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results Count */}
            <p className='text-paragraph mt-8 mb-2 border-b pb-1 text-sm'>
              173 Vehicle Trims Selected
            </p>

            {/* Vehicle List */}
            <div className='space-y-1'>
              {compatibilityData.map((model) => (
                <div key={model.id} className='border-border rounded-sm border-b'>
                  {/* Model Header */}
                  <div
                    className='hover:bg-muted/50 flex cursor-pointer items-center p-3'
                    onClick={() => toggleModel(model.id)}
                  >
                    <div className='mr-3 flex h-4 w-4 items-center justify-center'>
                      {expandedModels.has(model.id) ? (
                        <div className='h-0 w-0 border-t-[8px] border-r-[6px] border-l-[6px] border-t-red-600 border-r-transparent border-l-transparent' />
                      ) : (
                        <div className='h-0 w-0 border-t-[6px] border-b-[6px] border-l-[8px] border-t-transparent border-b-transparent border-l-red-600' />
                      )}
                    </div>
                    <span className='text-foreground text-sm font-semibold'>
                      {model.name}
                      {model.count > 0 && (
                        <span className='text-paragraph ml-1'>({model.count} Selected)</span>
                      )}
                    </span>
                  </div>

                  {/* Expanded Model Content */}
                  {expandedModels.has(model.id) && model.trims.length > 0 && (
                    <div className='ml-10'>
                      {/* Type and Engine Headers */}
                      <div className='bg-primary/7 grid grid-cols-5 p-3 text-sm font-medium'>
                        <p className='col-span-2'>Type</p>
                        <p className='col-span-2'>Engine</p>
                        <p></p>
                      </div>

                      {/* Trims */}
                      {model.trims.map((trim) => (
                        <div key={trim.id}>
                          {/* Trim Header */}
                          <div
                            className='hover:bg-muted/50 -ml-3 grid cursor-pointer grid-cols-5 items-center p-3'
                            onClick={() => toggleTrim(trim.id)}
                          >
                            <div className='mr-3 col-span-2 flex items-center gap-3'>
                              <div>
                                {expandedTrims.has(trim.id) ? (
                                  <div className='h-0 w-0 border-t-[8px] border-r-[6px] border-l-[6px] border-t-red-600 border-r-transparent border-l-transparent' />
                                ) : (
                                  <div className='h-0 w-0 border-t-[6px] border-b-[6px] border-l-[8px] border-t-transparent border-b-transparent border-l-red-600' />
                                )}
                              </div>
                              <div className='flex flex-1 items-center'>
                                <span className='flex-1 text-sm font-medium text-red-600'>
                                  {trim.name}
                                </span>
                              </div>
                            </div>
                            <div className='col-span-2'>

                                {trim.subItems?.map((subItem) => (
                                  <div
                                    key={subItem.id}
                                    className='text-foreground flex-1 px-6 py-2 text-sm'
                                  >
                                    {subItem.name}
                                  </div>
                                ))}
                            </div>
                            <div className='ml-auto'>
                              {trim.subItems && trim.subItems.length > 0 && (
                                <span className='text-sm text-red-600 hover:underline'>
                                  {trim.subItems[0].engine}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Expanded Trim Content */}
                          {expandedTrims.has(trim.id) && (
                            <div className='-ml-4'>
                              {/* Engine Details */}
                              <div className='text-paragraph text-sm border rounded-lg p-4'>
                                Engine Code: {trim.engineCode}; {trim.position}; {trim.supercharger}
                                ; {trim.type2}: SHF: 171
                              </div>

                              {/* Sub Items */}

                              {/* Years */}
                              {trim.years && (
                                <div className='text-paragraph px-6 py-3 text-sm mt-4 border-t border-input'>
                                  {trim.years.join(' ')}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <Button className='lg:px-16'>Save</Button>
          </div>
        )}

        {activeTab === 'details' && (
          <div className='text-paragraph p-8 text-center'>
            <h2 className='mb-4 text-xl font-medium'>Part Details</h2>
            <p>Part details content would go here...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Compatibility;
