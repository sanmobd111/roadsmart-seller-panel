'use client';

import { Button } from '@/components/ui/button';
import { Minus } from 'lucide-react';
import dynamic from 'next/dynamic';
export const AnalyticsCardChartDynamic = dynamic(
  () => import('./analytics-card-chart').then((mod) => mod.AnalyticsCardChart),
  { ssr: false },
);

import Link from 'next/link';
import { AnalysisCardContainer } from './analytics-card-container';
import { AnalyticsCardDateControl } from './analytics-card-date-control';

export function AnalyticsBoardControl() {
  return (
    <div className='mt-7'>
      {/* controls  */}
      <div className='flex flex-wrap items-center justify-between gap-5'>
        <div className='flex items-center justify-center gap-9'>
          <div>
            <Button className={'w-[118px]'}>Today</Button>
            <Link href={'/dashboard/analytics/reports'}>
              <Button variant={'ghost'} className={'ml-3'}>
                Reports
              </Button>
            </Link>
          </div>
          <small className='text-small'>Compare to: Yesterday</small>
        </div>
        <div className='flex items-center justify-center gap-9 md:gap-[78px]'>
          <small className='text-small'>Auto Refresh</small>
          <small className='text-small'>Customize</small>
        </div>
      </div>
      {/* analytics board cards  */}
      <div className='my-[33px] grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3'>
        <AnalysisCardContainer title={'Total Sales'} subTitle='Zk 0.00'>
          <div className='w-full'>
            <AnalyticsCardChartDynamic />
            <AnalyticsCardDateControl
              initialDateRange={{
                from: new Date('2023-06-24'),
                to: new Date('2023-07-24'),
              }}
            />
          </div>
        </AnalysisCardContainer>
        <AnalysisCardContainer title={'Sales By Channel'} subTitle=''>
          <p className='text-small text-center text-xs'>There was no data for this date range</p>
        </AnalysisCardContainer>
        <AnalysisCardContainer title={'Online Store Session'} subTitle='0'>
          <div className='w-full'>
            <AnalyticsCardChartDynamic />
            <AnalyticsCardDateControl
              initialDateRange={{
                from: null,
                to: null,
              }}
            />
          </div>
        </AnalysisCardContainer>
        <AnalysisCardContainer
          title={'Online Store Conversion Rate'}
          subTitle='0%'
          childrenClass={'items-end'}
        >
          <div className='flex w-full flex-col gap-4'>
            {[{}, {}, {}].map((item, index) => (
              <div key={index} className='flex items-center justify-between border-b pb-1'>
                <div>
                  <p className='text-paragraph text-sm'>Added To Cart</p>
                  <small className='text-small text-xs'>0 Sessions</small>
                </div>
                <small className='text-small text-xs'>0.00%</small>
                <small>
                  <Minus className='text-small' size={12} />
                </small>
              </div>
            ))}
          </div>
        </AnalysisCardContainer>
        <AnalysisCardContainer title={'Total Orders'} subTitle='Zk 0.00'>
          <div className='w-full'>
            <AnalyticsCardChartDynamic />
            <AnalyticsCardDateControl
              initialDateRange={{
                from: null,
                to: null,
              }}
            />
          </div>
        </AnalysisCardContainer>
        <AnalysisCardContainer title={'Average Value Order'} subTitle='Zk 0.00'>
          <div className='w-full'>
            <AnalyticsCardChartDynamic />
            <AnalyticsCardDateControl
              initialDateRange={{
                from: null,
                to: null,
              }}
            />
          </div>
        </AnalysisCardContainer>
        <AnalysisCardContainer title={'Top Selling Product'} subTitle=''>
          <p className='text-small text-center text-xs'>There was no data for this date range</p>
        </AnalysisCardContainer>
        <AnalysisCardContainer title={'Customer Cohort Analysis'} subTitle=''>
          <p className='text-small text-center text-xs'>There was no data for this date range</p>
        </AnalysisCardContainer>
        <AnalysisCardContainer title={'Returning Customer Rate'} subTitle='Zk 0.00'>
          <div className='w-full'>
            <AnalyticsCardChartDynamic />
            <AnalyticsCardDateControl
              initialDateRange={{
                from: null,
                to: null,
              }}
            />
          </div>
        </AnalysisCardContainer>
      </div>
    </div>
  );
}
