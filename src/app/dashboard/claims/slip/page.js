import { BasicDashboardHeader } from '../../components/dashboard-header';
import { SlipContent } from './components/slip-content';

export default function DashboardSlipPage() {
  return (
    <>
      <BasicDashboardHeader title={'Slip'} />
      <SlipContent />
    </>
  );
}
