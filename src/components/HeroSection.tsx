import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  HERO_SLIDES,
  HERO_STATS,
  type DestinationId,
  type VisaCategoryId,
} from '../data/wwicsData';
import { getNextSlideIndex } from '../utils/assessment';
import { ResilientImage } from './BrandVisuals';

interface HeroSectionProps {
  onOpenAssessment: (opts?: {
    destination?: DestinationId;
    visaCategory?: VisaCategoryId;
  }) => void;
  pausedByModal?: boolean;
}

export function HeroSection({
  onOpenAssessment,
  pausedByModal = false,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered || pausedByModal) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length, 'next'));
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isHovered, pausedByModal]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length, 'prev'));
  };

  const handleNext = () => {
    setActiveIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length, 'next'));
  };

  return (
    <section
      id="top"
      aria-label="Featured Immigration Programs"
      className="relative bg-[#071936] text-white overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hero Carousel Viewport */}
      <div className="relative min-h-[480px] lg:min-h-[530px] flex items-center">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <ResilientImage
              src={slide.image}
              alt={slide.imageAlt}
              fallbackTitle={slide.kicker}
              className="w-full h-full object-cover object-center"
            />
            {/* Measured deep navy scrim ensuring WCAG AA text contrast across all frames */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#071936]/94 via-[#0b2449]/80 to-[#0b2449]/40"
              aria-hidden="true"
            />
          </div>
        ))}

        {/* Slide Content */}
        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 py-12 sm:py-14 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#f3921b] mb-3">
              {currentSlide.kicker}
            </p>
            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.12] mb-4"
              style={{ fontSize: 'clamp(2.05rem, 3.6vw, 3.25rem)' }}
            >
              {currentSlide.headline}
            </h1>
            <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed mb-7 max-w-xl">
              {currentSlide.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenAssessment({
                    destination: currentSlide.targetDestination,
                    visaCategory: currentSlide.targetCategory,
                  })
                }
                className="wwics-amber-btn inline-flex items-center gap-2 text-white text-sm sm:text-base font-semibold px-6 py-3 rounded-md shadow-md transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{currentSlide.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#destinations"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/30 bg-white/5 hover:bg-white/15 text-white text-sm sm:text-base font-medium transition-colors whitespace-nowrap"
              >
                {currentSlide.secondaryCta}
              </a>
            </div>

            <p className="mt-6 text-xs sm:text-sm text-slate-300/90 border-t border-white/15 pt-3.5 max-w-lg">
              {currentSlide.highlightNote}
            </p>
          </div>

          {/* Slider Controls: Prev / Dots / Next */}
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div
              role="tablist"
              aria-label="Choose featured slide"
              className="flex items-center gap-2.5"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}: ${slide.kicker}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isActive
                        ? 'w-10 bg-[#f3921b]'
                        : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                );
              })}
              <span className="ml-2 text-xs font-mono tabular-nums text-slate-300">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={handlePrev}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/25 bg-[#071936]/60 hover:bg-white/15 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={handleNext}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/25 bg-[#071936]/60 hover:bg-white/15 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip directly beneath the Hero */}
      <div className="bg-[#0b2449] border-t border-white/15">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="py-5 sm:py-6 px-3 sm:px-6 first:pl-0 last:pr-0"
              >
                <dt className="text-xs text-slate-300 font-medium">{stat.label}</dt>
                <dd className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums tracking-tight">
                  {stat.value}
                </dd>
                <dd className="mt-0.5 text-xs text-slate-400">{stat.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
