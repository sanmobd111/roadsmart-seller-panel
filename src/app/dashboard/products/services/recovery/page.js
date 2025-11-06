import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import { VehicleRecoveryContent } from './components/vehicle-recovery-content';

export default function DashboardProductsServiceVariantPage() {
  return (
    <>
      <BasicDashboardHeader title={'Vehicle Recovery'} />
      <VehicleRecoveryContent />
    </>
  );
}
