import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import {
  DESTINATIONS,
  VISA_CATEGORIES,
  type DestinationId,
  type VisaCategoryId,
} from '../data/wwicsData';
import { DestinationFlag, WwicsWordmark } from './BrandVisuals';

interface HeaderProps {
  onOpenAssessment: (opts?: {
    destination?: DestinationId;
    visaCategory?: VisaCategoryId;
  }) => void;
  onSelectCategory: (categoryId: VisaCategoryId) => void;
  submittedCount: number;
}

type OpenDropdown = 'destinations' | 'services' | null;

export function Header({
  onOpenAssessment,
  onSelectCategory,
  submittedCount,
}: HeaderProps) {
  const [hoveredDropdown, setHoveredDropdown] = useState<OpenDropdown>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<OpenDropdown>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDestinationsOpen, setMobileDestinationsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const openDropdown: OpenDropdown = pinnedDropdown ?? hoveredDropdown;

  const closeAllDropdowns = () => {
    setHoveredDropdown(null);
    setPinnedDropdown(null);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        closeAllDropdowns();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAllDropdowns();
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleDropdownToggle = (target: Exclude<OpenDropdown, null>) => {
    setPinnedDropdown((prev) => (prev === target ? null : target));
    setHoveredDropdown(null);
  };

  const handleDestinationPick = (destId: DestinationId) => {
    closeAllDropdowns();
    setMobileMenuOpen(false);
    onOpenAssessment({ destination: destId });
  };

  const handleServicePick = (catId: VisaCategoryId) => {
    closeAllDropdowns();
    setMobileMenuOpen(false);
    onSelectCategory(catId);
  };

  return (
    <>
      {/* Top Utility Bar (Non-sticky so mobile sticky height stays well under 15% cap) */}
      <div className="bg-[#0b2449] text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <a
              href="tel:+911725026000"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#f3921b]" aria-hidden="true" />
              <span className="tabular-nums">+91-172-502-6000</span>
            </a>
            <a
              href="mailto:info@wwicsgroup.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#f3921b]" aria-hidden="true" />
              <span>info@wwicsgroup.com</span>
            </a>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-slate-300">
            <span className="text-slate-400">Global Offices: India · Canada · UAE · Australia</span>
            <span aria-hidden="true" className="text-white/20">|</span>
            <div className="flex items-center gap-3">
              <a
                href="#footer"
                aria-label="WWICS LinkedIn"
                className="hover:text-[#f3921b] transition-colors font-medium"
              >
                In
              </a>
              <a
                href="#footer"
                aria-label="WWICS Facebook"
                className="hover:text-[#f3921b] transition-colors font-medium"
              >
                Fb
              </a>
              <a
                href="#footer"
                aria-label="WWICS X"
                className="hover:text-[#f3921b] transition-colors font-medium"
              >
                X
              </a>
              <a
                href="#footer"
                aria-label="WWICS YouTube"
                className="hover:text-[#f3921b] transition-colors font-medium"
              >
                Yt
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Main Navigation (3-zone contract: Brand — 5 single-line links — 1 primary CTA) */}
      <header
        ref={navRef}
        className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            aria-label="WWICS Group Home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123461] rounded"
          >
            <WwicsWordmark />
          </a>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-700"
          >
            {/* Destinations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setHoveredDropdown('destinations')}
              onMouseLeave={() => setHoveredDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'destinations'}
                aria-haspopup="menu"
                onClick={() => handleDropdownToggle('destinations')}
                className="inline-flex items-center gap-1 py-2 text-slate-700 hover:text-[#123461] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Destinations</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    openDropdown === 'destinations' ? 'rotate-180 text-[#e07f0e]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'destinations' && (
                <div
                  role="menu"
                  aria-label="Destinations menu"
                  className="absolute left-0 top-full pt-2 w-[310px] z-50"
                >
                  <div className="bg-white rounded-lg border border-slate-200 shadow-xl shadow-slate-900/10 p-2">
                    {DESTINATIONS.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleDestinationPick(dest.id)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-md text-left hover:bg-[#f3f6fb] transition-colors cursor-pointer group"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <DestinationFlag destination={dest.id} className="w-7 h-5" />
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-[#0b2449] group-hover:text-[#123461]">
                              {dest.name}
                            </span>
                            <span className="block text-xs text-slate-500 truncate">
                              {dest.headlineProgram}
                            </span>
                          </span>
                        </span>
                        <span className="text-xs font-medium text-[#e07f0e] shrink-0">
                          Assess
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Visa Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setHoveredDropdown('services')}
              onMouseLeave={() => setHoveredDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'services'}
                aria-haspopup="menu"
                onClick={() => handleDropdownToggle('services')}
                className="inline-flex items-center gap-1 py-2 text-slate-700 hover:text-[#123461] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Visa Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    openDropdown === 'services' ? 'rotate-180 text-[#e07f0e]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'services' && (
                <div
                  role="menu"
                  aria-label="Visa Services menu"
                  className="absolute left-0 top-full pt-2 w-[340px] z-50"
                >
                  <div className="bg-white rounded-lg border border-slate-200 shadow-xl shadow-slate-900/10 p-2">
                    {VISA_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleServicePick(cat.id)}
                        className="w-full flex flex-col px-3 py-2.5 rounded-md text-left hover:bg-[#f3f6fb] transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-[#0b2449]">
                          {cat.title}
                        </span>
                        <span className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                          {cat.keyPathways[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="#about"
              className="py-2 hover:text-[#123461] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#what-we-do"
              className="py-2 hover:text-[#123461] transition-colors whitespace-nowrap shrink-0"
            >
              What We Do
            </a>
            <a
              href="#media"
              className="py-2 hover:text-[#123461] transition-colors whitespace-nowrap shrink-0"
            >
              Media
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAssessment()}
              className="wwics-amber-btn text-white text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-md shadow-sm transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123461]"
            >
              {submittedCount > 0
                ? `Free Assessment (${submittedCount})`
                : 'Free Assessment'}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 text-[#0b2449] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (< 768px) */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="md:hidden bg-white border-t border-slate-200 shadow-lg max-h-[calc(100vh-68px)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-2">
              {/* Mobile Destinations Accordion */}
              <div className="border-b border-slate-100 pb-2">
                <button
                  type="button"
                  aria-expanded={mobileDestinationsOpen}
                  onClick={() => setMobileDestinationsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#0b2449] cursor-pointer"
                >
                  <span>Destinations</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileDestinationsOpen ? 'rotate-180 text-[#e07f0e]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileDestinationsOpen && (
                  <div className="pl-2 pb-2 grid grid-cols-1 gap-1">
                    {DESTINATIONS.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => handleDestinationPick(dest.id)}
                        className="flex items-center gap-3 py-2 px-2 rounded-md text-left hover:bg-[#f3f6fb] cursor-pointer"
                      >
                        <DestinationFlag destination={dest.id} className="w-6 h-4" />
                        <span className="text-sm font-medium text-slate-800">
                          {dest.name}
                        </span>
                        <span className="text-xs text-slate-500 ml-auto">
                          {dest.headlineProgram}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Visa Services Accordion */}
              <div className="border-b border-slate-100 pb-2">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-[#0b2449] cursor-pointer"
                >
                  <span>Visa Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180 text-[#e07f0e]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-2 pb-2 grid grid-cols-1 gap-1">
                    {VISA_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleServicePick(cat.id)}
                        className="py-2 px-2 rounded-md text-left text-sm font-medium text-slate-800 hover:bg-[#f3f6fb] cursor-pointer"
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-base font-semibold text-[#0b2449] border-b border-slate-100"
              >
                About WWICS
              </a>
              <a
                href="#what-we-do"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-base font-semibold text-[#0b2449] border-b border-slate-100"
              >
                What We Do?
              </a>
              <a
                href="#media"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-base font-semibold text-[#0b2449] border-b border-slate-100"
              >
                Group Media
              </a>
              <a
                href="#footer"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-base font-semibold text-[#0b2449]"
              >
                Global Offices
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
