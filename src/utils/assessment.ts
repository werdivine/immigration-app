import type { DestinationId, VisaCategoryId } from '../data/wwicsData';

export type EducationLevel = 'high-school' | 'bachelors' | 'masters' | 'doctorate';
export type EnglishLevel = 'beginner' | 'competent' | 'proficient' | 'superior';

export interface AssessmentFormValues {
  fullName: string;
  email: string;
  phone: string;
  destination: DestinationId;
  visaCategory: VisaCategoryId;
  age: number | '';
  education: EducationLevel;
  experienceYears: number | '';
  englishLevel: EnglishLevel;
  notes: string;
}

export interface AssessmentValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof AssessmentFormValues, string>>;
}

export interface EligibilityPreview {
  referenceId: string;
  score: number;
  maxScore: number;
  band: 'Strong Match' | 'Competitive Match' | 'Targeted Guidance Needed';
  recommendedStream: string;
  nextSteps: string[];
}

export function getNextSlideIndex(
  currentIndex: number,
  totalSlides: number,
  direction: 'next' | 'prev'
): number {
  if (totalSlides <= 0) return 0;
  const normalized = ((currentIndex % totalSlides) + totalSlides) % totalSlides;
  if (direction === 'next') {
    return (normalized + 1) % totalSlides;
  }
  return (normalized - 1 + totalSlides) % totalSlides;
}

