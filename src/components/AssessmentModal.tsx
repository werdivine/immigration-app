import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  DESTINATIONS,
  VISA_CATEGORIES,
  type DestinationId,
  type VisaCategoryId,
} from '../data/wwicsData';
import {
  calculateEligibilityPreview,
  validateAssessmentForm,
  type AssessmentFormValues,
  type EducationLevel,
  type EligibilityPreview,
  type EnglishLevel,
} from '../utils/assessment';
import { DestinationFlag } from './BrandVisuals';

export interface SubmittedAssessmentRecord {
  values: AssessmentFormValues;
  preview: EligibilityPreview;
  submittedAt: string;
}

interface AssessmentModalProps {
  isOpen: boolean;
  initialDestination: DestinationId;
  initialCategory: VisaCategoryId;
  submissions: SubmittedAssessmentRecord[];
  onClose: () => void;
  onSubmitted: (record: SubmittedAssessmentRecord) => void;
}

export function AssessmentModal({
  isOpen,
  initialDestination,
  initialCategory,
  submissions,
  onClose,
  onSubmitted,
}: AssessmentModalProps) {
  const [values, setValues] = useState<AssessmentFormValues>({
    fullName: '',
    email: '',
    phone: '',
    destination: initialDestination,
    visaCategory: initialCategory,
    age: '',
    education: 'bachelors',
    experienceYears: '',
    englishLevel: 'proficient',
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof AssessmentFormValues, string>>
  >({});
  const [activeResult, setActiveResult] =
    useState<SubmittedAssessmentRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setValues((prev) => ({
        ...prev,
        destination: initialDestination,
        visaCategory: initialCategory,
      }));
      setErrors({});
      setActiveResult(null);
    }
  }, [isOpen, initialDestination, initialCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedDestination = DESTINATIONS.find(
    (d) => d.id === values.destination
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateAssessmentForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const preview = calculateEligibilityPreview(values, submissions.length + 1);
    const record: SubmittedAssessmentRecord = {
      values: { ...values },
      preview,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setErrors({});
    setActiveResult(record);
    onSubmitted(record);
  };

  const handleResetForAnother = () => {
    setValues({
      fullName: '',
      email: '',
      phone: '',
      destination: initialDestination,
      visaCategory: initialCategory,
      age: '',
      education: 'bachelors',
      experienceYears: '',
      englishLevel: 'proficient',
      notes: '',
    });
    setErrors({});
    setActiveResult(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071936]/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assessment-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-[#0b2449] text-white px-6 py-5 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <DestinationFlag destination={values.destination} className="w-8 h-5" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#f3921b]">
                WWICS Free Eligibility Assessment
              </p>
              <h2
                id="assessment-modal-title"
                className="font-display text-lg sm:text-xl font-bold text-white truncate"
              >
                {activeResult
                  ? 'Eligibility Preview Ready'
                  : `Evaluate Your ${selectedDestination?.name ?? 'Global'} Pathway`}
              </h2>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close Free Assessment modal"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {activeResult ? (
            <div className="space-y-6">
              <div className="rounded-xl bg-[#f3f6fb] border border-[#123461]/20 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#123461]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-bold">
                      Assessment Recorded · {activeResult.preview.band}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-600 tabular-nums">
                    Ref: {activeResult.preview.referenceId}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200/80 pt-4">
                  <div>
                    <p className="text-xs text-slate-500">Preliminary Score</p>
                    <p className="font-display text-2xl font-extrabold text-[#0b2449] tabular-nums">
                      {activeResult.preview.score} / {activeResult.preview.maxScore}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs text-slate-500">Recommended Pathway</p>
                    <p className="text-sm font-bold text-[#123461] mt-0.5">
                      {activeResult.preview.recommendedStream}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-[#0b2449] mb-2.5">
                  Your Next Steps with WWICS ({activeResult.values.fullName})
                </h3>
                <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5">
                  {activeResult.preview.nextSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              {submissions.length > 1 && (
                <div className="border-t border-slate-200 pt-4">
                  <p className="text-xs font-semibold text-slate-600 mb-2">
                    Saved Session Assessments ({submissions.length})
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {submissions.map((sub) => (
                      <li
                        key={sub.preview.referenceId}
                        className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-2 rounded-md border border-slate-200/70"
                      >
                        <span className="font-medium text-[#0b2449] truncate">
                          {sub.preview.referenceId} · {sub.values.fullName}
                        </span>
                        <span className="tabular-nums text-slate-500 shrink-0">
                          {sub.preview.score}/100 · {sub.preview.band}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={handleResetForAnother}
                  className="px-4 py-2.5 text-sm font-semibold text-[#123461] border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Evaluate Another Destination
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="wwics-amber-btn px-5 py-2.5 text-sm font-semibold text-white rounded-md cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="assessment-destination"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Destination Country / Region
                  </label>
                  <select
                    id="assessment-destination"
                    value={values.destination}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        destination: e.target.value as DestinationId,
                      }))
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#123461] focus:outline-none"
                  >
                    {DESTINATIONS.map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.name} — {dest.headlineProgram}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="assessment-category"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Visa Category
                  </label>
                  <select
                    id="assessment-category"
                    value={values.visaCategory}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        visaCategory: e.target.value as VisaCategoryId,
                      }))
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#123461] focus:outline-none"
                  >
                    {VISA_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="assessment-full-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="assessment-full-name"
                    type="text"
                    value={values.fullName}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    placeholder="e.g. Rohan Mehta"
                    className={`w-full rounded-md border px-3 py-2.5 text-sm text-slate-900 focus:outline-none ${
                      errors.fullName
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-slate-300 focus:border-[#123461]'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="assessment-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="assessment-email"
                    type="email"
                    value={values.email}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="name@example.com"
                    className={`w-full rounded-md border px-3 py-2.5 text-sm text-slate-900 focus:outline-none ${
                      errors.email
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-slate-300 focus:border-[#123461]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="assessment-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="assessment-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="+91 98150 00000"
                    className={`w-full rounded-md border px-3 py-2.5 text-sm text-slate-900 focus:outline-none ${
                      errors.phone
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-slate-300 focus:border-[#123461]'
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="assessment-age"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Age (Years) *
                  </label>
                  <input
                    id="assessment-age"
                    type="number"
                    min={17}
                    max={75}
                    value={values.age}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        age: e.target.value === '' ? '' : Number(e.target.value),
                      }))
                    }
                    placeholder="28"
                    className={`w-full rounded-md border px-3 py-2.5 text-sm text-slate-900 tabular-nums focus:outline-none ${
                      errors.age
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-slate-300 focus:border-[#123461]'
                    }`}
                  />
                  {errors.age && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.age}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="assessment-experience"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Work Experience (Yrs) *
                  </label>
                  <input
                    id="assessment-experience"
                    type="number"
                    min={0}
                    max={50}
                    value={values.experienceYears}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        experienceYears:
                          e.target.value === '' ? '' : Number(e.target.value),
                      }))
                    }
                    placeholder="4"
                    className={`w-full rounded-md border px-3 py-2.5 text-sm text-slate-900 tabular-nums focus:outline-none ${
                      errors.experienceYears
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-slate-300 focus:border-[#123461]'
                    }`}
                  />
                  {errors.experienceYears && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {errors.experienceYears}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="assessment-education"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Highest Education
                  </label>
                  <select
                    id="assessment-education"
                    value={values.education}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        education: e.target.value as EducationLevel,
                      }))
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#123461] focus:outline-none"
                  >
                    <option value="high-school">High School / Diploma</option>
                    <option value="bachelors">Bachelor’s Degree</option>
                    <option value="masters">Master’s Degree / MBA</option>
                    <option value="doctorate">Doctorate (PhD)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="assessment-english"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    English Proficiency (IELTS / PTE)
                  </label>
                  <select
                    id="assessment-english"
                    value={values.englishLevel}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        englishLevel: e.target.value as EnglishLevel,
                      }))
                    }
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#123461] focus:outline-none"
                  >
                    <option value="superior">Superior (IELTS 8.0+ / CLB 9+)</option>
                    <option value="proficient">Proficient (IELTS 7.0 / CLB 8)</option>
                    <option value="competent">Competent (IELTS 6.0 / CLB 7)</option>
                    <option value="beginner">Not Yet Tested / Beginner</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                <p className="text-xs text-slate-500">
                  Zero consultation obligation. Instant preliminary eligibility band.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="wwics-amber-btn px-5 py-2.5 text-sm font-semibold text-white rounded-md shadow-sm cursor-pointer"
                  >
                    Get Eligibility Preview
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
