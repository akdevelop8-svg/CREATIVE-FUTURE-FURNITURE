import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { FAQ_ITEMS, HERO_IMAGE_URL } from '../data/products';

export const OurStoryPage: React.FC = () => {
  const { lang, t, navigate } = useApp();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id || null);

  return (
    <div className="bg-[#F6F2EA] min-h-[80vh]">
      {/* Header */}
      <section className="bg-[#0B2D52] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <BrandLogo size="md" showTextLockup onDark />
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#FFE6A0]">
              {t.story.kicker}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight">
              {t.story.title}
            </h1>
            <p className="text-base text-[#F6F2EA]/85 leading-relaxed">{t.story.lead}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden border border-white/15 bg-[#071F3A]">
              <ResilientImage
                src={HERO_IMAGE_URL}
                alt="ጮራ Art of Glow furniture showroom in Bole"
                eager
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Facts Strip */}
      <section className="bg-white border-b border-[#C5C8CC]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="text-xs text-[#20242B]/75 uppercase tracking-wider">
              {t.story.establishedLabel}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-[#0B2D52]">
              {t.story.establishedValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#20242B]/75 uppercase tracking-wider">
              {t.story.locationLabel}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-[#0B2D52]">
              {t.story.locationValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#20242B]/75 uppercase tracking-wider">
              {t.story.focusLabel}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-[#0B2D52]">
              {t.story.focusValue}
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#C5C8CC]/60 p-8 sm:p-10 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
              01
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
              {t.story.visionTitle}
            </h2>
            <p className="text-base text-[#20242B]/80 leading-relaxed">
              {t.story.visionBody}
            </p>
          </div>

          <div className="bg-white border border-[#C5C8CC]/60 p-8 sm:p-10 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
              02
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
              {t.story.missionTitle}
            </h2>
            <p className="text-base text-[#20242B]/80 leading-relaxed">
              {t.story.missionBody}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-14">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52] mb-8">
            {t.story.valuesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.story.values.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white border border-[#C5C8CC]/60 p-7 space-y-2.5"
              >
                <span className="text-xs font-semibold text-[#C43D36] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#0B2D52]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#20242B]/80 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-16 bg-white border border-[#C5C8CC]/60 p-6 sm:p-10">
          <h2 className="font-display text-3xl font-semibold text-[#0B2D52] mb-6">
            {t.story.faqTitle}
          </h2>
          <div className="divide-y divide-[#C5C8CC]/50">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left py-1 text-base font-semibold text-[#0B2D52] hover:text-[#C43D36] transition-colors"
                  >
                    <span>{faq.question[lang]}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#C43D36]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#20242B]/80 leading-relaxed max-w-3xl">
                      {faq.answer[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-[#C5C8CC]/50 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('/shop', { categoryFilter: 'all' })}
              className="bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
            >
              {t.hero.ctaPrimary}
            </button>
            <button
              type="button"
              onClick={() => navigate('/custom-design')}
              className="border border-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B2D52] hover:bg-[#0B2D52] hover:text-white transition-colors"
            >
              {t.home.customCta}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
