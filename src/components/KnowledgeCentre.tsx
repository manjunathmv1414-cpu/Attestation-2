import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, BookOpen, Check, X } from 'lucide-react';
import {
  GuideCategory,
  KNOWLEDGE_GUIDES,
  KnowledgeGuide,
  ServiceCategoryId,
} from '../data/platformData';
import { SafeImage } from './SafeImage';

interface KnowledgeCentreProps {
  onEnquireFromGuide: (category: ServiceCategoryId) => void;
}

const GUIDE_CATEGORIES: GuideCategory[] = [
  'All',
  'Process & Countries',
  'Educational',
  'Personal',
  'Commercial',
];

export const KnowledgeCentre: React.FC<KnowledgeCentreProps> = ({ onEnquireFromGuide }) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<GuideCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const [activeGuide, setActiveGuide] = useState<KnowledgeGuide | null>(null);

  const filteredGuides = useMemo(() => {
    if (activeCategory === 'All') return KNOWLEDGE_GUIDES;
    return KNOWLEDGE_GUIDES.filter((g) => g.category === activeCategory);
  }, [activeCategory]);

  const featuredGuide = filteredGuides[0];
  const secondaryGuides = filteredGuides.slice(1);
  const visibleSecondary = showAll ? secondaryGuides : secondaryGuides.slice(0, 4);

  return (
    <section
      id="knowledge-centre"
      className="scroll-mt-20 bg-[#f4f7f8] text-[#011627] border-y border-[#011627]/10 py-20 lg:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#011627]/12 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0e7a70] mb-3">
              Document Requirements &amp; Knowledge Centre
            </p>
            <h2
              className="font-serif font-semibold text-[#011627] leading-[1.12] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
            >
              Practical Guides to Indian Attestation &amp; Apostille
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#fdfffc] rounded-lg border border-[#011627]/10 self-start lg:self-end"
            role="tablist"
            aria-label="Filter knowledge guides"
          >
            {GUIDE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(true);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-[#011627] text-[#fdfffc]'
                    : 'text-[#011627]/70 hover:text-[#011627]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Lead Feature + Structured Secondary Index */}
        {featuredGuide && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
            {/* Lead Editorial Guide (7 columns) */}
            <article className="lg:col-span-7 bg-[#fdfffc] rounded-xl border border-[#011627]/12 overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden bg-[#011627]">
                <SafeImage
                  src={featuredGuide.image}
                  alt={featuredGuide.imageAlt}
                  fallbackTitle={featuredGuide.title}
                  darkFallback
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#011627]/55 mb-3">
                    <span className="font-semibold text-[#0e7a70]">{featuredGuide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredGuide.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>Featured Guide</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#011627] leading-snug mb-3">
                    {featuredGuide.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#011627]/74 leading-relaxed mb-6">
                    {featuredGuide.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#011627]/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveGuide(featuredGuide)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#011627] hover:text-[#e71d36] transition-colors whitespace-nowrap"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Right Column: Curated Editorial List */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="divide-y divide-[#011627]/12 border-y border-[#011627]/12">
                {visibleSecondary.slice(0, 4).map((guide) => (
                  <article key={guide.id} className="py-5 first:pt-0">
                    <button
                      type="button"
                      onClick={() => setActiveGuide(guide)}
                      className="group w-full text-left"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#011627]/55 mb-1.5">
                        <span className="font-semibold text-[#0e7a70]">{guide.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.readTime}</span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#011627] group-hover:text-[#0e7a70] transition-colors leading-snug">
                          {guide.title}
                        </h3>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#011627]/45 group-hover:text-[#e71d36] shrink-0 mt-1 transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs sm:text-sm text-[#011627]/70 leading-relaxed mt-2 line-clamp-2">
                        {guide.excerpt}
                      </p>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Expanded Remaining Guides Row */}
        {showAll && secondaryGuides.length > 4 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {secondaryGuides.slice(4).map((guide) => (
              <article
                key={guide.id}
                className="bg-[#fdfffc] rounded-xl border border-[#011627]/12 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#011627]/55 mb-2.5">
                    <span className="font-semibold text-[#0e7a70]">{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#011627] leading-snug mb-2.5">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-[#011627]/72 leading-relaxed mb-5">{guide.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#011627] hover:text-[#e71d36] transition-colors whitespace-nowrap"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        )}

        {/* Explore All Guides CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <p className="text-xs sm:text-sm text-[#011627]/62">
            Showing{' '}
            <span className="font-semibold text-[#011627] tabular-nums">
              {Math.min(filteredGuides.length, showAll ? filteredGuides.length : 5)}
            </span>{' '}
            of{' '}
            <span className="font-semibold text-[#011627] tabular-nums">
              {filteredGuides.length}
            </span>{' '}
            documentation guides
          </p>

          <button
            type="button"
            onClick={() => {
              if (activeCategory !== 'All') {
                setActiveCategory('All');
                setShowAll(true);
              } else {
                setShowAll((prev) => !prev);
              }
            }}
            className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#fdfffc] bg-[#011627] hover:bg-[#0a243b] rounded-md transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>
              {showAll && activeCategory === 'All' ? 'Show Compact View' : 'Explore All Guides'}
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Guide Reader Modal */}
      <AnimatePresence>
        {activeGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#011627]/78 backdrop-blur-sm"
            onClick={() => setActiveGuide(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#fdfffc] text-[#011627] rounded-xl border border-[#011627]/15"
            >
              <div className="aspect-[16/7] overflow-hidden bg-[#011627] relative">
                <SafeImage
                  src={activeGuide.image}
                  alt={activeGuide.imageAlt}
                  fallbackTitle={activeGuide.title}
                  darkFallback
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  aria-label="Close guide reader"
                  className="absolute top-4 right-4 w-10 h-10 rounded-md bg-[#011627]/85 text-[#fdfffc] hover:bg-[#011627] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-[#011627]/55 mb-2">
                  <span className="font-semibold text-[#0e7a70]">{activeGuide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeGuide.readTime}</span>
                </div>

                <h3
                  id="guide-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#011627] leading-snug mb-4"
                >
                  {activeGuide.title}
                </h3>

                <p className="text-sm sm:text-base text-[#011627]/78 leading-relaxed pb-6 border-b border-[#011627]/10">
                  {activeGuide.excerpt}
                </p>

                <div className="py-6 space-y-6">
                  {activeGuide.sections.map((section) => (
                    <div key={section.heading}>
                      <h4 className="font-serif text-xl font-semibold text-[#011627] mb-2.5">
                        {section.heading}
                      </h4>
                      <p className="text-sm sm:text-base text-[#011627]/78 leading-relaxed mb-3">
                        {section.body}
                      </p>
                      {section.checklist && (
                        <ul className="space-y-2.5 bg-[#f4f7f8] border border-[#011627]/10 rounded-lg p-4">
                          {section.checklist.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-[#011627]/85"
                            >
                              <Check
                                className="w-4 h-4 text-[#0e7a70] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-5 border-t border-[#011627]/12 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#011627]/60">
                    Requirements are confirmed per document prior to submission.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const cat = activeGuide.linkedServiceCategory;
                      setActiveGuide(null);
                      onEnquireFromGuide(cat);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Enquire About This Document</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
