import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import TrustedBy from '../components/TrustedBy';
import ServicesSection from '../components/ServicesSection';
import WhyChooseSection from '../components/WhyChooseSection';
import TestimonialsSection from '../components/TestimonialsSection';
import EnquirySection from '../components/EnquirySection';
import Footer from '../components/Footer';

export default function HomePage() {
  const [enquiryService, setEnquiryService] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location]);

  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <HeroSection />
        <TrustedBy />
        <ServicesSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <EnquirySection
          selectedService={enquiryService}
          onSelectService={setEnquiryService}
        />
      </main>
      <Footer />
    </div>
  );
}
