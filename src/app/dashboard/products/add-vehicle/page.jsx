import React from 'react';
import VehicleListingForm from './components/VehicleListingForm';
import { BasicDashboardHeader } from '../../components/dashboard-header';

const AddVehicle = () => {
  return (
    <div>
      <BasicDashboardHeader title={'Add Vehicle'} />
      <VehicleListingForm />
    </div>
  );
};

export default AddVehicle;