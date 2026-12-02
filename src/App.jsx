import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustedBy from './components/TrustedBy';
import ServicesSection from './components/ServicesSection';
import WhyChooseSection from './components/WhyChooseSection';
import TestimonialsSection from './components/TestimonialsSection';
import EnquirySection from './components/EnquirySection';
import Footer from './components/Footer';
import ServiceModal from './components/ServiceModal';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [enquiryService, setEnquiryService] = useState('');

  const handleEnquireFromModal = (serviceTitle) => {
    setEnquiryService(serviceTitle);
    setSelectedService(null);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="page-shell">
      <Navbar onSelectService={setSelectedService} />
      <main>
        <HeroSection />
        <TrustedBy />
        <ServicesSection onSelectService={setSelectedService} />
        <WhyChooseSection />
        <TestimonialsSection />
        <EnquirySection
          selectedService={enquiryService}
          onSelectService={setEnquiryService}
        />
      </main>
      <Footer onSelectService={setSelectedService} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onEnquire={handleEnquireFromModal}
      />
    </div>
  );
}
