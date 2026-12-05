import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ServiceCategoryId } from '../data/platformData';

interface FooterProps {
  onSelectService: (category: ServiceCategoryId) => void;
  onSelectCountry: (country: string) => void;
  onScrollToEnquiry: () => void;
}

type LegalDocType = 'privacy' | 'terms' | null;

export const Footer: React.FC<FooterProps> = ({
  onSelectService,
  onSelectCountry,
  onScrollToEnquiry,
}) => {
  const [legalModal, setLegalModal] = useState<LegalDocType>(null);

  return (
    <footer className="bg-[#011627] text-[#fdfffc] border-t border-[#fdfffc]/12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#fdfffc]/12">
          {/* Column 1: Company Overview */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-serif text-2xl font-semibold tracking-tight text-[#fdfffc] inline-block mb-4"
            >
              ConsularDesk
            </a>
            <p className="text-sm text-[#fdfffc]/70 leading-relaxed max-w-sm mb-5">
              A dedicated international document verification, MEA Apostille, and Embassy Attestation
              assistance platform supporting educational, personal, commercial, and PCC requirements
              across India.
            </p>
            <button
              type="button"
              onClick={onScrollToEnquiry}
              className="text-sm font-semibold text-[#2ec4b6] hover:text-[#fdfffc] transition-colors"
            >
              Start a Document Consultation →
            </button>
          </div>

          {/* Column 2: Attestation Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#fdfffc] mb-4">Attestation Services</h3>
            <ul className="space-y-2.5 text-sm text-[#fdfffc]/70">
              <li>
                <a
                  href="#service-educational"
                  className="hover:text-[#fdfffc] transition-colors"
                >
                  Educational Attestation
                </a>
              </li>
              <li>
                <a href="#service-personal" className="hover:text-[#fdfffc] transition-colors">
                  Personal Attestation
                </a>
              </li>
              <li>
                <a
                  href="#service-commercial"
                  className="hover:text-[#fdfffc] transition-colors"
                >
                  Commercial Attestation
                </a>
              </li>
              <li>
                <a href="#service-pcc" className="hover:text-[#fdfffc] transition-colors">
                  PCC Services
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectService('educational')}
                  className="hover:text-[#2ec4b6] transition-colors text-left"
                >
                  HRD &amp; WES Guidance
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Country-Wise Services */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#fdfffc] mb-4">Country-Wise Services</h3>
            <ul className="space-y-2.5 text-sm text-[#fdfffc]/70">
              {['UAE', 'Saudi Arabia', 'Qatar', 'Germany', 'United Kingdom', 'Canada'].map(
                (country) => (
                  <li key={country}>
                    <button
                      type="button"
                      onClick={() => onSelectCountry(country)}
                      className="hover:text-[#fdfffc] transition-colors text-left"
                    >
                      {country}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 4: Apostille Info & Consultation Desk */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#fdfffc] mb-4">
              Apostille Information &amp; Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#fdfffc]/70 mb-5">
              <li>
                <a href="#comparison" className="hover:text-[#fdfffc] transition-colors">
                  MEA Apostille vs. Embassy Attestation
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#fdfffc] transition-colors">
                  5-Step Verification Process
                </a>
              </li>
              <li>
                <a href="#knowledge-centre" className="hover:text-[#fdfffc] transition-colors">
                  Document Requirements &amp; Guides
                </a>
              </li>
              <li>
                <a href="#trust-faq" className="hover:text-[#fdfffc] transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#enquiry" className="hover:text-[#2ec4b6] transition-colors">
                  Contact &amp; Online Enquiry Desk
                </a>
              </li>
            </ul>
            <p className="text-xs text-[#fdfffc]/52 leading-relaxed">
              Pan-India document consultation available via the online enquiry desk. Direct office
              contact and dispatch details are confirmed alongside your requirement checklist.
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#fdfffc]/55">
          <p>© {new Date().getFullYear()} ConsularDesk India. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-[#fdfffc] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-[#fdfffc] transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modal Dialog */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#011627]/80 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#fdfffc] text-[#011627] rounded-xl border border-[#011627]/15 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#011627]/12">
              <h3 id="legal-modal-title" className="font-serif text-2xl font-semibold">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                aria-label="Close legal information"
                onClick={() => setLegalModal(null)}
                className="w-9 h-9 rounded-md border border-[#011627]/15 flex items-center justify-center text-[#011627]/70 hover:text-[#011627]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4 text-sm text-[#011627]/78 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    ConsularDesk collects only the contact information and document details you
                    voluntarily submit through our enquiry desk to review applicable Embassy
                    Attestation, MEA Apostille, or verification requirements.
                  </p>
                  <p>
                    Submitted details are handled strictly for consultation and service
                    coordination. We do not sell personal contact records or certificate metadata to
                    third-party marketers.
                  </p>
                  <p>
                    Physical originals are never requested until applicable verification rules,
                    authority channels, and secure intake procedures have been confirmed with you.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Information published on this platform provides general procedural guidance on
                    Indian MEA Apostille and Embassy Attestation pathways. Final authentication
                    requirements, supporting paperwork, fees, and timelines are governed by the
                    respective Indian state departments, Ministry of External Affairs (MEA), and
                    foreign diplomatic missions.
                  </p>
                  <p>
                    ConsularDesk assists with document review, coordination, and procedural guidance
                    and is not itself a government ministry or foreign embassy. Every enquiry is
                    verified against current official rules prior to formal submission.
                  </p>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-[#011627]/12 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2 text-sm font-semibold text-[#fdfffc] bg-[#011627] hover:bg-[#0a243b] rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
