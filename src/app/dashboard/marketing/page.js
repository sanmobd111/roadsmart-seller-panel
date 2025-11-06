import { BasicDashboardHeader } from '../components/dashboard-header';
import { MarketingBoardControl } from './components/marketing-board-control';

export default function DashboardMarketingPage() {
  return (
    <>
      <BasicDashboardHeader title={'Marketing'} />
      <MarketingBoardControl />
    </>
  );
}
