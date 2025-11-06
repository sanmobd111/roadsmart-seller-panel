import { cn } from '@/lib/utils';

export function AnalysisCardContainer({ title, subTitle, childrenClass, children }) {
  return (
    <div className='border-primary/5 bg-primary/3 flex min-h-60 flex-col rounded-[20px] border p-6 dark:bg-gray-900'>
      <AnalyticsCardHeader title={title} subTitle={subTitle} />
      <div className={cn('flex flex-1 items-center justify-center', childrenClass)}>{children}</div>
    </div>
  );
}

function AnalyticsCardHeader({ title, subTitle }) {
  return (
    <div className=''>
      <p className='text-paragraph font-semibold capitalize'>{title}</p>
      <h4 className='text-heading text-xl font-bold'>{subTitle}</h4>
    </div>
  );
}