export function validateAssessmentForm(values: AssessmentFormValues): AssessmentValidationResult {
  const errors: Partial<Record<keyof AssessmentFormValues, string>> = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const trimmedEmail = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@example.com).';
  }

  const cleanedPhone = values.phone.replace(/[\s\-().+]/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!/^\d{7,15}$/.test(cleanedPhone)) {
    errors.phone = 'Enter a valid phone number with 7 to 15 digits.';
  }

  if (values.age === '' || Number.isNaN(Number(values.age))) {
    errors.age = 'Please enter your age.';
  } else if (Number(values.age) < 17 || Number(values.age) > 75) {
    errors.age = 'Age must be between 17 and 75.';
  }

  if (values.experienceYears === '' || Number.isNaN(Number(values.experienceYears))) {
    errors.experienceYears = 'Please enter years of experience (0 if student).';
  } else if (Number(values.experienceYears) < 0 || Number(values.experienceYears) > 50) {
    errors.experienceYears = 'Experience must be between 0 and 50 years.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

const STREAM_BY_DESTINATION_AND_CATEGORY: Record<
  DestinationId,
  Record<VisaCategoryId, string>
> = {
  canada: {
    'skilled-immigration': 'Canada Express Entry (FSWP) & Provincial Nominee Program (PNP)',
    'business-investor': 'Canada Start-Up Visa & Provincial Entrepreneur Stream',
    'study-abroad': 'Canada Study Permit & Post-Graduation Work Permit (PGWP)',
    'citizenship-investment': 'Canada Start-Up Residency Leading to Citizenship',
    'work-family': 'Canada LMIA Work Permit / Family Class Sponsorship',
  },
  australia: {
    'skilled-immigration': 'Australia General Skilled Migration (Subclass 189 / 190 / 491)',
    'business-investor': 'Australia National Innovation & Business Migration Pathway',
    'study-abroad': 'Australia Student Visa (Subclass 500) & Subclass 485 Route',
    'citizenship-investment': 'Australia Permanent Residency Pathway to Citizenship',
    'work-family': 'Australia Skills in Demand (Subclass 482) & Partner Visa',
  },
  usa: {
    'skilled-immigration': 'USA EB-2 National Interest Waiver (NIW) / EB-1A',
    'business-investor': 'USA EB-5 Immigrant Investor Green Card & L-1A Executive',
    'study-abroad': 'USA F-1 University Admission & STEM OPT Pathway',
    'citizenship-investment': 'USA EB-5 Conditional to Permanent Green Card',
    'work-family': 'USA Employment Sponsorship & Immediate Relative Petition',
  },
  uk: {
    'skilled-immigration': 'UK Skilled Worker Visa & Global Talent Endorsement',
    'business-investor': 'UK Innovator Founder & Expansion Worker Route',
    'study-abroad': 'UK Student Route & 2-Year Graduate Work Visa',
    'citizenship-investment': 'UK 5-Year Indefinite Leave to Remain (ILR) Route',
    'work-family': 'UK Skilled Worker Sponsorship & Family Dependant Visa',
  },
  'new-zealand': {
    'skilled-immigration': 'New Zealand Skilled Migrant Category & Green List Straight to Residence',
    'business-investor': 'New Zealand Active Investor Plus Visa',
    'study-abroad': 'New Zealand Fee-Paying Student Visa & Post-Study Work',
    'citizenship-investment': 'New Zealand Residence to Citizenship Pathway',
    'work-family': 'Accredited Employer Work Visa (AEWV) & Partnership Visa',
  },
  europe: {
    'skilled-immigration': 'EU Blue Card & Germany Opportunity Card',
    'business-investor': 'Portugal D7 / Greece Golden Visa / Malta Permanent Residence',
    'study-abroad': 'European Public University Admission & Residence Permit',
    'citizenship-investment': 'European Residency by Investment Leading to Citizenship',
    'work-family': 'EU Work Permit & Family Reunification Permit',
  },
  caribbean: {
    'skilled-immigration': 'Caribbean Economic Residency & Citizenship Advisory',
    'business-investor': 'Caribbean Citizenship by Investment (Grenada / St. Kitts / Dominica)',
    'study-abroad': 'Caribbean Medical & International Campus Pathways',
    'citizenship-investment': 'Sovereign Citizenship by Investment (4–8 Month Fast Track)',
    'work-family': 'Caribbean Family Inclusion & Multi-Generational CBI',
  },
};

export function calculateEligibilityPreview(
  values: AssessmentFormValues,
  submissionSequence = 1
): EligibilityPreview {
  const age = typeof values.age === 'number' ? values.age : Number(values.age) || 30;
  const exp =
    typeof values.experienceYears === 'number'
      ? values.experienceYears
      : Number(values.experienceYears) || 0;

  let score = 20; // Base profile completeness

  // Age scoring (adapted for study vs skilled/investor)
  if (values.visaCategory === 'study-abroad') {
    score += age >= 17 && age <= 32 ? 25 : age <= 42 ? 18 : 12;
  } else if (
    values.visaCategory === 'business-investor' ||
    values.visaCategory === 'citizenship-investment'
  ) {
    score += age >= 25 && age <= 60 ? 24 : 18;
  } else {
    score += age >= 20 && age <= 32 ? 25 : age <= 39 ? 20 : age <= 45 ? 14 : 8;
  }

  // Education scoring
  const educationPoints: Record<EducationLevel, number> = {
    'high-school': 10,
    bachelors: 18,
    masters: 23,
    doctorate: 25,
  };
  score += educationPoints[values.education];

  // Experience scoring
  if (values.visaCategory === 'study-abroad') {
    score += exp >= 1 ? 12 : 10;
  } else {
    score += exp >= 6 ? 15 : exp >= 3 ? 12 : exp >= 1 ? 8 : 3;
  }

  // English proficiency scoring
  const englishPoints: Record<EnglishLevel, number> = {
    beginner: 4,
    competent: 9,
    proficient: 13,
    superior: 15,
  };
  score += englishPoints[values.englishLevel];

  const boundedScore = Math.min(100, Math.max(30, score));

  const band: EligibilityPreview['band'] =
    boundedScore >= 78
      ? 'Strong Match'
      : boundedScore >= 60
        ? 'Competitive Match'
        : 'Targeted Guidance Needed';

  const recommendedStream =
    STREAM_BY_DESTINATION_AND_CATEGORY[values.destination][values.visaCategory];

  const nextSteps = [
    'Review of occupation code or academic transcripts with a senior WWICS advisor within 24 business hours.',
    values.visaCategory === 'study-abroad'
      ? 'Shortlist 4–6 accredited institutions matching your budget and post-study work goals.'
      : 'Initiate Credential Assessment (ECA / Skills Evaluation) and language score optimization.',
    'Receive written retainer scope, fee transparency sheet, and document checklist.',
  ];

  const destCode = values.destination.slice(0, 3).toUpperCase();
  const paddedSeq = String(submissionSequence).padStart(4, '0');

  return {
    referenceId: `WWICS-${destCode}-2026-${paddedSeq}`,
    score: boundedScore,
    maxScore: 100,
    band,
    recommendedStream,
    nextSteps,
  };
}
