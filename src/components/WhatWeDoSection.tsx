import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LIFECYCLE_STEPS } from '../data/wwicsData';

export function WhatWeDoSection() {
  const [selectedStepIdx, setSelectedStepIdx] = useState(0);
  const activeStep = LIFECYCLE_STEPS[selectedStepIdx];

  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#e07f0e] mb-2">
              What We Do?
            </p>
            <h2
              id="what-we-do-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0b2449] tracking-tight"
            >
              Our Six-Step Global Resettlement Lifecycle
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Select any stage below to review the concrete deliverables and milestones handled by our legal and resettlement teams.
          </p>
        </div>

        {/* 6-Step Interactive Lifecycle Grid */}
        <div
          role="tablist"
          aria-label="Six-step service lifecycle"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {LIFECYCLE_STEPS.map((step, index) => {
            const isSelected = index === selectedStepIdx;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedStepIdx(index)}
                className={`text-left rounded-xl p-6 border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123461] ${
                  isSelected
                    ? 'bg-[#0b2449] text-white border-[#0b2449] shadow-md shadow-slate-900/10'
                    : 'bg-[#f8fafc] text-slate-900 border-slate-200 hover:border-[#123461]/40 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-xs mb-3">
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      isSelected ? 'text-[#f3921b]' : 'text-[#123461]'
                    }`}
                  >
                    Step {step.number}
                  </span>
                  <span
                    className={isSelected ? 'text-slate-300' : 'text-slate-500'}
                  >
                    {step.stageWindow}
                  </span>
                </div>
                <h3
                  className={`font-display text-lg font-bold leading-snug ${
                    isSelected ? 'text-white' : 'text-[#0b2449]'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isSelected ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {step.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Deliverables Detail Bar */}
        <div
          role="tabpanel"
          aria-label={`Deliverables for Step ${activeStep.number}: ${activeStep.title}`}
          className="mt-6 rounded-xl border border-slate-200 bg-[#f3f6fb] p-6 sm:p-7"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <p className="text-xs font-mono font-semibold text-[#e07f0e] tabular-nums">
                Stage {activeStep.number} Deliverables · {activeStep.stageWindow}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0b2449]">
                {activeStep.title}
              </h3>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
              {activeStep.deliverables.map((item) => (
                <li
                  key={item}
                  className="bg-white rounded-lg border border-slate-200/90 p-4 flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#123461] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
