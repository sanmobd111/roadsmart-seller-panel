import React from 'react';
import { BasicDashboardHeader } from '../../components/dashboard-header';
import AddPartsForm from '../add-vehicle/components/add-parts-form';

const AddVehicle = () => {
  return (
    <div>
      <BasicDashboardHeader title={'Products'} />
      <AddPartsForm />
    </div>
  );
};

export default AddVehicle;