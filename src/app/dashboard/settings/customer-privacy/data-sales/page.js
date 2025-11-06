import { Switch } from '@/components/ui/switch';
import {  Eye } from 'lucide-react';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';

import { Select2, Select2Item } from '@/components/ui/select2';
const page = () => {
  return (
    <div>
      <BasicDashboardHeader title={'Data sales and opt-out page'} backBtn/>
      {/* Data Sales Opt-Out Detail View */}
      <div className='card-box mb-6 rounded-lg'>
        <div className='border-border border-b p-5'>
          <p className='text-paragraph mt-2'>
            Data sales opt-out allows customers in specific regions to opt out of data sale or
            sharing.
          </p>
        </div>

        <div className='border-border border-b p-5'>
          <h3 className='mb-4 font-medium'>Regions and content</h3>
          <div className='border-border mb-4 rounded-lg border p-4'>
            <div className='mb-2 flex items-center justify-between'>
              <div>
                <h4 className='font-medium'>Use automated settings</h4>
                <p className='text-paragraph text-sm'>
                  Keep regions and content in sync with latest recommendations
                </p>
              </div>
              <Switch />
            </div>
          </div>
          <div className='bg-primary/5 flex items-center rounded-lg p-4'>
            <Eye className='text-paragraph mr-3 h-5 w-5' />
            <p className='text-paragraph text-sm'>
              The opt-out page will be active when you add regions that require it
            </p>
          </div>
        </div>

        <div className='p-5'>
          <h3 className='mb-4 font-medium'>Navigation</h3>
          <p className='text-paragraph mb-4'>
            Link to the page from your store menu, so that your visitors can easily access it
          </p>
          <div className=' relative rounded-lg'>
            <Select2 defaultValue={'Footer menu (recommended)'}>
              {[
                { id: 1, value: 'Main menu' },
                { id: 2, value: 'Footer menu (recommended)' },
                { id: 3, value: 'Customer account main menu' },
              ].map((type) => (
                <Select2Item key={type.id} value={type.value}>
                  {type.value}
                </Select2Item>
              ))}
            </Select2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
