import React from 'react';
import { ArrowRight, Globe2, Landmark, AlertCircle } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/platformData';

interface ApostilleComparisonProps {
  onUnderstandRequirements: () => void;
}

export const ApostilleComparison: React.FC<ApostilleComparisonProps> = ({
  onUnderstandRequirements,
}) => {
  return (
    <section
      id="comparison"
      className="scroll-mt-20 bg-[#fdfffc] text-[#011627] py-20 lg:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <p className="text-sm font-semibold text-[#0e7a70] mb-3">
            Understanding Your Authentication Route
          </p>
          <h2
            className="font-serif font-semibold text-[#011627] leading-[1.12] tracking-[-0.015em] mb-4"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
          >
            MEA Apostille vs. Embassy Attestation
          </h2>
          <p className="text-base text-[#011627]/74 leading-relaxed">
            Both processes verify the authenticity of Indian documents for international recognition,
            but the correct pathway is determined by the destination country’s international treaty
            status and applicable authority rules.
          </p>
        </div>

        {/* Two Visually Distinct Educational Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-12 items-stretch">
          {/* Panel 1: MEA Apostille (Light Structural Surface + Teal Top Accent) */}
          <div className="rounded-xl bg-[#f4f7f8] border border-[#011627]/12 overflow-hidden flex flex-col">
            <div className="h-1.5 bg-[#2ec4b6]" aria-hidden="true" />
            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="text-xs font-semibold text-[#0e7a70]">
                    1961 Hague Apostille Convention
                  </span>
                  <Globe2 className="w-5 h-5 text-[#0e7a70]" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#011627] mb-4">
                  MEA Apostille
                </h3>

                <p className="text-sm sm:text-base text-[#011627]/78 leading-relaxed mb-6">
                  An Apostille is an internationally standardized authentication sticker issued by
                  the Ministry of External Affairs (MEA), Government of India, for eligible public
                  documents intended for use in countries covered by the Hague Apostille Convention.
                </p>

                <ul className="space-y-3 text-sm text-[#011627]/80 border-t border-[#011627]/10 pt-5">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#0e7a70] font-semibold">01.</span>
                    <span>
                      Applicable for Hague member destinations including Germany, France, Italy,
                      Spain, UK, USA, Australia, Canada, Oman, and Bahrain.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#0e7a70] font-semibold">02.</span>
                    <span>
                      Follows applicable Indian state pre-authentication (HRD, Home Department, SDM,
                      or Chamber of Commerce) prior to MEA Apostille issuance.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#0e7a70] font-semibold">03.</span>
                    <span>
                      Eliminates separate embassy stamping in most standard civil, academic, and
                      legal cases across member states.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Panel 2: Embassy Attestation (Deep Navy Surface + Amber Top Accent) */}
          <div className="rounded-xl bg-[#011627] text-[#fdfffc] border border-[#011627] overflow-hidden flex flex-col">
            <div className="h-1.5 bg-[#ff9f1c]" aria-hidden="true" />
            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="text-xs font-semibold text-[#ff9f1c]">
                    Consular &amp; Diplomatic Legalization
                  </span>
                  <Landmark className="w-5 h-5 text-[#ff9f1c]" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#fdfffc] mb-4">
                  Embassy Attestation
                </h3>

                <p className="text-sm sm:text-base text-[#fdfffc]/80 leading-relaxed mb-6">
                  Embassy Attestation is the multi-authority legalization process required for
                  countries outside the Hague Convention—or specific institutional cases—where the
                  destination country’s embassy or consulate in India must authenticate the MEA
                  seal.
                </p>

                <ul className="space-y-3 text-sm text-[#fdfffc]/82 border-t border-[#fdfffc]/12 pt-5">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ff9f1c] font-semibold">01.</span>
                    <span>
                      Required for non-Hague destinations such as the UAE, Qatar, and Kuwait, as
                      well as designated corporate or consular filings.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ff9f1c] font-semibold">02.</span>
                    <span>
                      Sequentially verified by State / Chamber authorities, Ministry of External
                      Affairs (MEA), and the Destination Embassy in India.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ff9f1c] font-semibold">03.</span>
                    <span>
                      Frequently completed with Ministry of Foreign Affairs (MOFA) attestation once
                      presented in the destination country.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Structured Comparison Table */}
        <div className="rounded-xl border border-[#011627]/12 overflow-hidden mb-10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f4f7f8] border-b border-[#011627]/12">
                  <th className="py-4 px-5 text-xs font-semibold text-[#011627]/65 w-1/4">
                    Comparison Factor
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold text-[#0e7a70] w-[37.5%]">
                    MEA Apostille
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold text-[#011627] w-[37.5%]">
                    Embassy Attestation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#011627]/10 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion} className="bg-[#fdfffc]">
                    <td className="py-4 px-5 font-semibold text-[#011627] align-top">
                      {row.criterion}
                    </td>
                    <td className="py-4 px-5 text-[#011627]/78 leading-relaxed align-top">
                      {row.apostille}
                    </td>
                    <td className="py-4 px-5 text-[#011627]/78 leading-relaxed align-top">
                      {row.embassy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Prominent Advisory Note + CTA (Clean all-around border, zero thick left accent bar) */}
        <div className="rounded-xl bg-[#f4f7f8] border border-[#011627]/14 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <AlertCircle
              className="w-5 h-5 text-[#a66200] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm sm:text-base text-[#011627]/82 leading-relaxed">
              <strong className="font-semibold text-[#011627]">Important Note: </strong>
              Applicable requirements depend on your destination country, document category,
              issuing Indian state, and the current rules of the receiving embassy or authority.
              Always confirm the exact route before initiating authentication.
            </p>
          </div>

          <button
            type="button"
            onClick={onUnderstandRequirements}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Understand Your Document Requirements</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
