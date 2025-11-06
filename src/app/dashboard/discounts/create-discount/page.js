import { BasicDashboardHeader } from '../../components/dashboard-header';
import { CreateDiscountFormContainer } from './components/create-discount-form-container';

export default function CreateDiscountPage() {
  return (
    <>
      <BasicDashboardHeader title={'Create Discounts'} />
      <CreateDiscountFormContainer />
    </>
  );
}
