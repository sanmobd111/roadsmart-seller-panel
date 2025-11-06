import { BasicDashboardHeader } from '@/app/dashboard/components/dashboard-header';
import AnalyticsDashboard from './components/analytic-dashboard';
import ProductOptions from './components/product-options';
import SellOptions from './components/sell-online';
import StoreOptions from './components/store-options';

export default function DashboardHomePage() {
  return (
    <>
      <BasicDashboardHeader title={'Home'} />
      <AnalyticsDashboard />
      <ProductOptions />
      <SellOptions />
      <StoreOptions />
    </>
  );
}
