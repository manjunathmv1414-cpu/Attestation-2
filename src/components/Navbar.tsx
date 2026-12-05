import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onRequestConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Apostille Guide', href: '#comparison' },
  { label: 'Knowledge Centre', href: '#knowledge-centre' },
];

export const Navbar: React.FC<NavbarProps> = ({ onRequestConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#011627]/96 backdrop-blur-md border-b border-[#fdfffc]/10'
          : 'bg-transparent border-b border-[#fdfffc]/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark only (strict 3-zone top bar contract) */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#fdfffc] whitespace-nowrap shrink-0"
        >
          ConsularDesk
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#fdfffc]/80 hover:text-[#fdfffc] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#2ec4b6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={onRequestConsultation}
            className="px-5 py-2.5 text-sm font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Free Consultation
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#fdfffc] hover:text-[#2ec4b6] transition-colors shrink-0"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#011627] border-t border-[#fdfffc]/10 px-6 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 text-base font-medium text-[#fdfffc]/90 hover:text-[#2ec4b6] border-b border-[#fdfffc]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestConsultation();
              }}
              className="w-full py-3.5 px-5 text-sm font-semibold text-[#fdfffc] bg-[#e71d36] hover:bg-[#c9142b] rounded-md transition-colors"
            >
              Get a Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
