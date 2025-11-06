import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { CompleteServiceContent } from './components/complete-service-content';

export default function DashboardProductServiceCompletePage() {
  return (
    <>
      <BasicDashboardHeader title={`Service`} />
      <CompleteServiceContent />
    </>
  );
}
