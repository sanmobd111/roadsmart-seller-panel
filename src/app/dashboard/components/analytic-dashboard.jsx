'use client';

import analyticsImg from '@/assets/icons/analytics.svg';
import conversionImg from '@/assets/icons/conversion.svg';
import onlineStoreImg from '@/assets/icons/onlineStore.svg';
import productsImg from '@/assets/icons/products.svg';
import { Card, CardContent } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { useState } from 'react';
import { ResponsiveContainer, YAxis } from 'recharts';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronDown, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';

const dataMap = {
  Daily: [
    { date: 'May 1', value: 10 },
    { date: 'May 2', value: 25 },
    { date: 'May 3', value: 40 },
    { date: 'May 4', value: 20 },
    { date: 'May 5', value: 30 },
    { date: 'May 6', value: 50 },
    { date: 'May 7', value: 15 },
    { date: 'May 8', value: 35 },
    { date: 'May 9', value: 45 },
    { date: 'May 10', value: 60 },
  ],
  Weekly: [
    { date: 'Week 1', value: 100 },
    { date: 'Week 2', value: 300 },
    { date: 'Week 3', value: 200 },
    { date: 'Week 4', value: 400 },
    { date: 'Week 5', value: 500 },
    { date: 'Week 6', value: 600 },
    { date: 'Week 7', value: 700 },
    { date: 'Week 8', value: 800 },
    { date: 'Week 9', value: 900 },
    { date: 'Week 10', value: 1000 },
    { date: 'Week 11', value: 1100 },
    { date: 'Week 12', value: 1200 },
  ],
  Monthly: [
    { date: 'Jan', value: 200 },
    { date: 'Feb', value: 500 },
    { date: 'Mar', value: 800 },
    { date: 'Apr', value: 300 },
    { date: 'May', value: 600 },
    { date: 'Jun', value: 900 },
    { date: 'Jul', value: 1200 },
    { date: 'Aug', value: 900 },
    { date: 'Sep', value: 1800 },
    { date: 'Oct', value: 500 },
    { date: 'Nov', value: 400 },
    { date: 'Dec', value: 2700 },
  ],
};

const chartConfig = {
  value: {
    label: 'value',
    color: 'var(--primary)',
  },
};

export default function AnalyticsDashboard() {
  const [timeframe, setTimeframe] = useState('Monthly');
  const chartData = dataMap[timeframe];

  return (
    <div className='w-full'>
      <div className='mb-4 flex items-center justify-end gap-2'>
        <Select>
          <SelectTrigger className='box flex !h-10 w-full items-center justify-between !rounded-[12px] !pr-2 !pl-4.5 sm:max-w-[150px]'>
            <SelectValue placeholder='Last 30 days' />
          </SelectTrigger>
          <SelectContent align='end'>
            <SelectItem value='last-week'>Last week</SelectItem>
            <SelectItem value='last-6-months'>Last 6 month</SelectItem>
            <SelectItem value='last-year'>Last year</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className='box flex !h-10 w-full items-center justify-between !rounded-[12px] !pr-2 !pl-4.5 sm:max-w-[150px]'>
            <SelectValue placeholder='All channels' />
          </SelectTrigger>
          <SelectContent align='end'>
            <SelectItem value='all-channels'>All channels</SelectItem>
            <SelectItem value='online-store'>Online store</SelectItem>
            <SelectItem value='social-media'>Social media</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4'>
        <MetricCard value='03' label='Online Store Sessions' img={onlineStoreImg} />
        <MetricCard value='ZK 4007.80' label='Total Sales' img={analyticsImg} />
        <MetricCard value='02' label='Total Orders' img={productsImg} />
        <MetricCard value='0%' label='Conversion Rate' img={conversionImg} />
      </div>

      <Card className='box h-[444px] rounded-[30px] pb-20 dark:bg-gray-900'>
        <CardContent className='flex h-full flex-col px-6 py-2'>
          <div className='mb-6 flex items-center justify-between'>
            <h2 className='text-heading ml-5 text-xl font-bold'>Overview</h2>
            <Select value={timeframe} onValueChange={setTimeframe}>
              <SelectTrigger className='flex h-9 min-w-[112px] items-center justify-between gap-2 !rounded-2xl border-[#e5e5e5] pr-3 !pl-5'>
                <SelectValue placeholder='Select timeframe' />
              </SelectTrigger>
              <SelectContent align='end'>
                <SelectItem value='Daily'>Daily</SelectItem>
                <SelectItem value='Weekly'>Weekly</SelectItem>
                <SelectItem value='Monthly'>Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='relative h-full flex-1'>
            <ChartContainer className='h-full w-full' config={chartConfig}>
              <ResponsiveContainer width='100%' height='100%'>
                <AreaChart data={chartData} margin={{ left: 8, right: 16 }}>
                  <CartesianGrid
                    vertical={false}
                    strokeDasharray='16 10'
                    stroke='rgb(190,190,190)'
                  />
                  <XAxis dataKey='date' tickLine={false} axisLine={false} tickMargin={10} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    domain={['auto', 'dataMax + 100']}
                  />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator='line' />} />
                  <Area
                    dataKey='value'
                    type='natural'
                    fill='#ca202655'
                    fillOpacity={0.4}
                    stroke='#CA2026'
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      <div className='box mt-6 space-y-3 rounded-[30px] p-7 dark:bg-gray-900'>
        <div className='flex w-full justify-between gap-2'>
          <h3 className='text-heading text-xl font-bold'>Setup Guide</h3>
          <div className='flex items-center gap-2'>
            <p className='border-border flex h-6 w-6 items-center justify-center rounded-full border'>
              <MoreHorizontal className='text-heading h-4.5 w-4.5' />
            </p>
            <p className='border-border flex h-6 w-6 items-center justify-center rounded-full border'>
              <ChevronDown className='text-heading h-4.5 w-4.5' />
            </p>
          </div>
        </div>
        <p className='font-sm text-paragraph'>
          Use the personalized guide to get your store up and running.
        </p>
        <div className='border-border text-paragraph mt-5 w-fit rounded-[15px] border px-8 py-3 font-medium'>
          2/9 Complete
        </div>
      </div>
    </div>
  );
}

function MetricCard({ value, label, img }) {
  return (
    <div className='box flex items-center gap-5 rounded-[15px] px-[15px] py-[13px] dark:bg-gray-900'>
      <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF1F1]'>
        <Image src={img} alt='icon' width={17} height={17} className='object-contain' />
      </div>
      <div>
        <p className='text-heading text-lg font-semibold md:text-xl'>{value}</p>
        <p className='text-small text-sm'>{label}</p>
      </div>
    </div>
  );
}
