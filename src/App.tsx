import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CareFormatSection } from './components/CareFormatSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntakeFormSection } from './components/IntakeFormSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { PracticeSection } from './components/PracticeSection';
import { ProtocolsSection } from './components/ProtocolsSection';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F9F7F2] text-[#183528]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#183528] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#F9F7F2]"
        >
          Ir para o conteúdo principal
        </a>

        <Navbar />

        <main id="conteudo-principal">
          <HeroSection />
          <AboutSection />
          <PracticeSection />
          <ProtocolsSection />
          <CareFormatSection />
          <IntakeFormSection />
          <LocationSection />
          <ContactSection />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
