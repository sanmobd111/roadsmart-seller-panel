import { BasicDashboardHeader } from '../../components/dashboard-header';
import { FindServices } from './components/find-services';
import ServicesTable from './components/services-table';

export default function DashboardServicesPage() {
  return (
    <>
      <BasicDashboardHeader title={'Services'} />
      {/* <ServicesContents /> */}
      <ServicesTable />
      {/* Find your  services  in RoadSmart’s catalogue */}
      <FindServices />
    </>
  );
}
