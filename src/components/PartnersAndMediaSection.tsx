import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  GROUP_PARTNERS,
  MEDIA_RELEASES,
  type MediaRelease,
} from '../data/wwicsData';
import { PartnerEmblem, ResilientImage } from './BrandVisuals';

interface PartnersAndMediaProps {
  onSelectArticle: (article: MediaRelease) => void;
}

export function PartnersAndMediaSection({
  onSelectArticle,
}: PartnersAndMediaProps) {
  const [activePartnerId, setActivePartnerId] = useState(GROUP_PARTNERS[0].id);
  const activePartner =
    GROUP_PARTNERS.find((p) => p.id === activePartnerId) ?? GROUP_PARTNERS[0];

  return (
    <>
      {/* Section 6: Group Partners Logo Strip */}
      <section
        id="partners"
        aria-labelledby="partners-heading"
        className="py-14 sm:py-18 bg-[#f8fafc] border-b border-slate-200/80"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-sm font-semibold text-[#e07f0e] mb-1.5">
                WWICS Group Entities
              </p>
              <h2
                id="partners-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#0b2449] tracking-tight"
              >
                Group Partners &amp; Institutional Network
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Select a group partner to see how our legal, academic, and enterprise technology arms support every client case.
            </p>
          </div>

          {/* 4-Partner Strip */}
          <div
            role="tablist"
            aria-label="WWICS Group Partners"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {GROUP_PARTNERS.map((partner) => {
              const isSelected = partner.id === activePartnerId;
              return (
                <button
                  key={partner.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePartnerId(partner.id)}
                  className={`flex items-center gap-3.5 p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123461] ${
                    isSelected
                      ? 'bg-white border-[#123461] shadow-sm ring-1 ring-[#123461]/15'
                      : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <PartnerEmblem id={partner.id} />
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-bold text-[#0b2449] truncate">
                      {partner.name}
                    </span>
                    <span className="block text-xs text-slate-500 truncate mt-0.5">
                      {partner.sector}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Partner Detail Summary */}
          <div
            role="tabpanel"
            aria-label={`About ${activePartner.name}`}
            className="mt-5 rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          >
            <div className="max-w-2xl">
              <p className="text-xs text-slate-500">
                {activePartner.name} · {activePartner.sector}
              </p>
              <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                {activePartner.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#123461] shrink-0">
              {activePartner.highlights.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Three-Column Group Media Press Section */}
      <section
        id="media"
        aria-labelledby="media-heading"
        className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#e07f0e] mb-2">
                Group Media &amp; Press Coverage
              </p>
              <h2
                id="media-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0b2449] tracking-tight"
              >
                WWICS in National &amp; International Media
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Policy commentary, global migration insights, and group milestones featured across leading publications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEDIA_RELEASES.map((article) => (
              <article
                key={article.id}
                className="rounded-xl border border-slate-200 bg-[#f8fafc] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#123461]/40 hover:shadow-md hover:shadow-slate-900/5"
              >
                <div>
                  {article.image ? (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0b2449]">
                      <ResilientImage
                        src={article.image}
                        alt={article.imageAlt ?? article.headline}
                        fallbackTitle={article.outlet}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/9] w-full bg-gradient-to-br from-[#0b2449] via-[#123461] to-[#1a457c] p-6 flex flex-col justify-between text-white">
                      <span className="text-xs font-mono text-[#f3921b]">
                        Press Archive · {article.date}
                      </span>
                      <div>
                        <span className="font-display text-2xl font-extrabold tracking-tight block">
                          {article.outlet}
                        </span>
                        <span className="text-xs text-slate-300 mt-1 block">
                          {article.category} Coverage
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    {/* Clean unboxed metadata (Zero-Pill discipline) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
                      <span className="font-bold text-[#0b2449]">
                        {article.outlet}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.category}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#0b2449] leading-snug">
                      {article.headline}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-200/70">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123461] hover:text-[#e07f0e] transition-colors cursor-pointer"
                  >
                    <span>Read Full Release</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
