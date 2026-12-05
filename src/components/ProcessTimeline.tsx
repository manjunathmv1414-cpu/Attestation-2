import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  FileText,
  Send,
  ShieldCheck,
  Stamp,
  PackageCheck,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/platformData';

interface ProcessTimelineProps {
  onStartEnquiry: () => void;
}

const STEP_ICONS = [FileText, Send, ShieldCheck, Stamp, PackageCheck];

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ onStartEnquiry }) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStep = PROCESS_STEPS[activeIndex];
  const ActiveIcon = STEP_ICONS[activeIndex];
  const progressPercent = (activeIndex / (PROCESS_STEPS.length - 1)) * 100;

  return (
    <section
      id="process"
      className="scroll-mt-20 bg-[#f4f7f8] text-[#011627] border-y border-[#011627]/10 py-20 lg:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#0e7a70] mb-3">
              Structured Five-Stage Journey
            </p>
            <h2
              className="font-serif font-semibold text-[#011627] leading-[1.12] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
            >
              How the Attestation &amp; Apostille Process Works
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#011627]/72 leading-relaxed">
              Explore each stage of our verification workflow—from initial document assessment to
              final sealed delivery.
            </p>
          </div>
        </div>

        {/* Horizontal Interactive Journey Timeline */}
        <div className="relative mb-10">
          {/* Desktop Connecting Progress Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-[2px] bg-[#011627]/12"
          >
            <div
              className="h-full bg-[#0e7a70] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4"
            role="tablist"
            aria-label="Attestation process steps"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative z-10 text-left lg:text-center p-4 lg:p-3 rounded-xl transition-colors border ${
                    isActive
                      ? 'bg-[#fdfffc] border-[#011627] shadow-sm'
                      : 'bg-[#fdfffc]/60 lg:bg-transparent border-[#011627]/10 lg:border-transparent hover:bg-[#fdfffc]'
                  }`}
                >
                  <div className="flex lg:flex-col items-center gap-3 lg:gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors border ${
                        isActive
                          ? 'bg-[#011627] text-[#fdfffc] border-[#011627]'
                          : isCompleted
                          ? 'bg-[#0e7a70] text-[#fdfffc] border-[#0e7a70]'
                          : 'bg-[#fdfffc] text-[#011627]/70 border-[#011627]/18'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <span
                        className={`block text-xs font-semibold tabular-nums mb-0.5 ${
                          isActive ? 'text-[#e71d36]' : 'text-[#011627]/50'
                        }`}
                      >
                        Step {step.number}
                      </span>
                      <span className="block text-sm font-semibold text-[#011627] leading-snug">
                        {step.shortTitle}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Editorial Dossier Panel */}
        <div className="rounded-xl bg-[#fdfffc] border border-[#011627]/12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Detail Narrative */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-[#011627]/55 mb-3">
                    <span className="font-semibold text-[#0e7a70] tabular-nums">
                      Step {activeStep.number} of 05
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStep.deliverable}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#011627] mb-3">
                    {activeStep.title}
                  </h3>

                  <p className="text-base font-medium text-[#011627]/85 mb-4">
                    {activeStep.description}
                  </p>

                  <p className="text-sm sm:text-base text-[#011627]/70 leading-relaxed max-w-[62ch]">
                    {activeStep.detail}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Stepper Controls */}
              <div className="mt-8 pt-6 border-t border-[#011627]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-md border border-[#011627]/18 text-[#011627] hover:bg-[#f4f7f8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === PROCESS_STEPS.length - 1}
                    onClick={() =>
                      setActiveIndex((prev) => Math.min(PROCESS_STEPS.length - 1, prev + 1))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-md border border-[#011627]/18 text-[#011627] hover:bg-[#f4f7f8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    <span>Next Step</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onStartEnquiry}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#e71d36] hover:text-[#c9142b] transition-colors whitespace-nowrap"
                >
                  <span>Start Step 01 Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Animated Document Verification Visual Blueprint */}
            <div className="lg:col-span-5 bg-[#011627] text-[#fdfffc] p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#fdfffc]/60 pb-4 border-b border-[#fdfffc]/12">
                <span>Document Checkpoint</span>
                <span className="tabular-nums text-[#2ec4b6] font-semibold">
                  {activeStep.number} / 05
                </span>
              </div>

              <div className="my-6 flex flex-col items-center justify-center">
                {/* Clean Architectural SVG Document Seal Illustration */}
                <svg
                  viewBox="0 0 280 180"
                  className="w-full max-w-[280px] h-auto"
                  aria-hidden="true"
                >
                  <rect
                    x="20"
                    y="16"
                    width="180"
                    height="148"
                    rx="8"
                    fill="#0a243b"
                    stroke="rgba(253,255,252,0.18)"
                    strokeWidth="1.2"
                  />
                  {/* Document header line */}
                  <rect x="40" y="38" width="90" height="8" rx="2" fill="rgba(253,255,252,0.28)" />
                  <rect x="40" y="56" width="136" height="5" rx="2" fill="rgba(253,255,252,0.14)" />
                  <rect x="40" y="70" width="122" height="5" rx="2" fill="rgba(253,255,252,0.14)" />
                  <rect x="40" y="84" width="104" height="5" rx="2" fill="rgba(253,255,252,0.14)" />

                  {/* Progress checkpoints */}
                  {[0, 1, 2, 3, 4].map((dotIdx) => {
                    const cx = 44 + dotIdx * 32;
                    const reached = dotIdx <= activeIndex;
                    return (
                      <g key={dotIdx}>
                        {dotIdx < 4 && (
                          <line
                            x1={cx + 8}
                            y1="126"
                            x2={cx + 24}
                            y2="126"
                            stroke={dotIdx < activeIndex ? '#2ec4b6' : 'rgba(253,255,252,0.18)'}
                            strokeWidth="2"
                          />
                        )}
                        <circle
                          cx={cx}
                          cy="126"
                          r={dotIdx === activeIndex ? 7 : 5}
                          fill={
                            dotIdx === activeIndex
                              ? '#ff9f1c'
                              : reached
                              ? '#2ec4b6'
                              : 'rgba(253,255,252,0.16)'
                          }
                        />
                      </g>
                    );
                  })}

                  {/* Official Apostille / Embassy Seal Stamp Graphic */}
                  <circle
                    cx="216"
                    cy="94"
                    r="42"
                    fill="#011627"
                    stroke={activeIndex >= 3 ? '#2ec4b6' : '#ff9f1c'}
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                    className="animate-dash-flow"
                  />
                  <circle
                    cx="216"
                    cy="94"
                    r="30"
                    fill="rgba(46,196,182,0.12)"
                    stroke={activeIndex >= 3 ? '#2ec4b6' : 'rgba(253,255,252,0.25)'}
                    strokeWidth="1.2"
                  />
                  <text
                    x="216"
                    y="91"
                    textAnchor="middle"
                    fill="#fdfffc"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    STEP {activeStep.number}
                  </text>
                  <text
                    x="216"
                    y="106"
                    textAnchor="middle"
                    fill="#2ec4b6"
                    fontSize="8.5"
                    fontWeight="500"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {activeIndex >= 3 ? 'VERIFIED' : 'IN REVIEW'}
                  </text>
                </svg>
              </div>

              <div className="pt-4 border-t border-[#fdfffc]/12 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#0a243b] border border-[#fdfffc]/12 flex items-center justify-center text-[#2ec4b6] shrink-0">
                  <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#fdfffc]/55">Milestone Output</p>
                  <p className="text-sm font-medium text-[#fdfffc]">{activeStep.deliverable}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
