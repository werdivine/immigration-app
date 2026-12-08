import { ArrowUpRight } from 'lucide-react';
import { DESTINATIONS, type DestinationId } from '../data/wwicsData';
import { DestinationFlag } from './BrandVisuals';

interface DestinationsBandProps {
  onSelectDestination: (destination: DestinationId) => void;
}

export function DestinationsBand({ onSelectDestination }: DestinationsBandProps) {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="py-16 sm:py-20 bg-[#f8fafc] border-b border-slate-200/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#e07f0e] mb-2">
              Free Eligibility Assessment
            </p>
            <h2
              id="destinations-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0b2449] tracking-tight"
            >
              Select Your Preferred Global Destination
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Choose any of our seven core destination regions to receive an instant points preview and personalized immigration roadmap.
          </p>
        </div>

        {/* 7 destination cards arranged in a clean balanced 12-column grid (4 on top row, 3 wider on bottom row on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {DESTINATIONS.map((dest, index) => {
            const spanClass = index < 4 ? 'lg:col-span-3' : 'lg:col-span-4';
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest.id)}
                className={`${spanClass} group text-left bg-white rounded-xl border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#123461]/40 hover:shadow-md hover:shadow-slate-900/5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123461]`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <DestinationFlag destination={dest.id} className="w-10 h-7" />
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#e07f0e] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs text-slate-500 mb-1">
                    {dest.regionLabel} · {dest.processingNote}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0b2449] group-hover:text-[#123461]">
                    {dest.name}
                  </h3>
                  <p className="text-sm font-medium text-[#123461] mt-1">
                    {dest.headlineProgram}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                    {dest.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500">
                    {dest.programs.length} Active Programs
                  </span>
                  <span className="font-semibold text-[#e07f0e] whitespace-nowrap shrink-0">
                    Free Assessment →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
