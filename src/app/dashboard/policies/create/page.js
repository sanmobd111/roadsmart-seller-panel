import { BasicDashboardHeader } from '../../components/dashboard-header';
import { CreatePolicyForm } from './components/create-policy-form';

export default function DashboardCreatePoliciesPage() {
  return (
    <>
      <BasicDashboardHeader title={'Policy'} />
      <CreatePolicyForm />
    </>
  );
}
