import { BasicDashboardHeader } from '../components/dashboard-header';
import { DiscountsContents } from './components/discount-contents';

export default function DashboardDiscountsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Discounts'} />
      <DiscountsContents />
    </>
  );
}
