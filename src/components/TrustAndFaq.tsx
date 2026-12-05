import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronDown, ShieldCheck, ArrowRight } from 'lucide-react';
import { CLIENT_JOURNEY_HIGHLIGHTS, FAQ_ITEMS } from '../data/platformData';

interface TrustAndFaqProps {
  onRequestConsultation: () => void;
}

export const TrustAndFaq: React.FC<TrustAndFaqProps> = ({ onRequestConsultation }) => {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="trust-faq" className="scroll-mt-20 bg-[#fdfffc] text-[#011627] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Part 1: Client Experience Standards & Authentic Journey Profiles */}
        <div className="pb-16 lg:pb-24 border-b border-[#011627]/12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#0e7a70] mb-3">
                Client Experience &amp; Service Quality
              </p>
              <h2
                className="font-serif font-semibold text-[#011627] leading-[1.12] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
              >
                Built for Clarity Across Every International Milestone
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#011627]/72 leading-relaxed">
                Whether relocating for an overseas career, reuniting with family, or expanding
                commercial operations, our support adapts to the exact compliance scrutiny your
                documents face.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {CLIENT_JOURNEY_HIGHLIGHTS.map((journey) => (
              <div
                key={journey.index}
                className="p-6 sm:p-7 rounded-xl bg-[#f4f7f8] border border-[#011627]/10 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#0e7a70] tabular-nums block mb-3">
                    {journey.index}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#011627] leading-snug mb-3">
                    {journey.profile}
                  </h3>
                  <p className="text-sm text-[#011627]/74 leading-relaxed mb-5">
                    {journey.context}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#011627]/10 space-y-2.5">
                  <p className="text-xs font-medium text-[#011627]/60">
                    {journey.documentsHandled}
                  </p>
                  <p className="text-xs sm:text-sm text-[#011627]/82 leading-relaxed">
                    {journey.processFocus}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Feedback Integrity Notice (Zero Fabricated Reviews) */}
          <div className="rounded-xl border border-[#011627]/12 bg-[#fdfffc] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <ShieldCheck
                className="w-5 h-5 text-[#0e7a70] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-[#011627]/76 leading-relaxed">
                <strong className="font-semibold text-[#011627]">
                  Verified Feedback Policy:{' '}
                </strong>
                We do not publish synthetic star ratings or unverified quotes. Authentic client
                testimonials and case references are published only following verified attestation
                completion and explicit client permission.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestConsultation}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#e71d36] hover:text-[#c9142b] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Process Walkthrough</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Part 2: Interactive Frequently Asked Questions */}
        <div className="pt-16 lg:pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-[#0e7a70] mb-3">
                Frequently Asked Questions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#011627] leading-tight mb-4">
                Clear Answers Before You Submit Originals
              </h2>
              <p className="text-sm sm:text-base text-[#011627]/72 leading-relaxed mb-6">
                Have a document issued by an autonomous university, older municipal format, or a
                multi-country travel plan? Ask our desk directly for case-specific guidance.
              </p>
              <button
                type="button"
                onClick={onRequestConsultation}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#fdfffc] bg-[#011627] hover:bg-[#0a243b] rounded-md transition-colors whitespace-nowrap"
              >
                <span>Ask a Specific Question</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-8 border-t border-[#011627]/14">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="border-b border-[#011627]/14">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group"
                    >
                      <span className="font-serif text-lg sm:text-xl font-semibold text-[#011627] group-hover:text-[#0e7a70] transition-colors leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#011627]/60 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0e7a70]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="pb-6 pr-8"
                        >
                          <p className="text-sm sm:text-base text-[#011627]/76 leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
