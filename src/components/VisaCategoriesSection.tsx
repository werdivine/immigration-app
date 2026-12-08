import { ArrowRight } from 'lucide-react';
import {
  VISA_CATEGORIES,
  type DestinationId,
  type VisaCategoryId,
  type VisaCategoryItem,
} from '../data/wwicsData';

interface VisaCategoriesSectionProps {
  onViewCategory: (category: VisaCategoryItem) => void;
  onOpenAssessment: (opts?: {
    destination?: DestinationId;
    visaCategory?: VisaCategoryId;
  }) => void;
}

export function VisaCategoriesSection({
  onViewCategory,
  onOpenAssessment,
}: VisaCategoriesSectionProps) {
  return (
    <section
      id="visa-services"
      aria-labelledby="visa-categories-heading"
      className="py-16 sm:py-24 bg-[#f8fafc] border-b border-slate-200/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#e07f0e] mb-2">
              Visa Categories &amp; Immigration Programs
            </p>
            <h2
              id="visa-categories-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0b2449] tracking-tight"
            >
              Specialized Legal Pathways for Every Global Goal
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Five core immigration practices supported by our legal, academic, and resettlement teams across 15+ international branches.
          </p>
        </div>

        {/* 5 Visa Category Cards + 6th Navigation Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VISA_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#123461]/40 hover:shadow-md hover:shadow-slate-900/5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-3">
                  <span className="font-mono font-semibold text-[#123461] tabular-nums">
                    {category.code}.
                  </span>
                  <span className="truncate">
                    {category.typicalTimeline.split(' ').slice(0, 4).join(' ')}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#0b2449]">
                  {category.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {category.shortDesc}
                </p>

                <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                  {category.keyPathways.slice(0, 3).map((pathway) => (
                    <li key={pathway} className="leading-snug">
                      — {pathway}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onViewCategory(category)}
                  className="text-sm font-semibold text-[#123461] hover:text-[#0b2449] underline-offset-4 hover:underline cursor-pointer"
                >
                  Program Details
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenAssessment({
                      destination: category.featuredDestination,
                      visaCategory: category.id,
                    })
                  }
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#e07f0e] hover:text-[#c96f07] cursor-pointer whitespace-nowrap"
                >
                  <span>Assess Free</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}

          {/* 6th Navigation Card */}
          <div className="rounded-xl bg-gradient-to-br from-[#123461] to-[#0b2449] text-white p-6 sm:p-7 flex flex-col justify-between border border-[#1a457c]">
            <div>
              <p className="text-xs font-mono text-[#f3921b] mb-3">
                06. Personalized Routing
              </p>
              <h3 className="font-display text-2xl font-bold leading-snug text-white">
                Not Sure Which Visa Category Fits Your Profile?
              </h3>
              <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                Complete our 2-minute Free Assessment to receive an instant points band and a side-by-side comparison of your best Permanent Residency, Study, or Investor options.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15 space-y-3">
              <button
                type="button"
                onClick={() => onOpenAssessment()}
                className="wwics-amber-btn w-full inline-flex items-center justify-center gap-2 text-white text-sm font-semibold px-5 py-3 rounded-md shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
              >
                <span>Start Free Eligibility Check</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#destinations"
                className="block text-center text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                Or browse all 7 destination regions ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
