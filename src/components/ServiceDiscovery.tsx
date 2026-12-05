import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, FileText, ShieldCheck, X } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceCategoryId,
} from '../data/platformData';
import { SafeImage } from './SafeImage';

interface ServiceDiscoveryProps {
  onSelectServiceForEnquiry: (category: ServiceCategoryId, documentType?: string) => void;
}

export const ServiceDiscovery: React.FC<ServiceDiscoveryProps> = ({
  onSelectServiceForEnquiry,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedModalCategory, setSelectedModalCategory] = useState<ServiceCategory | null>(null);
  const [activeQuickJump, setActiveQuickJump] = useState<ServiceCategoryId>('educational');

  const educational = SERVICE_CATEGORIES[0];
  const personal = SERVICE_CATEGORIES[1];
  const commercial = SERVICE_CATEGORIES[2];
  const pcc = SERVICE_CATEGORIES[3];

  const handleJump = (id: ServiceCategoryId) => {
    setActiveQuickJump(id);
    const el = document.getElementById(`service-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="bg-[#fdfffc] text-[#011627]">
      {/* Section Header + Interactive Category Jump Bar */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-20 lg:pt-28 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#011627]/12 pb-10">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#0e7a70] mb-3">
              Document-Based Service Discovery
            </p>
            <h2
              className="font-serif font-semibold text-[#011627] leading-[1.12] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
            >
              Four Core Authentication Pathways Across India
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base text-[#011627]/72 leading-relaxed mb-6">
              Select your document category below to inspect typical authority sequences or start an
              enquiry pre-filled with your exact certificate type.
            </p>
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#f4f7f8] rounded-lg border border-[#011627]/10"
              role="navigation"
              aria-label="Service categories"
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleJump(cat.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeQuickJump === cat.id
                      ? 'bg-[#011627] text-[#fdfffc]'
                      : 'text-[#011627]/70 hover:text-[#011627]'
                  }`}
                >
                  {cat.index}. {cat.shortName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* A. EDUCATIONAL CERTIFICATE ATTESTATION — Asymmetric Editorial Feature Spread */}
      <div
        id="service-educational"
        className="scroll-mt-24 max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 relative">
            <div className="h-full min-h-[340px] lg:min-h-[480px] rounded-xl overflow-hidden bg-[#f4f7f8] border border-[#011627]/10">
              <SafeImage
                src={educational.image!}
                alt={educational.imageAlt}
                fallbackTitle={educational.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <div className="flex items-center gap-3 text-sm text-[#011627]/55 mb-3">
                <span className="font-semibold text-[#0e7a70] tabular-nums">
                  {educational.index}
                </span>
                <span aria-hidden="true">/</span>
                <span>Academic &amp; University Credentials</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#011627] leading-tight mb-4">
                {educational.title}
              </h3>

              <p className="text-base text-[#011627]/75 leading-relaxed mb-8 max-w-[60ch]">
                {educational.description}
              </p>

              <div className="border-t border-[#011627]/12">
                {educational.items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onSelectServiceForEnquiry('educational', item)}
                    className="group w-full py-3.5 border-b border-[#011627]/10 flex items-center justify-between gap-4 text-left hover:bg-[#f4f7f8] px-2 -mx-2 rounded transition-colors"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#011627] group-hover:text-[#0e7a70] transition-colors">
                      {item}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#011627]/50 group-hover:text-[#011627] shrink-0 whitespace-nowrap">
                      <span>Enquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setSelectedModalCategory(educational)}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#fdfffc] bg-[#011627] hover:bg-[#0a243b] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>{educational.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectServiceForEnquiry('educational')}
                className="text-sm font-semibold text-[#e71d36] hover:text-[#c9142b] transition-colors py-2 whitespace-nowrap shrink-0"
              >
                Request HRD / Degree Checklist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* B. PERSONAL CERTIFICATE ATTESTATION — Reversed Paper Surface & Framed Editorial Composition */}
      <div
        id="service-personal"
        className="scroll-mt-24 bg-[#f4f7f8] border-y border-[#011627]/8 py-16 lg:py-24"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-sm text-[#011627]/55 mb-3">
                  <span className="font-semibold text-[#a66200] tabular-nums">
                    {personal.index}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>Civil Registry &amp; Family Documentation</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#011627] leading-tight mb-4">
                  {personal.title}
                </h3>

                <p className="text-base text-[#011627]/75 leading-relaxed mb-8 max-w-[60ch]">
                  {personal.description}
                </p>

                {/* Two-column editorial checklist grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                  {personal.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onSelectServiceForEnquiry('personal', item)}
                      className="group p-4 bg-[#fdfffc] border border-[#011627]/10 hover:border-[#0e7a70] rounded-lg text-left transition-colors flex items-start justify-between gap-2"
                    >
                      <span className="text-sm font-medium text-[#011627] group-hover:text-[#0e7a70] leading-snug">
                        {item}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#011627]/40 group-hover:text-[#0e7a70] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#011627]/65 leading-relaxed bg-[#fdfffc] border border-[#011627]/10 rounded-lg p-4">
                  <strong className="font-semibold text-[#011627]">Preparation Guidance: </strong>
                  {personal.preparationNote}
                </p>
              </div>

              <div className="pt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedModalCategory(personal)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#fdfffc] bg-[#011627] hover:bg-[#0a243b] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{personal.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectServiceForEnquiry('personal')}
                  className="text-sm font-semibold text-[#e71d36] hover:text-[#c9142b] transition-colors py-2 whitespace-nowrap shrink-0"
                >
                  Verify Family Visa Documents
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="h-full min-h-[340px] lg:min-h-[500px] rounded-xl overflow-hidden bg-[#fdfffc] p-3 border border-[#011627]/10">
                <SafeImage
                  src={personal.image!}
                  alt={personal.imageAlt}
                  fallbackTitle={personal.title}
                  className="w-full h-full object-cover rounded-lg transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* C. COMMERCIAL CERTIFICATE ATTESTATION — Full-Width Deep Navy Corporate Showcase */}
      <div
        id="service-commercial"
        className="scroll-mt-24 bg-[#011627] text-[#fdfffc] py-20 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-sm text-[#fdfffc]/60 mb-3">
                <span className="font-semibold text-[#ff9f1c] tabular-nums">
                  {commercial.index}
                </span>
                <span aria-hidden="true">/</span>
                <span>International Trade &amp; Corporate Filings</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#fdfffc] leading-tight mb-4">
                {commercial.title}
              </h3>

              <p className="text-base text-[#fdfffc]/78 leading-relaxed mb-8">
                {commercial.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedModalCategory(commercial)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{commercial.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectServiceForEnquiry('commercial')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#fdfffc] border border-[#fdfffc]/25 hover:border-[#fdfffc]/60 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Submit Corporate Enquiry</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#fdfffc]/15 bg-[#0a243b]">
                <SafeImage
                  src={commercial.image!}
                  alt={commercial.imageAlt}
                  fallbackTitle={commercial.title}
                  darkFallback
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Horizontal Hairline Ledger of Commercial Services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-[#fdfffc]/15 pt-8 gap-6">
            {commercial.items.map((item, idx) => (
              <button
                key={item}
                type="button"
                onClick={() => onSelectServiceForEnquiry('commercial', item)}
                className="group text-left flex flex-col justify-between p-4 rounded-lg bg-[#0a243b]/70 border border-[#fdfffc]/10 hover:border-[#2ec4b6]/60 transition-colors"
              >
                <div>
                  <span className="text-xs font-medium text-[#2ec4b6] tabular-nums block mb-2">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-[#fdfffc] group-hover:text-[#2ec4b6] transition-colors leading-snug block">
                    {item}
                  </span>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs text-[#fdfffc]/55 group-hover:text-[#fdfffc]">
                  <span>Request guidance</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* D. PCC ATTESTATION & VERIFICATION — Editorial Split + Interactive Verification Architecture */}
      <div
        id="service-pcc"
        className="scroll-mt-24 max-w-[1280px] mx-auto px-5 sm:px-8 py-20 lg:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Structured Verification Schematic Card + Studio Photo Inset */}
          <div className="lg:col-span-6">
            <div className="rounded-xl bg-[#f4f7f8] border border-[#011627]/12 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#011627]/10">
                <div>
                  <p className="text-xs font-semibold text-[#0e7a70]">
                    Clearance Authentication Sequence
                  </p>
                  <p className="font-serif text-lg font-semibold text-[#011627] mt-0.5">
                    PCC Verification &amp; Legalization Flow
                  </p>
                </div>
                <ShieldCheck className="w-6 h-6 text-[#011627]" aria-hidden="true" />
              </div>

              <div className="py-6 space-y-4">
                {[
                  {
                    step: 'Stage 01',
                    label: 'Issuing Authority Format Check',
                    note: 'Confirming Regional Passport Office (RPO) vs. State Police format required by your destination.',
                  },
                  {
                    step: 'Stage 02',
                    label: 'Validity Window Alignment',
                    note: 'Aligning attestation submission with immigration validity periods so clearance does not expire.',
                  },
                  {
                    step: 'Stage 03',
                    label: 'MEA Apostille or Embassy Attestation',
                    note: 'Routing through MEA Apostille for Hague nations or MEA + Embassy for non-Hague nations.',
                  },
                ].map((stage, i) => (
                  <div
                    key={stage.step}
                    className="flex items-start gap-4 p-4 rounded-lg bg-[#fdfffc] border border-[#011627]/10"
                  >
                    <span className="w-8 h-8 rounded-md bg-[#011627] text-[#fdfffc] text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#011627]">{stage.label}</p>
                      <p className="text-xs sm:text-sm text-[#011627]/68 mt-1 leading-relaxed">
                        {stage.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="aspect-[16/8] rounded-lg overflow-hidden border border-[#011627]/10">
                <SafeImage
                  src={pcc.image!}
                  alt={pcc.imageAlt}
                  fallbackTitle={pcc.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: PCC Editorial Copy & Services */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-sm text-[#011627]/55 mb-3">
              <span className="font-semibold text-[#0e7a70] tabular-nums">{pcc.index}</span>
              <span aria-hidden="true">/</span>
              <span>Police Clearance &amp; Migration Compliance</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#011627] leading-tight mb-4">
              {pcc.title}
            </h3>

            <p className="text-base text-[#011627]/75 leading-relaxed mb-8 max-w-[58ch]">
              {pcc.description}
            </p>

            <div className="space-y-3 mb-8">
              {pcc.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelectServiceForEnquiry('pcc', item)}
                  className="group w-full flex items-center justify-between gap-4 p-4 rounded-lg border border-[#011627]/12 hover:border-[#011627] bg-[#fdfffc] text-left transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText
                      className="w-4 h-4 text-[#0e7a70] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base font-medium text-[#011627]">
                      {item}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#011627]/45 group-hover:text-[#e71d36] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setSelectedModalCategory(pcc)}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#fdfffc] bg-[#011627] hover:bg-[#0a243b] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>{pcc.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectServiceForEnquiry('pcc')}
                className="text-sm font-semibold text-[#e71d36] hover:text-[#c9142b] transition-colors py-2 whitespace-nowrap shrink-0"
              >
                Check Country PCC Rules
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {selectedModalCategory && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#011627]/75 backdrop-blur-sm"
            onClick={() => setSelectedModalCategory(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#fdfffc] text-[#011627] rounded-xl border border-[#011627]/15 p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#011627]/12">
                <div>
                  <p className="text-xs font-semibold text-[#0e7a70] mb-1">
                    Service Category {selectedModalCategory.index}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-semibold text-[#011627]"
                  >
                    {selectedModalCategory.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedModalCategory(null)}
                  aria-label="Close service details"
                  className="w-10 h-10 rounded-md border border-[#011627]/15 flex items-center justify-center text-[#011627]/70 hover:text-[#011627] hover:bg-[#f4f7f8] shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-6">
                <p className="text-sm sm:text-base text-[#011627]/78 leading-relaxed">
                  {selectedModalCategory.description}
                </p>

                <div>
                  <h4 className="text-sm font-semibold text-[#011627] mb-3">
                    Covered Documents &amp; Assistance
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedModalCategory.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#011627]/85"
                      >
                        <Check
                          className="w-4 h-4 text-[#0e7a70] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div className="p-4 rounded-lg bg-[#f4f7f8] border border-[#011627]/10">
                    <h4 className="text-xs font-semibold text-[#011627] mb-2.5">
                      Typical Authorities Involved
                    </h4>
                    <ol className="space-y-2 text-xs sm:text-sm text-[#011627]/75">
                      {selectedModalCategory.typicalAuthorities.map((auth, idx) => (
                        <li key={auth} className="flex items-start gap-2">
                          <span className="font-semibold text-[#0e7a70] tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>{auth}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="p-4 rounded-lg bg-[#f4f7f8] border border-[#011627]/10">
                    <h4 className="text-xs font-semibold text-[#011627] mb-2.5">
                      Common International Purposes
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#011627]/75">
                      {selectedModalCategory.typicalUseCases.map((useCase) => (
                        <li key={useCase} className="flex items-start gap-2">
                          <span className="text-[#a66200]" aria-hidden="true">
                            ·
                          </span>
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#011627]/70 p-4 rounded-lg border border-[#011627]/12">
                  <strong className="font-semibold text-[#011627]">Before Submission: </strong>
                  {selectedModalCategory.preparationNote}
                </p>
              </div>

              <div className="pt-5 border-t border-[#011627]/12 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedModalCategory(null)}
                  className="px-5 py-2.5 text-sm font-medium text-[#011627]/75 hover:text-[#011627] rounded-md"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const catId = selectedModalCategory.id;
                    setSelectedModalCategory(null);
                    onSelectServiceForEnquiry(catId);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Proceed to Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
