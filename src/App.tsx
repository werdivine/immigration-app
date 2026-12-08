/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  VISA_CATEGORIES,
  type DestinationId,
  type MediaRelease,
  type VisaCategoryId,
  type VisaCategoryItem,
} from './data/wwicsData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DestinationsBand } from './components/DestinationsBand';
import { WelcomeOverview } from './components/WelcomeOverview';
import { VisaCategoriesSection } from './components/VisaCategoriesSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { PartnersAndMediaSection } from './components/PartnersAndMediaSection';
import { Footer } from './components/Footer';
import {
  AssessmentModal,
  type SubmittedAssessmentRecord,
} from './components/AssessmentModal';
import {
  CategoryDetailModal,
  LegalDocModal,
  MediaArticleModal,
} from './components/DetailModals';

export default function App() {
  const [assessmentOpen, setAssessmentOpen] = useState(false);
  const [assessmentDest, setAssessmentDest] = useState<DestinationId>('canada');
  const [assessmentCategory, setAssessmentCategory] = useState<VisaCategoryId>(
    'skilled-immigration'
  );
  const [submissions, setSubmissions] = useState<SubmittedAssessmentRecord[]>(
    []
  );
  const [activeCategoryModal, setActiveCategoryModal] =
    useState<VisaCategoryItem | null>(null);
  const [activeArticleModal, setActiveArticleModal] =
    useState<MediaRelease | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<
    'privacy' | 'disclaimer' | 'terms' | null
  >(null);

  const openAssessment = (opts?: {
    destination?: DestinationId;
    visaCategory?: VisaCategoryId;
  }) => {
    setAssessmentDest(opts?.destination ?? 'canada');
    setAssessmentCategory(opts?.visaCategory ?? 'skilled-immigration');
    setActiveCategoryModal(null);
    setAssessmentOpen(true);
  };

  const openCategoryById = (categoryId: VisaCategoryId) => {
    const found = VISA_CATEGORIES.find((c) => c.id === categoryId) ?? null;
    setActiveCategoryModal(found);
  };

  const anyModalOpen =
    assessmentOpen ||
    activeCategoryModal !== null ||
    activeArticleModal !== null ||
    activeLegalDoc !== null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        onOpenAssessment={openAssessment}
        onSelectCategory={openCategoryById}
        submittedCount={submissions.length}
      />

      <main className="flex-1">
        <HeroSection
          onOpenAssessment={openAssessment}
          pausedByModal={anyModalOpen}
        />

        <DestinationsBand
          onSelectDestination={(destination) => openAssessment({ destination })}
        />

        <WelcomeOverview onOpenAssessment={openAssessment} />

        <VisaCategoriesSection
          onViewCategory={(cat) => setActiveCategoryModal(cat)}
          onOpenAssessment={openAssessment}
        />

        <WhatWeDoSection />

        <PartnersAndMediaSection
          onSelectArticle={(article) => setActiveArticleModal(article)}
        />
      </main>

      <Footer
        onOpenAssessment={openAssessment}
        onSelectCategory={openCategoryById}
        onOpenLegal={(docKey) => setActiveLegalDoc(docKey)}
      />

      <AssessmentModal
        isOpen={assessmentOpen}
        initialDestination={assessmentDest}
        initialCategory={assessmentCategory}
        submissions={submissions}
        onClose={() => setAssessmentOpen(false)}
        onSubmitted={(record) =>
          setSubmissions((prev) => [record, ...prev])
        }
      />

      <CategoryDetailModal
        category={activeCategoryModal}
        onClose={() => setActiveCategoryModal(null)}
        onStartAssessment={({ destination, visaCategory }) =>
          openAssessment({ destination, visaCategory })
        }
      />

      <MediaArticleModal
        article={activeArticleModal}
        onClose={() => setActiveArticleModal(null)}
        onOpenAssessment={() => openAssessment()}
      />

      <LegalDocModal
        docKey={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
