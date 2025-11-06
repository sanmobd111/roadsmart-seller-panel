import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { ServicesDetailsContent } from './components/services-details-content';

export default function DashboardProductServicePage({ params }) {
  return (
    <>
      <BasicDashboardHeader title={`Repair`} />
      <ServicesDetailsContent />
    </>
  );
}
