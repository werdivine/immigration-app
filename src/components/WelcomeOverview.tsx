import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { DestinationId, VisaCategoryId } from '../data/wwicsData';
import { ResilientImage } from './BrandVisuals';

interface WelcomeOverviewProps {
  onOpenAssessment: (opts?: {
    destination?: DestinationId;
    visaCategory?: VisaCategoryId;
  }) => void;
}

const CORE_PILLARS = [
  {
    title: 'Licensed Legal Oversight Since 1993',
    detail:
      'Represented by seasoned immigration lawyers and regulated consultants through Global Law Offices across North America, Europe, and Oceania.',
  },
  {
    title: 'End-to-End Resettlement Infrastructure',
    detail:
      'Beyond visa filing, our overseas offices support airport reception, initial accommodation, local registration, and employer placement.',
  },
  {
    title: 'Written Retainer & Milestone Transparency',
    detail:
      'Every applicant receives an upfront eligibility audit, statutory government fee breakdown, and real-time case tracking.',
  },
];

export function WelcomeOverview({ onOpenAssessment }: WelcomeOverviewProps) {
  return (
    <section
      id="about"
      aria-labelledby="welcome-heading"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Corporate Overview */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#e07f0e] mb-2">
                Welcome to WWICS Group
              </p>
              <h2
                id="welcome-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0b2449] tracking-tight leading-tight"
              >
                World’s Largest Immigration &amp; Global Resettlement Group
              </h2>

              <p className="mt-5 text-base text-slate-600 leading-relaxed">
                Founded in 1993, Worldwide Immigration Consultancy Services (WWICS) has helped more than 150,000 skilled professionals, students, entrepreneurs, and investor families achieve lawful residency and global mobility across Canada, Australia, the United States, the United Kingdom, New Zealand, Europe, and the Caribbean.
              </p>
              <p className="mt-3.5 text-base text-slate-600 leading-relaxed">
                With over 15 corporate offices spanning India, Canada, the UAE, and Australia, WWICS pairs statutory legal accuracy with practical post-landing settlement support—so families transition into their new home with confidence.
              </p>

              <ul className="mt-7 divide-y divide-slate-200 border-t border-b border-slate-200">
                {CORE_PILLARS.map((pillar) => (
                  <li key={pillar.title} className="py-4 flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#123461] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-[#0b2449]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenAssessment({ destination: 'canada' })}
                className="wwics-amber-btn inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-3 rounded-md shadow-sm transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>Schedule Free Profile Audit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#what-we-do"
                className="text-sm font-semibold text-[#123461] hover:text-[#e07f0e] transition-colors whitespace-nowrap"
              >
                See Our 6-Step Process →
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Consultation Media + Featured Express Entry Spotlight */}
          <div className="lg:col-span-6 flex flex-col rounded-xl overflow-hidden border border-slate-200 bg-[#0b2449]">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[360px]">
              <ResilientImage
                src="/src/assets/images/welcome_express_entry_1796641079769.jpg"
                alt="WWICS senior immigration consultant reviewing Canada Express Entry documentation with clients"
                fallbackTitle="WWICS Global Immigration Advisory"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0b2449] via-[#0b2449]/20 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Featured Express Entry Media Badge Panel */}
            <div className="p-6 sm:p-7 text-white bg-[#0b2449]">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-300 mb-2">
                <span className="font-semibold text-[#f3921b]">
                  Featured Program · Express Entry
                </span>
                <span className="font-mono tabular-nums">Canada PR Pathway</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Canada Express Entry &amp; Provincial Nominee Draws
              </h3>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                Fast-track Permanent Residency for skilled professionals under Federal Skilled Worker (FSWP), Canadian Experience Class (CEC), and targeted STEM, Healthcare, and Trade draws.
              </p>

              <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-300 space-x-2">
                  <span>FSWP</span>
                  <span aria-hidden="true">·</span>
                  <span>CEC</span>
                  <span aria-hidden="true">·</span>
                  <span>FSTP</span>
                  <span aria-hidden="true">·</span>
                  <span>PNP +600 CRS</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenAssessment({
                      destination: 'canada',
                      visaCategory: 'skilled-immigration',
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f3921b] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Check Express Entry Eligibility</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
