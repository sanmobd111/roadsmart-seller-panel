'use client';

import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { Button } from '@/components/ui/button';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronRight, CreditCard, Globe, Package, Settings, Truck } from 'lucide-react';
import Link from 'next/link';
import { CartesianGrid, Line, LineChart, XAxis } from 'recharts';

export const description = 'A line chart';
const chartData = [
  { month: 'January', desktop: 186 },
  { month: 'February', desktop: 305 },
  { month: 'March', desktop: 237 },
  { month: 'April', desktop: 73 },
  { month: 'May', desktop: 209 },
  { month: 'June', desktop: 214 },
];
const chartConfig = {
  desktop: {
    label: 'Desktop',
    color: 'var(--chart-1)',
  },
};

const MarketDetailsPage = ({ marketName }) => {
  return (
    <div className='space-y-6'>
      <BasicDashboardHeader title={'Markets'} backBtn />
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <div className='flex items-center gap-2'>
            <h1 className='text-2xl font-semibold'>{marketName}</h1>
            <span className='bg-primary/5 text-primary rounded px-2 py-1 text-xs'>Primary</span>
          </div>
        </div>
        <Button variant='outline'>Preview</Button>
      </div>

      {/* Market Settings */}
      <div className='card-box rounded-lg p-6'>
        <div className='border-b'>
          <h2 className='pb-2 text-lg font-medium'>Market settings</h2>
        </div>

        <div className='divide-border/50 divide-y'>
          <div>
            <Link href={`/dashboard/settings/markets/${marketName}/languages-domains`}>
              <div className='flex cursor-pointer items-center justify-between p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700'>
                <div className='flex items-center gap-3'>
                  <Globe className='h-5 w-5 text-gray-600' />
                  <div>
                    <h3 className='font-medium'>Languages and domains</h3>
                    <p className='text-paragraph text-sm'>English • 1ezbyi-bp.myshopify.com</p>
                  </div>
                </div>
                <ChevronRight className='h-5 w-5 text-gray-400' />
              </div>
            </Link>
          </div>

          <div>
            <Link href={`/dashboard/settings/markets/${marketName}/products-pricing`}>
              <div className='flex cursor-pointer items-center justify-between p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700'>
                <div className='flex items-center gap-3'>
                  <Package className='h-5 w-5 text-gray-600' />
                  <div>
                    <h3 className='font-medium'>Products and pricing</h3>
                    <p className='text-paragraph text-sm'>
                      All products included • Zambian Kwacha (ZMW ZK) • Local currencies on
                    </p>
                  </div>
                </div>
                <ChevronRight className='h-5 w-5 text-gray-400' />
              </div>
            </Link>
          </div>

          <div>
            <Link href={`/dashboard/settings/markets/${marketName}/duties-taxes`}>
              <div className='flex cursor-pointer items-center justify-between p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700'>
                <div className='flex items-center gap-3'>
                  <CreditCard className='h-5 w-5 text-gray-600' />
                  <div>
                    <h3 className='font-medium'>Duties and import taxes</h3>
                    <p className='text-paragraph text-sm'>Add taxes</p>
                  </div>
                </div>
                <ChevronRight className='h-5 w-5 text-gray-400' />
              </div>
            </Link>
          </div>

          <div>
            <Link href={`/dashboard/settings/markets/${marketName}/shipping`}>
              <div className='flex cursor-pointer items-center justify-between p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700'>
                <div className='flex items-center gap-3'>
                  <Truck className='h-5 w-5 text-gray-600' />
                  <div>
                    <h3 className='font-medium'>Shipping</h3>
                    <p className='text-paragraph text-sm'>
                      3 rates • Shipping from 2 locations to {marketName}
                    </p>
                  </div>
                </div>
                <ChevronRight className='h-5 w-5 text-gray-400' />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Store Settings */}
      <div className='card-box rounded-lg p-4'>
        <div className='border-b pb-2'>
          <h2 className='text-lg font-medium'>Store settings</h2>
        </div>

        <div className='divide-border/50 divide-y'>
          <div className='flex items-center justify-between p-6'>
            <div className='flex items-center gap-3'>
              <CreditCard className='h-5 w-5 text-gray-600' />
              <div>
                <h3 className='font-medium'>Payments</h3>
                <p className='text-paragraph text-sm'>
                  Manage the payment methods you accept worldwide.
                </p>
              </div>
            </div>
            <Button variant='outline' size='sm'>
              Manage
            </Button>
          </div>

          <div className='flex items-center justify-between p-6'>
            <div className='flex items-center gap-3'>
              <Settings className='h-5 w-5 text-gray-600' />
              <div>
                <h3 className='font-medium'>Taxes</h3>
                <p className='text-paragraph text-sm'>Collecting taxes</p>
              </div>
            </div>
            <Button variant='outline' size='sm'>
              Manage
            </Button>
          </div>
        </div>
      </div>

      {/* Market Performance */}
      <div className='card-box rounded-lg p-6'>
        <div className='mb-6 flex items-center justify-between'>
          <h2 className='text-lg font-medium'>Market performance</h2>
          <Select defaultValue='30days'>
            <SelectTrigger className='w-32'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='30days'>Last 30 days</SelectItem>
              <SelectItem value='7days'>Last 7 days</SelectItem>
              <SelectItem value='90days'>Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className='space-y-6'>
          <h3 className='font-medium'>Analytics</h3>

          <div className='grid grid-cols-2 gap-6'>
            <div>
              <h4 className='font-medium'>Sales</h4>
              <div className='mt-2 flex items-center gap-2'>
                <span className='text-2xl font-bold'>ZK 13.92K</span>
                <span className='text-paragraph text-sm'>0%</span>
              </div>
              <div className='mt-8'>
                <ChartContainer config={chartConfig}>
                  <LineChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                      left: 12,
                      right: 12,
                    }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey='month'
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                    <Line
                      dataKey='desktop'
                      type='natural'
                      stroke='var(--primary)'
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ChartContainer>
              </div>
            </div>

            <div>
              <h4 className='font-medium'>Share of total sales</h4>
              <div className='mt-2 flex items-center gap-2'>
                <span className='text-2xl font-bold'>100.0%</span>
                <span className='text-paragraph text-sm'>0%</span>
              </div>
              <div className='mt-8'>
                <ChartContainer config={chartConfig}>
                  <LineChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                      left: 12,
                      right: 12,
                    }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey='month'
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                    <Line
                      dataKey='desktop'
                      type='natural'
                      stroke='var(--primary)'
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ChartContainer>
              </div>
            </div>

            <div>
              <h4 className='font-medium'>Conversion rate</h4>
              <div className='mt-2 flex items-center gap-2'>
                <span className='text-2xl font-bold'>0.0%</span>
                <span className='text-paragraph text-sm'>0%</span>
              </div>
            </div>

            <div>
              <h4 className='font-medium'>Average order value</h4>
              <div className='mt-2 flex items-center gap-2'>
                <span className='text-2xl font-bold'>ZK 7.00K</span>
                <span className='text-paragraph text-sm'>30%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='card-box rounded-lg p-6'>
        <h3 className='mb-4 text-lg font-medium'>Top sellers</h3>
        <div className='space-y-3'>
          <div className='flex items-center justify-between'>
            <span className='text-primary'>Struts BMW</span>
            <span className='font-medium'>2</span>
          </div>
          <div className='flex items-center justify-between'>
            <span className='text-primary'>Tune up - scheduled maintenance</span>
            <span className='font-medium'>1</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDetailsPage;
