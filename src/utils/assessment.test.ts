import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateEligibilityPreview,
  getNextSlideIndex,
  validateAssessmentForm,
  type AssessmentFormValues,
} from './assessment';

const validSkilledProfile: AssessmentFormValues = {
  fullName: 'Ananya Sharma',
  email: 'ananya.sharma@example.com',
  phone: '+91 98150 44210',
  destination: 'canada',
  visaCategory: 'skilled-immigration',
  age: 29,
  education: 'masters',
  experienceYears: 6,
  englishLevel: 'superior',
  notes: 'Software Engineering Lead targeting Express Entry.',
};

test('getNextSlideIndex wraps cleanly in both directions', () => {
  assert.equal(getNextSlideIndex(0, 3, 'next'), 1);
  assert.equal(getNextSlideIndex(2, 3, 'next'), 0);
  assert.equal(getNextSlideIndex(0, 3, 'prev'), 2);
  assert.equal(getNextSlideIndex(1, 3, 'prev'), 0);
  assert.equal(getNextSlideIndex(0, 0, 'next'), 0);
});

test('validateAssessmentForm rejects empty required fields without silent fallbacks', () => {
  const result = validateAssessmentForm({
    fullName: '   ',
    email: '',
    phone: '',
    destination: 'canada',
    visaCategory: 'skilled-immigration',
    age: '',
    education: 'bachelors',
    experienceYears: '',
    englishLevel: 'proficient',
    notes: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.age);
  assert.ok(result.errors.experienceYears);
});

test('validateAssessmentForm rejects malformed email, short phone, and out-of-range age', () => {
  const result = validateAssessmentForm({
    ...validSkilledProfile,
    email: 'invalid-email',
    phone: '12345',
    age: 14,
    experienceYears: -1,
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.age);
  assert.ok(result.errors.experienceYears);
});

test('validateAssessmentForm accepts a complete valid submission', () => {
  const result = validateAssessmentForm(validSkilledProfile);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('calculateEligibilityPreview produces deterministic Strong Match for top skilled profile', () => {
  const preview = calculateEligibilityPreview(validSkilledProfile, 7);
  assert.equal(preview.referenceId, 'WWICS-CAN-2026-0007');
  assert.equal(preview.band, 'Strong Match');
  assert.ok(preview.score >= 90 && preview.score <= 100);
  assert.match(preview.recommendedStream, /Express Entry/);
  assert.equal(preview.nextSteps.length, 3);
});

test('calculateEligibilityPreview adapts appropriately for study abroad and lower profiles', () => {
  const studentPreview = calculateEligibilityPreview(
    {
      ...validSkilledProfile,
      destination: 'uk',
      visaCategory: 'study-abroad',
      age: 21,
      education: 'high-school',
      experienceYears: 0,
      englishLevel: 'beginner',
    },
    2
  );

  assert.equal(studentPreview.referenceId, 'WWICS-UK-2026-0002');
  assert.match(studentPreview.recommendedStream, /UK Student Route/);
  assert.equal(studentPreview.band, 'Competitive Match');
});
