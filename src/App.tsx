import {useRef, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AboutSection} from './components/AboutSection';
import {ArchitectureDiagram} from './components/ArchitectureDiagram';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {InquiryInviteSection} from './components/InquiryInviteSection';
import {Navbar} from './components/Navbar';
import {ProcessSection} from './components/ProcessSection';
import {ProjectsSection} from './components/ProjectsSection';
import {ServicesSection} from './components/ServicesSection';
import {TechnologiesSection} from './components/TechnologiesSection';
import {ServiceOption} from './data/portfolioData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption | ''>('');
  const fullNameInputRef = useRef<HTMLInputElement | null>(null);

  const handleSelectServiceAndScroll = (serviceOption: ServiceOption) => {
    setSelectedService(serviceOption);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    window.setTimeout(() => {
      fullNameInputRef.current?.focus({preventScroll: true});
    }, 450);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07152E] text-[#F5F7FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#FFB000] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#07152E]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection onSelectServiceAndScroll={handleSelectServiceAndScroll} />
          <ArchitectureDiagram />
          <ServicesSection onSelectServiceAndScroll={handleSelectServiceAndScroll} />
          <ProjectsSection />
          <AboutSection />
          <TechnologiesSection />
          <ProcessSection />
          <InquiryInviteSection />
          <ContactSection
            selectedService={selectedService}
            onServiceChange={setSelectedService}
            fullNameInputRef={fullNameInputRef}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
