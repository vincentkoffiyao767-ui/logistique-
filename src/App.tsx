import {useCallback, useEffect, useState} from 'react';
import {LoadingScreen} from './components/LoadingScreen';
import {WelcomeModal} from './components/WelcomeModal';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {MasonryGallerySection} from './components/MasonryGallerySection';
import {AboutAndWhySection} from './components/AboutAndWhySection';
import {LogisticsCarouselSection} from './components/LogisticsCarouselSection';
import {DestinationsSection} from './components/DestinationsSection';
import {TrackingSection} from './components/TrackingSection';
import {QuoteSection} from './components/QuoteSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {LegalModal} from './components/LegalModal';
import type {LegalModalType} from './types/logistics';

const WELCOME_STORAGE_KEY = 'klt_welcome_popup_seen_v1';

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedDestination, setPreselectedDestination] = useState('');
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    try {
      const alreadySeen = window.localStorage.getItem(WELCOME_STORAGE_KEY);
      if (!alreadySeen) {
        setShowWelcome(true);
      }
    } catch {
      setShowWelcome(true);
    }
  }, []);

  const handleCloseWelcome = useCallback(() => {
    setShowWelcome(false);
    try {
      window.localStorage.setItem(WELCOME_STORAGE_KEY, '1');
    } catch {
      // Storage unavailable in restricted browser contexts
    }
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToSection('devis');
  };

  const handleSelectDestinationForQuote = (destinationName: string) => {
    setPreselectedDestination(destinationName);
    scrollToSection('devis');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <LoadingScreen visible={showLoader} durationMs={5000} onComplete={handleLoaderComplete} />

      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onNavigateSection={scrollToSection} />

      <main>
        <HeroSection
          ready={!showLoader}
          onExploreServices={() => scrollToSection('services')}
          onRequestQuote={() => scrollToSection('devis')}
        />

        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />

        <MasonryGallerySection onSelectServiceForQuote={handleSelectServiceForQuote} />

        <AboutAndWhySection onRequestQuote={() => scrollToSection('devis')} />

        <LogisticsCarouselSection onSelectServiceForQuote={handleSelectServiceForQuote} />

        <DestinationsSection onSelectDestinationForQuote={handleSelectDestinationForQuote} />

        <TrackingSection onGoToContact={() => scrollToSection('contact')} />

        <QuoteSection
          preselectedService={preselectedService}
          preselectedDestination={preselectedDestination}
        />

        <TestimonialsSection />

        <ContactSection />
      </main>

      <Footer
        onNavigateSection={scrollToSection}
        onSelectServiceForQuote={handleSelectServiceForQuote}
        onOpenLegal={setLegalModal}
      />

      <LegalModal activeModal={legalModal} onClose={() => setLegalModal(null)} />

      <WelcomeModal
        open={showWelcome}
        onClose={handleCloseWelcome}
        onNavigateSection={scrollToSection}
      />
    </div>
  );
}
