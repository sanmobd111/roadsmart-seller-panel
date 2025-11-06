import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CollapsibleSection } from '@/components/ui/collapsible-section';

const StoreOptions = () => {
  return (
    <div className='my-6'>
      <CollapsibleSection title='Store Settings'>
        <div className='space-y-4'>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='find' id='find' />
              <div className='flex-1'>
                <Label
                  htmlFor='find'
                  className='text-tc-heading mb-4 cursor-pointer !font-semibold'
                >
                  Name Your Store
                </Label>
                <p className='text-paragraph mt-1 text-sm'>
                  Your temporary store name is currently My Store. The store name appears in your
                  admin and your online store.
                  <a href='#' className='text-paragraph ml-1 font-semibold underline'>
                    Learn more
                  </a>
                </p>
                <Button className='bg-primary hover:bg-primary/90 mt-3 text-white' size='sm'>
                  Name store
                </Button>
              </div>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='import' id='import' />
              <Label htmlFor='import' className='text-paragraph cursor-pointer font-semibold'>
                Set your Shipping Rates
              </Label>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='digital' id='digital' />
              <Label htmlFor='digital' className='text-paragraph cursor-pointer font-semibold'>
                Set Up A Payment Provider
              </Label>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='service' id='service' />
              <Label htmlFor='service' className='text-paragraph cursor-pointer font-semibold'>
                Add Your Staff
              </Label>
            </div>
          </RadioGroup>
        </div>
      </CollapsibleSection>
    </div>
  );
};

export default StoreOptions;
