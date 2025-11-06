import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CollapsibleSection } from '@/components/ui/collapsible-section';

const ProductOptions = () => {
  return (
    <div className='my-6'>
      <CollapsibleSection title='Add products'>
        <div className='space-y-4'>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='import' id='import'  />
              <Label htmlFor='import' className='text-paragraph cursor-pointer font-semibold'>
                Import Your Products
              </Label>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='find' id='find'  />
              <div className='flex-1'>
                <Label htmlFor='find' className='text-tc-heading cursor-pointer !font-semibold mb-4'>
                  Find Products To Sell
                </Label>
                <p className='text-paragraph mt-1 text-sm'>
                  Have your dropshipping or print on demand products shipped directly from the
                  supplier to your customer, and only pay for what you sell.
                  <a href='#' className='text-paragraph font-semibold underline ml-1'>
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
              <RadioGroupItem value='digital' id='digital'  />
              <Label htmlFor='digital' className='text-paragraph cursor-pointer font-semibold'>
                Manage Your Digital Products
              </Label>
            </div>
          </RadioGroup>
          <RadioGroup defaultValue='import' className='space-y-4'>
            <div className='input-radio-box'>
              <RadioGroupItem value='service' id='service'  />
              <Label htmlFor='service' className='text-paragraph cursor-pointer font-semibold'>
                Manage Your Service
              </Label>
            </div>
          </RadioGroup>
        </div>
      </CollapsibleSection>
    </div>
  );
};

export default ProductOptions;
