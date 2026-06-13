import React from 'react';
import PageHeader from '../components/PageHeader';
import Services from '../components/Services';
import AppointmentSection from '../components/AppointmentSection';
import Pricing from '../components/Pricing';

const ServicesPage: React.FC = () => {
  return (
    <div>
      <PageHeader title="Our Services" bgImage="/img/istockphoto-165667163-612x612.jpg" />
      <div className="-mt-20">
        <Services />
      </div>
      <Pricing />
      <AppointmentSection />
    </div>
  );
};

export default ServicesPage;
