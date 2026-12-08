import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import {
  LEGAL_DOCUMENTS,
  type DestinationId,
  type MediaRelease,
  type VisaCategoryId,
  type VisaCategoryItem,
} from '../data/wwicsData';

export function CategoryDetailModal({
  category,
  onClose,
  onStartAssessment,
}: {
  category: VisaCategoryItem | null;
  onClose: () => void;
  onStartAssessment: (opts: {
    destination: DestinationId;
    visaCategory: VisaCategoryId;
  }) => void;
}) {
  useEffect(() => {
    if (!category) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [category, onClose]);

  if (!category) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071936]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-xl overflow-hidden">
        <div className="bg-[#0b2449] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#f3921b]">
              Practice {category.code} · {category.typicalTimeline}
            </p>
            <h2
              id="category-modal-title"
              className="mt-1 font-display text-xl font-bold text-white"
            >
              {category.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close program details"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {category.fullDesc}
          </p>

          <div>
            <h3 className="font-display text-sm font-bold text-[#0b2449] mb-2.5">
              Core Programs Covered
            </h3>
            <ul className="space-y-2">
              {category.keyPathways.map((pathway) => (
                <li
                  key={pathway}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#123461] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pathway}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg bg-[#f8fafc] border border-slate-200 p-4 text-xs text-slate-600">
            <span className="font-semibold text-[#0b2449]">Ideal Applicants: </span>
            {category.idealFor}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() =>
                onStartAssessment({
                  destination: category.featuredDestination,
                  visaCategory: category.id,
                })
              }
              className="wwics-amber-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white rounded-md cursor-pointer"
            >
              <span>Assess Eligibility for This Visa</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MediaArticleModal({
  article,
  onClose,
  onOpenAssessment,
}: {
  article: MediaRelease | null;
  onClose: () => void;
  onOpenAssessment: () => void;
}) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071936]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="bg-[#0b2449] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs text-[#f3921b] font-semibold">
              {article.outlet} · {article.date} · {article.category}
            </p>
            <h2
              id="media-modal-title"
              className="mt-1 font-display text-lg sm:text-xl font-bold text-white leading-snug"
            >
              {article.headline}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close press release"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {article.fullBody.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm sm:text-base text-slate-700 leading-relaxed"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Back to Group Media
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAssessment();
              }}
              className="wwics-amber-btn px-4 py-2.5 text-sm font-semibold text-white rounded-md cursor-pointer"
            >
              Start Free Assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LegalDocModal({
  docKey,
  onClose,
}: {
  docKey: 'privacy' | 'disclaimer' | 'terms' | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!docKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docKey, onClose]);

  if (!docKey) return null;
  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071936]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-xl overflow-hidden">
        <div className="bg-[#0b2449] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#f3921b]">{doc.updated}</p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-display text-lg font-bold text-white"
            >
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close legal notice"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {doc.paragraphs.map((p, idx) => (
            <p key={idx} className="text-sm text-slate-700 leading-relaxed">
              {p}
            </p>
          ))}
          <div className="pt-3 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#123461] rounded-md hover:bg-[#0b2449] cursor-pointer"
            >
              Close Notice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
