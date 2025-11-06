import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import RoutingRules from '../components/routing-rules';
import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';

export default function OrderRoutingPage() {
  return (
    <>
      <BasicDashboardHeader title='Order Routing' backBtn />

      <div className='card-box'>
        <RoutingRules />
      </div>

      <div className='mt-6 text-center'>
        <p className='text-paragraph text-sm'>
          Learn more about{' '}
          <Link href='#' className='text-blue-500 hover:underline'>
            order routing
          </Link>
        </p>
      </div>
    </>
  );
}
