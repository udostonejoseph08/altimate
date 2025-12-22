import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import FeaturesSection from '../components/sections/FeaturesSection';
import ToolsSection from '../components/sections/ToolsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import TrustedBySection from '../components/sections/TrustedBySection';
import PricingSection from '../components/sections/PricingSection';
import FAQSection from '../components/sections/FAQSection';
import CTASection from '../components/sections/CTASection';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>ToolSuite - All-in-One Platform | 50+ Premium AI Tools for $29.95/mo</title>
        <meta name="description" content="Access 50+ premium AI tools for product research, eCommerce, content creation, advertising, and automation. One subscription, one login. Save $6,000+ monthly. Trusted by 4,000+ users." />
        <link rel="canonical" href="https://toolsuite.co.uk/" />
      </Helmet>
      <div className="min-h-screen bg-[#0B0D13]">
        <Header />
        <main role="main" aria-label="Main content">
          <HeroSection />
          <TrustedBySection />
          <FeaturesSection />
          <ToolsSection />
          <TestimonialsSection />
          <PricingSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
