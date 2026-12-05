import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PLATFORM_IMAGES, WHY_CHOOSE_ITEMS } from '../data/platformData';
import { SafeImage } from './SafeImage';

interface WhyChooseUsProps {
  onRequestConsultation: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onRequestConsultation }) => {
  return (
    <section className="bg-[#fdfffc] text-[#011627] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[#0e7a70] mb-3">
              Service Standards &amp; Accountability
            </p>
            <h2
              className="font-serif font-semibold text-[#011627] leading-[1.12] tracking-[-0.015em] mb-5"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)' }}
            >
              Why Choose Our Document Assistance Services
            </h2>
            <p className="text-base text-[#011627]/74 leading-relaxed mb-8 max-w-[46ch]">
              Original academic, civil, and corporate records carry permanent personal and legal
              value. Our advisory process prioritizes procedural accuracy, transparent guidance, and
              disciplined handling over shortcuts.
            </p>

            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#011627]/12 bg-[#f4f7f8] mb-7">
              <SafeImage
                src={PLATFORM_IMAGES.heroStudio}
                alt="Document advisor reviewing original certificates carefully at an organized consultation desk"
                fallbackTitle="Dedicated Document Assistance Desk"
                className="w-full h-full object-cover"
              />
            </div>

            <button
              type="button"
              onClick={onRequestConsultation}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#fdfffc] bg-[#011627] hover:bg-[#0a243b] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Speak With Our Advisory Desk</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Right Asymmetric Editorial Commitment Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#011627]/12">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <div
                  key={item.index}
                  className={`py-7 sm:py-8 border-b border-[#011627]/12 ${
                    idx % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8 sm:border-l sm:border-[#011627]/10'
                  }`}
                >
                  <span className="text-xs font-semibold text-[#0e7a70] tabular-nums block mb-2.5">
                    {item.index}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#011627] leading-snug mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#011627]/72 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-xl bg-[#f4f7f8] border border-[#011627]/10">
              <p className="text-xs sm:text-sm text-[#011627]/75 leading-relaxed">
                <strong className="font-semibold text-[#011627]">
                  Commitment to Factual Representation:{' '}
                </strong>
                We verify applicable MEA, State HRD, Home Department, Chamber of Commerce, and
                Embassy guidelines for every individual case before you submit physical originals—without
                relying on unverified claims or blanket timelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
