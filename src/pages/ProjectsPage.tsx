import React, { useState } from 'react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { PROJECT_CONCEPTS } from '../data/products';

type ConceptFilter = 'all' | 'living' | 'bedroom' | 'kitchen' | 'office';

export const ProjectsPage: React.FC = () => {
  const { lang, t, navigate } = useApp();
  const [filter, setFilter] = useState<ConceptFilter>('all');

  const visibleConcepts =
    filter === 'all'
      ? PROJECT_CONCEPTS
      : PROJECT_CONCEPTS.filter((c) => c.category === filter);

  const filterTabs: { id: ConceptFilter; label: string }[] = [
    { id: 'all', label: t.projects.filterAll },
    { id: 'living', label: t.projects.filterLiving },
    { id: 'bedroom', label: t.projects.filterBedroom },
    { id: 'kitchen', label: t.projects.filterKitchen },
    { id: 'office', label: t.projects.filterOffice },
  ];

  return (
    <div className="bg-[#F6F2EA] min-h-[80vh]">
      <section className="bg-[#0B2D52] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C5C8CC]">
            {t.projects.kicker}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-white">
            {t.projects.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F6F2EA]/80 max-w-2xl">
            {t.projects.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Concept Notice */}
        <div className="bg-white border border-[#C5C8CC]/70 px-5 py-4 text-xs sm:text-sm text-[#20242B]/80">
          {t.projects.disclaimer}
        </div>

        {/* Before & After Comparison */}
        <div className="bg-white border border-[#C5C8CC]/60 p-6 sm:p-10 space-y-5">
          <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
            {t.projects.sliderTitle}
          </h2>
          <BeforeAfterSlider
            beforeLabel={t.projects.beforeLabel}
            afterLabel={t.projects.afterLabel}
            hintText={t.projects.sliderHint}
          />
        </div>

        {/* Filterable Concept Gallery */}
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  filter === tab.id
                    ? 'bg-[#0B2D52] text-white'
                    : 'bg-white border border-[#C5C8CC]/60 text-[#20242B] hover:border-[#0B2D52]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleConcepts.map((concept) => (
              <article
                key={concept.id}
                className="bg-white border border-[#C5C8CC]/60 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE9DC]">
                  <ResilientImage
                    src={concept.photoUrl}
                    alt={concept.title[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#20242B]/75">
                      <span>{concept.locationNote[lang]}</span>
                      <span className="tabular-nums">{concept.dimensionsNote}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0B2D52]">
                      {concept.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-[#20242B]/80 leading-relaxed">
                      {concept.conceptNote[lang]}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#C5C8CC]/40">
                    <button
                      type="button"
                      onClick={() => navigate('/custom-design')}
                      className="text-xs font-semibold uppercase tracking-wider text-[#C43D36] hover:text-[#0B2D52]"
                    >
                      {t.home.customCta} →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
