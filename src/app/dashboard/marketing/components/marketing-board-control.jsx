'use client';

import { Button } from '@/components/ui/button';
import dynamic from 'next/dynamic';
export const MarketingCardChartDynamic = dynamic(
  () => import('./marketing-card-chart').then((mod) => mod.MarketingCardChart),
  { ssr: false },
);

import { MarketingCardContainer } from './marketing-card-container';

export function MarketingBoardControl() {
  return (
    <div className='mt-7'>
      {/* controls  */}
      <div className='flex flex-wrap items-center justify-between gap-5'>
        <div className='flex items-center justify-center gap-9'>
          <Button className={'w-[118px]'}>Today</Button>
          <small className='text-small'>Compare to: Jan 10-Feb 10,2025</small>
        </div>
        <div className='flex items-center justify-center gap-9 md:gap-[78px]'>
          <small className='text-small'>Auto Refresh</small>
          <small className='text-small'>Customize</small>
        </div>
      </div>
      {/* analytics board cards  */}
      <div className='my-[33px] grid grid-cols-1 gap-x-5 gap-y-8 lg:grid-cols-2 xl:grid-cols-3'>
        <MarketingCardContainer title={'Lorem Ipsum is dummy text'} subTitle='1'>
          <div className='w-full'>
            <MarketingCardChartDynamic />
          </div>
        </MarketingCardContainer>
        <MarketingCardContainer title={'Lorem Ipsum is dummy text'} subTitle='1'>
          <div className='w-full'>
            <MarketingCardChartDynamic />
          </div>
        </MarketingCardContainer>
        <MarketingCardContainer title={'Lorem Ipsum is dummy text'} subTitle='1'>
          <div className='w-full'>
            <MarketingCardChartDynamic />
          </div>
        </MarketingCardContainer>
        <MarketingCardContainer title={'Lorem Ipsum is dummy text'} subTitle='1'>
          <div className='w-full'>
            <MarketingCardChartDynamic />
          </div>
        </MarketingCardContainer>
        <MarketingCardContainer title={'Lorem Ipsum is dummy text'} subTitle='1'>
          <div className='w-full'>
            <MarketingCardChartDynamic />
          </div>
        </MarketingCardContainer>
        <MarketingCardContainer title={'Lorem Ipsum is dummy text'} subTitle='1'>
          <div className='w-full'>
            <MarketingCardChartDynamic />
          </div>
        </MarketingCardContainer>
      </div>
    </div>
  );
}
