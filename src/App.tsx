/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServiceDiscovery } from './components/ServiceDiscovery';
import { ProcessTimeline } from './components/ProcessTimeline';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CountryExplorer } from './components/CountryExplorer';
import { ApostilleComparison } from './components/ApostilleComparison';
import { KnowledgeCentre } from './components/KnowledgeCentre';
import { TrustAndFaq } from './components/TrustAndFaq';
import { EnquiryPrefill, EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { ServiceCategoryId } from './data/platformData';

export default function App() {
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill>({ nonce: 0 });

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const handleOpenEnquiry = useCallback(
    (opts?: { category?: ServiceCategoryId; documentType?: string; country?: string }) => {
      if (opts) {
        setEnquiryPrefill((prev) => ({
          category: opts.category,
          documentType: opts.documentType,
          country: opts.country,
          nonce: prev.nonce + 1,
        }));
      }
      scrollToSection('enquiry');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#fdfffc] text-[#011627]">
      <Navbar onRequestConsultation={() => handleOpenEnquiry()} />

      <main>
        <HeroSection
          onGetConsultation={() => handleOpenEnquiry()}
          onExploreServices={() => scrollToSection('services')}
        />

        <ServiceDiscovery
          onSelectServiceForEnquiry={(category, documentType) =>
            handleOpenEnquiry({ category, documentType })
          }
        />

        <ProcessTimeline onStartEnquiry={() => handleOpenEnquiry()} />

        <WhyChooseUs onRequestConsultation={() => handleOpenEnquiry()} />

        <CountryExplorer
          onSelectCountryForEnquiry={(country) => handleOpenEnquiry({ country })}
        />

        <ApostilleComparison onUnderstandRequirements={() => handleOpenEnquiry()} />

        <KnowledgeCentre
          onEnquireFromGuide={(category) => handleOpenEnquiry({ category })}
        />

        <TrustAndFaq onRequestConsultation={() => handleOpenEnquiry()} />

        <EnquirySection prefill={enquiryPrefill} />
      </main>

      <Footer
        onSelectService={(category) => handleOpenEnquiry({ category })}
        onSelectCountry={(country) => handleOpenEnquiry({ country })}
        onScrollToEnquiry={() => handleOpenEnquiry()}
      />
    </div>
  );
}
