import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Pause, Play, ShieldCheck, Globe2, FileCheck2 } from 'lucide-react';
import { PLATFORM_IMAGES } from '../data/platformData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onGetConsultation: () => void;
  onExploreServices: () => void;
}

interface HeroScene {
  id: string;
  image: string;
  alt: string;
  caption: string;
  stageLabel: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'verification-desk',
    image: PLATFORM_IMAGES.heroStudio,
    alt: 'Document specialist carefully reviewing official certificates and passport folios at a verification desk',
    caption: 'Pre-Submission Document Verification & Compliance Review',
    stageLabel: '01 · Consular Review',
  },
  {
    id: 'global-corridor',
    image: PLATFORM_IMAGES.heroCorridor,
    alt: 'International diplomatic and business skyline illuminated at twilight representing global destinations',
    caption: 'MEA Apostille & Foreign Embassy Pathways Across Destinations',
    stageLabel: '02 · International Mobility',
  },
  {
    id: 'corporate-legalization',
    image: PLATFORM_IMAGES.commercial,
    alt: 'Bound international business agreements and corporate dossiers prepared for consular legalization',
    caption: 'Educational, Personal, Commercial & PCC Authentication Assistance',
    stageLabel: '03 · Cross-Border Legalization',
  },
];

const TRUST_HIGHLIGHTS = [
  'MEA Apostille Assistance',
  'Embassy Attestation Services',
  'Educational, Personal & Commercial Documents',
  'Professional Document Support',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onGetConsultation,
  onExploreServices,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !isPlaying) return;
    const interval = window.setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [isPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !isPlaying) return;
    const stageInterval = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % 3);
    }, 3200);
    return () => window.clearInterval(stageInterval);
  }, [isPlaying, prefersReducedMotion]);

  const currentScene = HERO_SCENES[activeSceneIndex];

  const verificationStages = [
    {
      title: 'State & Authority Pre-Check',
      detail: 'HRD · Home Dept · SDM · Chamber',
    },
    {
      title: 'MEA Apostille / Attestation',
      detail: 'Ministry of External Affairs, India',
    },
    {
      title: 'Destination Embassy Ready',
      detail: 'Consular & Hague Convention Alignment',
    },
  ];

  return (
    <section
      id="top"
      className="relative min-h-[92vh] lg:min-h-[96vh] bg-[#011627] text-[#fdfffc] overflow-hidden flex flex-col justify-between pt-24 pb-10 lg:pt-28 lg:pb-12"
    >
      {/* Cinematic Multi-Scene Motion Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <SafeImage
              src={currentScene.image}
              alt={currentScene.alt}
              loading="eager"
              darkFallback
              className={`w-full h-full object-cover object-center ${
                isPlaying && !prefersReducedMotion ? 'animate-ken-burns' : ''
              }`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured multi-stop scrim guaranteeing >= 4.5:1 contrast across all frames */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#011627]/95 via-[#011627]/80 to-[#011627]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#011627] via-transparent to-[#011627]/70" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 my-auto py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wide text-[#2ec4b6] mb-5"
            >
              Pan-India Consular &amp; Document Authentication Desk
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-semibold text-[#fdfffc] leading-[1.08] tracking-[-0.015em] mb-6"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4.15rem)' }}
            >
              Your Documents. Verified for Your Global Journey.
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg lg:text-[1.15rem] text-[#fdfffc]/82 leading-relaxed max-w-[58ch] mb-9"
            >
              Professional Embassy Attestation, MEA Apostille and Certificate Verification
              Assistance Across India.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <button
                type="button"
                onClick={onGetConsultation}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-[#fdfffc] border border-[#fdfffc]/30 hover:border-[#fdfffc]/70 hover:bg-[#fdfffc]/5 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore Our Services</span>
              </button>
            </motion.div>

            {/* Unboxed Editorial Trust Highlights (Zero Pills) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="pt-6 border-t border-[#fdfffc]/15"
            >
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#fdfffc]/82">
                {TRUST_HIGHLIGHTS.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2.5">
                    <span
                      className="w-1.5 h-1.5 bg-[#2ec4b6] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Column: Subtle 3D Architectural Document & Apostille Dossier Preview */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 hidden sm:block"
          >
            <div className="relative max-w-md lg:ml-auto">
              {/* Layered subtle 3D passport back-plate */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -top-4 -right-4 w-full h-full rounded-xl border border-[#fdfffc]/12 bg-[#0a243b]/55 transform rotate-[2deg]"
              />

              {/* Primary Dossier Card */}
              <div className="relative rounded-xl bg-[#0a243b]/90 backdrop-blur-md border border-[#fdfffc]/15 p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#fdfffc]/12">
                  <div>
                    <p className="text-xs font-medium text-[#ff9f1c] mb-1">
                      Authentication Pathway Overview
                    </p>
                    <h2 className="font-serif text-xl font-semibold text-[#fdfffc]">
                      Indian Document Legalization
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-[#011627] border border-[#fdfffc]/15 flex items-center justify-center text-[#2ec4b6] shrink-0">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>

                {/* Interactive Animated Verification Sequence */}
                <div className="py-5 space-y-3.5">
                  {verificationStages.map((stage, idx) => {
                    const isActive = activeStageIdx === idx;
                    return (
                      <button
                        key={stage.title}
                        type="button"
                        onClick={() => setActiveStageIdx(idx)}
                        className={`w-full text-left p-3.5 rounded-lg border transition-colors duration-200 flex items-start gap-3.5 ${
                          isActive
                            ? 'bg-[#011627]/85 border-[#2ec4b6]/60'
                            : 'bg-[#011627]/35 border-[#fdfffc]/10 hover:border-[#fdfffc]/25'
                        }`}
                      >
                        <span
                          className={`font-sans text-xs font-semibold tabular-nums mt-0.5 ${
                            isActive ? 'text-[#2ec4b6]' : 'text-[#fdfffc]/50'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#fdfffc] leading-snug">
                            {stage.title}
                          </p>
                          <p className="text-xs text-[#fdfffc]/65 mt-0.5">{stage.detail}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Dossier Action Strip */}
                <div className="pt-4 border-t border-[#fdfffc]/12 flex items-center justify-between gap-4 text-xs text-[#fdfffc]/72">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#2ec4b6]" aria-hidden="true" />
                      <span>All 4 Document Classes</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5 text-[#ff9f1c]" aria-hidden="true" />
                      <span>Hague &amp; Non-Hague</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Cinematic Reel Controls & Refined Scroll Indicator */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-6 border-t border-[#fdfffc]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause hero showcase reel' : 'Play hero showcase reel'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#fdfffc]/25 text-[#fdfffc]/85 hover:text-[#fdfffc] hover:border-[#fdfffc]/60 transition-colors shrink-0"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Hero scenes">
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={activeSceneIndex === idx}
                onClick={() => setActiveSceneIndex(idx)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  activeSceneIndex === idx
                    ? 'bg-[#fdfffc]/14 text-[#fdfffc]'
                    : 'text-[#fdfffc]/55 hover:text-[#fdfffc]/85'
                }`}
              >
                {scene.stageLabel}
              </button>
            ))}
          </div>

          <span className="hidden md:inline text-xs text-[#fdfffc]/60 pl-2 border-l border-[#fdfffc]/15">
            {currentScene.caption}
          </span>
        </div>

        <a
          href="#services"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#fdfffc]/75 hover:text-[#2ec4b6] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Scroll to Service Discovery</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
