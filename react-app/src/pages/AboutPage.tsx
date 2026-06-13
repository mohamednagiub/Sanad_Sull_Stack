import React from 'react';
import PageHeader from '../components/PageHeader';
import About from '../components/About';
import Team from '../components/Team';

const AboutPage: React.FC = () => {
  return (
    <div>
      <PageHeader title="About Us" bgImage="/img/WhatsApp Image 2025-12-09 at 19.06.27_78fe1cf4.jpg" />
      <div className="-mt-20">
        <About />
      </div>
      <Team />
    </div>
  );
};

export default AboutPage;
