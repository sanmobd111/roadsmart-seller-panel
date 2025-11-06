'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { UserControls } from './user-controls';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function BasicDashboardHeader({ title, backBtn = false }) {
  const navigate = useRouter();
  return (
    <div className='dark:border-input mb-4 flex items-center justify-between gap-5 border-b border-[#BEBEBE] pb-[11px]'>
      <div className='flex items-center gap-2'>
        {backBtn && <ArrowLeft onClick={() => navigate.back()} className='cursor-pointer' />}
        <SidebarTrigger showMenuIcon className='flex md:hidden' />
        <h2 className='text-heading text-lg font-bold lg:text-xl'>{title || 'Dashboard'}</h2>
      </div>
      <UserControls />
    </div>
  );
}

export function ActionDashboardHeader({ title, status, children }) {
  return (
    <div className='dark:border-input mb-4 flex items-center justify-between gap-5 border-b border-[#BEBEBE] pb-[11px]'>
      <div className='flex flex-1 items-center justify-between gap-5'>
        <div className='flex flex-wrap items-center gap-3'>
          <SidebarTrigger showMenuIcon className='flex md:hidden' />
          <h2 className='text-heading text-lg font-bold lg:text-xl'>{title || 'Dashboard'}</h2>
          {status && (
            <Badge
              className={cn(
                status === 'Draft'
                  ? 'bg-gray-100 text-gray-600 dark:bg-gray-500/10 dark:text-gray-400'
                  : status === 'Ordered'
                    ? 'bg-[#FFF4E5] text-[#F59E0B] dark:bg-[#F59E0B]/10'
                    : status === 'Partial'
                      ? 'bg-[#E8F5FF] text-[#0EA5E9] dark:bg-[#0EA5E9]/10'
                      : status === 'Received'
                        ? 'bg-[#EAF8E2] text-[#56BD18] dark:bg-[#56BD18]/10'
                        : status === 'Closed'
                          ? 'bg-[#FCE8E6] text-[#CA2026] dark:bg-[#CA2026]/10'
                          : 'bg-gray-100 text-gray-500 dark:bg-gray-500/20 dark:text-gray-400',
              )}
            >
              {status}
            </Badge>
          )}
        </div>
        {children}
      </div>
      <UserControls />
    </div>
  );
}
