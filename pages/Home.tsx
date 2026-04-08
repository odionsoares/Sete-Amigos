import React from 'react';
import Hero from '../components/Hero';
import SpotlightSection from '../components/SpotlightSection';
import HowItWorks from '../components/HowItWorks';
import ComparisonSection from '../components/ComparisonSection';
import ProductShowcase from '../components/ProductShowcase';
import OpportunitySection from '../components/OpportunitySection';
import TestimonialsSection from '../components/TestimonialsSection';
import SecuritySection from '../components/SecuritySection';
import FAQ from '../components/FAQ';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <SpotlightSection />
      <HowItWorks />
      <ComparisonSection />
      <ProductShowcase />
      <OpportunitySection />
      <TestimonialsSection />
      <SecuritySection />
      <FAQ />
    </>
  );
};

export default Home;
