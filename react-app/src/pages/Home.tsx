import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import Banner from '../components/Banner';
import About from '../components/About';
import Services from '../components/Services';
import AppointmentSection from '../components/AppointmentSection';
import Offer from '../components/Offer';
import Pricing from '../components/Pricing';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import MedicalSummary from '../components/MedicalSummary';
import StoreSection from '../components/StoreSection';
import CommunitySection from '../components/CommunitySection';

const Home: React.FC = () => {
  return (
    <div>
      <HeroCarousel />
      <Banner />
      <About />
      <Services />
      <MedicalSummary />
      <AppointmentSection />
      <Offer />
      <Pricing />
      <StoreSection />
      <CommunitySection />
      <Testimonials />
      <Team />
    </div>
  );
};

export default Home;
