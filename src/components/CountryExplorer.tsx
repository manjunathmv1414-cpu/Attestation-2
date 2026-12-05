import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, Search, Info, CheckCircle2, MapPin } from 'lucide-react';
import {
  COUNTRY_DESTINATIONS,
  CountryDestination,
  CountryRegion,
} from '../data/platformData';

interface CountryExplorerProps {
  onSelectCountryForEnquiry: (countryName: string) => void;
}

const REGIONS: Array<'All' | CountryRegion> = [
  'All',
  'Gulf / GCC',
  'Europe',
  'Americas & Oceania',
];

// Origin hub: New Delhi, India on 1000x500 equirectangular stylized canvas
const INDIA_ORIGIN = { x: 702, y: 230 };

function computeArcPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const lift = Math.min(110, Math.max(28, dist * 0.28));
  const cx = mx;
  const cy = Math.max(24, my - lift);
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export const CountryExplorer: React.FC<CountryExplorerProps> = ({
  onSelectCountryForEnquiry,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('uae');
  const [regionFilter, setRegionFilter] = useState<'All' | CountryRegion>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COUNTRY_DESTINATIONS.filter((country) => {
      const matchesRegion = regionFilter === 'All' || country.region === regionFilter;
      const matchesQuery =
        !q ||
        country.name.toLowerCase().includes(q) ||
        country.region.toLowerCase().includes(q) ||
        country.pathway.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [regionFilter, searchQuery]);

  const selectedCountry: CountryDestination = useMemo(() => {
    return (
      COUNTRY_DESTINATIONS.find((c) => c.id === selectedId) || COUNTRY_DESTINATIONS[0]
    );
  }, [selectedId]);

  const arcPath = computeArcPath(
    INDIA_ORIGIN.x,
    INDIA_ORIGIN.y,
    selectedCountry.mapX,
    selectedCountry.mapY
  );

  const getMarkerColor = (pathway: CountryDestination['pathway']) => {
    if (pathway === 'MEA Apostille') return '#2ec4b6';
    return '#ff9f1c';
  };

  return (
    <section
      id="destinations"
      className="scroll-mt-20 bg-[#011627] text-[#fdfffc] py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#2ec4b6] mb-3">
              International Destination Discovery
            </p>
            <h2
              className="font-serif font-semibold text-[#fdfffc] leading-[1.12] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
            >
              Country-Wise Attestation &amp; Apostille Guidance
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#fdfffc]/75 leading-relaxed">
              Select a destination on the map or search below to view whether your documents follow
              an MEA Apostille or Embassy Attestation pathway from India.
            </p>
          </div>
        </div>

        {/* Interactive World Map Showcase */}
        <div className="rounded-xl bg-[#0a243b]/75 border border-[#fdfffc]/12 p-4 sm:p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-[#fdfffc]/10 text-xs">
            <div className="flex items-center gap-2 text-[#fdfffc]/78">
              <MapPin className="w-4 h-4 text-[#e71d36]" aria-hidden="true" />
              <span>
                Origin: <strong className="text-[#fdfffc]">India (MEA &amp; Diplomatic Missions)</strong>
              </span>
            </div>

            {/* Explicit text legend (never color-only signaling) */}
            <div className="flex flex-wrap items-center gap-5 text-[#fdfffc]/78">
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2ec4b6]" aria-hidden="true" />
                <span>MEA Apostille (Hague Member)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff9f1c]" aria-hidden="true" />
                <span>Embassy Attestation / Case-Verified</span>
              </span>
            </div>
          </div>

          <div className="relative w-full aspect-[2/1] min-h-[240px]">
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full"
              role="img"
              aria-label="Interactive world map showing Embassy Attestation and MEA Apostille destinations from India"
            >
              {/* Subtle architectural graticule grid */}
              <g stroke="rgba(253,255,252,0.05)" strokeWidth="1">
                {[100, 200, 300, 400].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="1000" y2={y} />
                ))}
                {[125, 250, 375, 500, 625, 750, 875].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="500" />
                ))}
              </g>

              {/* Stylized Continents Landmass Silhouettes */}
              <g fill="#12314d" stroke="rgba(253,255,252,0.12)" strokeWidth="1">
                {/* North America */}
                <path d="M 90,95 L 155,75 L 250,70 L 310,95 L 325,135 L 285,170 L 250,210 L 210,235 L 175,215 L 145,175 L 105,140 Z" />
                {/* Greenland */}
                <path d="M 335,42 L 395,38 L 410,75 L 365,92 L 330,72 Z" />
                {/* South America */}
                <path d="M 248,255 L 298,265 L 348,305 L 335,365 L 295,435 L 272,445 L 258,380 L 235,310 Z" />
                {/* Europe */}
                <path d="M 455,145 L 480,115 L 525,100 L 568,112 L 585,145 L 555,178 L 520,185 L 488,185 L 462,175 Z" />
                {/* UK & Ireland */}
                <path d="M 465,126 L 482,124 L 486,144 L 468,148 Z" />
                {/* Africa */}
                <path d="M 468,202 L 542,198 L 585,222 L 602,272 L 570,350 L 538,402 L 502,382 L 478,312 L 452,255 Z" />
                {/* Middle East / Arabian Peninsula */}
                <path d="M 592,202 L 642,208 L 664,242 L 635,264 L 602,248 Z" />
                {/* Asia */}
                <path d="M 575,92 L 690,78 L 820,88 L 892,132 L 870,192 L 818,228 L 765,248 L 718,242 L 685,268 L 668,232 L 648,200 L 592,188 L 575,145 Z" />
                {/* India highlighted landmass */}
                <path
                  d="M 678,204 L 718,204 L 732,238 L 704,284 L 684,248 Z"
                  fill="#194266"
                  stroke="#2ec4b6"
                  strokeWidth="1.2"
                />
                {/* Southeast Asia & Indonesia */}
                <path d="M 762,252 L 802,262 L 825,292 L 788,302 L 758,280 Z" />
                {/* Japan */}
                <path d="M 880,165 L 898,175 L 888,202 L 874,194 Z" />
                {/* Australia */}
                <path d="M 785,332 L 865,326 L 896,368 L 874,412 L 808,408 L 782,374 Z" />
                {/* New Zealand */}
                <path d="M 918,408 L 932,418 L 920,442 L 908,432 Z" />
              </g>

              {/* Animated Verification Arc from India to Selected Country */}
              <path
                d={arcPath}
                fill="none"
                stroke={getMarkerColor(selectedCountry.pathway)}
                strokeWidth="2"
                strokeDasharray="6 6"
                className="animate-dash-flow"
                opacity="0.9"
              />

              {/* Origin Marker: New Delhi, India */}
              <g>
                <circle cx={INDIA_ORIGIN.x} cy={INDIA_ORIGIN.y} r="7" fill="#e71d36" opacity="0.28" />
                <circle
                  cx={INDIA_ORIGIN.x}
                  cy={INDIA_ORIGIN.y}
                  r="4"
                  fill="#e71d36"
                  stroke="#fdfffc"
                  strokeWidth="1.5"
                />
                <text
                  x={INDIA_ORIGIN.x + 10}
                  y={INDIA_ORIGIN.y + 4}
                  fill="#fdfffc"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  India (MEA)
                </text>
              </g>

              {/* Interactive Country Markers */}
              {COUNTRY_DESTINATIONS.map((country) => {
                const isSelected = country.id === selectedCountry.id;
                const isDimmed =
                  regionFilter !== 'All' && country.region !== regionFilter;
                const color = getMarkerColor(country.pathway);

                return (
                  <g
                    key={country.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${country.name} — ${country.pathway}`}
                    onClick={() => setSelectedId(country.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(country.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                    opacity={isDimmed && !isSelected ? 0.35 : 1}
                  >
                    {isSelected && (
                      <circle
                        cx={country.mapX}
                        cy={country.mapY}
                        r="14"
                        fill={color}
                        opacity="0.22"
                      />
                    )}
                    <circle
                      cx={country.mapX}
                      cy={country.mapY}
                      r={isSelected ? 6.5 : 4.5}
                      fill={color}
                      stroke="#011627"
                      strokeWidth="1.5"
                    />
                    {isSelected && (
                      <g>
                        <rect
                          x={country.mapX - 46}
                          y={country.mapY - 30}
                          width="92"
                          height="20"
                          rx="4"
                          fill="#011627"
                          stroke={color}
                          strokeWidth="1"
                        />
                        <text
                          x={country.mapX}
                          y={country.mapY - 17}
                          textAnchor="middle"
                          fill="#fdfffc"
                          fontSize="10"
                          fontWeight="600"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {country.name}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Lower Split: Searchable Country Directory + Active Destination Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Searchable Country Selector */}
          <div className="lg:col-span-5 flex flex-col bg-[#0a243b]/75 border border-[#fdfffc]/12 rounded-xl p-5 sm:p-6">
            <div className="relative mb-4">
              <Search
                className="w-4 h-4 text-[#fdfffc]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destination country..."
                aria-label="Search destination country"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#011627] border border-[#fdfffc]/15 rounded-lg text-[#fdfffc] placeholder:text-[#fdfffc]/45 focus:border-[#2ec4b6] focus:outline-none"
              />
            </div>

            {/* Region Filter Tabs */}
            <div
              className="flex flex-wrap gap-1.5 mb-4 pb-4 border-b border-[#fdfffc]/10"
              role="tablist"
              aria-label="Filter countries by region"
            >
              {REGIONS.map((region) => (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={regionFilter === region}
                  onClick={() => setRegionFilter(region)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    regionFilter === region
                      ? 'bg-[#2ec4b6] text-[#011627] font-semibold'
                      : 'bg-[#011627]/70 text-[#fdfffc]/72 hover:text-[#fdfffc]'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            {/* Country List */}
            {filteredCountries.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#fdfffc]/65">
                No matching destination in our featured list. You can still submit any country via
                the enquiry desk below.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[340px] overflow-y-auto pr-1">
                {filteredCountries.map((country) => {
                  const isActive = country.id === selectedCountry.id;
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => setSelectedId(country.id)}
                      className={`p-3 rounded-lg border text-left transition-colors flex items-center justify-between gap-2 ${
                        isActive
                          ? 'bg-[#011627] border-[#2ec4b6] text-[#fdfffc]'
                          : 'bg-[#011627]/45 border-[#fdfffc]/10 text-[#fdfffc]/82 hover:border-[#fdfffc]/30'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-lg shrink-0" aria-hidden="true">
                          {country.flag}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold truncate">
                            {country.name}
                          </span>
                          <span className="block text-[11px] text-[#fdfffc]/55 truncate">
                            {country.pathway}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Selected Country Requirement Dossier */}
          <div className="lg:col-span-7 bg-[#0a243b]/90 border border-[#fdfffc]/15 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCountry.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#fdfffc]/12">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl" aria-hidden="true">
                      {selectedCountry.flag}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#fdfffc]/60 mb-1">
                        <span>{selectedCountry.region}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            selectedCountry.pathway === 'MEA Apostille'
                              ? 'text-[#2ec4b6] font-semibold'
                              : 'text-[#ff9f1c] font-semibold'
                          }
                        >
                          {selectedCountry.hagueStatus}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#fdfffc]">
                        {selectedCountry.name}
                      </h3>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="block text-xs text-[#fdfffc]/55">Primary Route</span>
                    <span className="text-sm font-semibold text-[#fdfffc]">
                      {selectedCountry.pathway}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#fdfffc]/82 leading-relaxed py-5">
                  {selectedCountry.summary}
                </p>

                {/* Typical Sequence & Supported Categories */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6">
                  <div className="md:col-span-7">
                    <h4 className="text-xs font-semibold text-[#2ec4b6] mb-3">
                      General Verification Sequence
                    </h4>
                    <ol className="space-y-2.5 text-sm text-[#fdfffc]/82">
                      {selectedCountry.typicalSequence.map((step, idx) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="text-xs font-semibold text-[#ff9f1c] tabular-nums mt-0.5">
                            0{idx + 1}
                          </span>
                          <span className="leading-snug">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="md:col-span-5">
                    <h4 className="text-xs font-semibold text-[#2ec4b6] mb-3">
                      Commonly Processed
                    </h4>
                    <ul className="space-y-2 text-sm text-[#fdfffc]/80">
                      {selectedCountry.commonCategories.map((cat) => (
                        <li key={cat} className="flex items-center gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#2ec4b6] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{cat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Mandatory Verification Notice */}
                <div className="p-4 rounded-lg bg-[#011627]/80 border border-[#fdfffc]/12 flex items-start gap-3 mb-6">
                  <Info
                    className="w-4 h-4 text-[#ff9f1c] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-[#fdfffc]/72 leading-relaxed">
                    <strong className="text-[#fdfffc] font-semibold">
                      Verification Advisory:{' '}
                    </strong>
                    {selectedCountry.note} Country-specific procedures and supporting requirements
                    are confirmed against current official MEA and Embassy guidelines prior to
                    document submission.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 border-t border-[#fdfffc]/12 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#fdfffc]/60">
                Need another destination not listed above? Mention it in your enquiry.
              </span>
              <button
                type="button"
                onClick={() => onSelectCountryForEnquiry(selectedCountry.name)}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Find Your Country Requirements</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
