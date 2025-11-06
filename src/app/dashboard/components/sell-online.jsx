import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CollapsibleSection } from '@/components/ui/collapsible-section';

const SellOptions = () => {
  return (
    <div className='my-6'>
      <CollapsibleSection title='Sell Online'>
        <div className='space-y-4'>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='find' id='find' />
              <div className='flex-1'>
                <Label
                  htmlFor='find'
                  className='text-tc-heading mb-4 cursor-pointer !font-semibold'
                >
                  Import Your Customers
                </Label>
                <p className='text-paragraph mt-1 text-sm'>
                  Add your existing customers to Shopify by importing a customer CSV file.
                  <a href='#' className='text-paragraph ml-1 font-semibold underline'>
                    Learn more
                  </a>
                </p>
                <Button className='bg-primary hover:bg-primary/90 mt-3 text-white' size='sm'>
                  Browse product sourcing apps
                </Button>
              </div>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='import' id='import' />
              <Label htmlFor='import' className='text-paragraph cursor-pointer font-semibold'>
                Import Your Orders
              </Label>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='digital' id='digital' />
              <Label htmlFor='digital' className='text-paragraph cursor-pointer font-semibold'>
                Customize Your Online Store
              </Label>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='service' id='service' />
              <Label htmlFor='service' className='text-paragraph cursor-pointer font-semibold'>
                Double Check Your Migration
              </Label>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='buy' id='buy' />
              <Label htmlFor='buy' className='text-paragraph cursor-pointer font-semibold'>
                Add A Buy Button To Your Website
              </Label>
            </div>
          </RadioGroup>
        </div>
      </CollapsibleSection>
    </div>
  );
};

export default SellOptions;
