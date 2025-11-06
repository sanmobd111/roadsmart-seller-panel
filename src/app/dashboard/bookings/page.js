import { BasicDashboardHeader } from '../components/dashboard-header';
import { BookingsContents } from './components/bookings-content';

export default function DashboardBookingsPage() {
  return (
    <>
      <BasicDashboardHeader title={'Bookings'} />
      <BookingsContents />
    </>
  );
}
