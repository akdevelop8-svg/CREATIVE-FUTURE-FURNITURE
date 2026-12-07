import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Layers, Sparkles } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import {
  HERO_IMAGE_URL,
  JOURNAL_ARTICLES,
  PROJECT_CONCEPTS,
  SAMPLE_REVIEWS,
} from '../data/products';
import { validateEmail } from '../utils/cartLogic';

export const HomePage: React.FC = () => {
  const { lang, t, products, categories, navigate, setActiveArticle } = useApp();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState<'idle' | 'error' | 'success'>('idle');

  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(newsletterEmail)) {
      setNewsletterState('error');
      return;
    }
    setNewsletterState('success');
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#F6F2EA]">
      {/* 1. HERO SECTION: Inspired by Deep Navy + Warm Cream Architectural Showroom */}
      <section className="relative bg-[#0B2D52] text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C5C8CC]">
                {t.hero.eyebrow}
              </p>
              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                {t.hero.headline}
              </h1>
              <p className="text-base sm:text-lg text-[#F6F2EA]/85 leading-relaxed max-w-lg">
                {t.hero.subheading}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/shop', { categoryFilter: 'all' })}
                  className="inline-flex items-center gap-2 bg-[#C43D36] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/our-story')}
                  className="inline-flex items-center gap-2 border border-[#C5C8CC]/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-[#0B2D52] transition-colors"
                >
                  <span>{t.hero.ctaSecondary}</span>
                </button>
              </div>
            </div>

            {/* Hero Living Room Photography */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#071F3A] shadow-2xl">
                <ResilientImage
                  src={HERO_IMAGE_URL}
                  alt="Creative Future Furniture luxury living room showcase"
                  eager
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071F3A]/45 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/90">
                  <span className="bg-[#0B2D52]/85 px-3 py-1.5 backdrop-blur-xs">
                    {t.brand.location}
                  </span>
                  <span className="bg-[#0B2D52]/85 px-3 py-1.5 backdrop-blur-xs">
                    {t.brand.established}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section className="bg-white border-b border-[#C5C8CC]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
                {t.brand.established} · {t.brand.location}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52] leading-tight">
                {t.home.introTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-lg text-[#20242B]/85 leading-relaxed">
                {t.home.introBody}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#C5C8CC]/45 text-xs">
                <div className="pt-2">
                  <span className="block text-[#20242B]/75">{t.story.establishedLabel}</span>
                  <strong className="mt-1 block text-sm font-semibold text-[#0B2D52]">
                    {t.brand.established}
                  </strong>
                </div>
                <div className="pt-2">
                  <span className="block text-[#20242B]/75">{t.story.locationLabel}</span>
                  <strong className="mt-1 block text-sm font-semibold text-[#0B2D52]">
                    {t.brand.location}
                  </strong>
                </div>
                <div className="pt-2">
                  <span className="block text-[#20242B]/75">{t.story.focusLabel}</span>
                  <strong className="mt-1 block text-sm font-semibold text-[#0B2D52]">
                    {t.story.focusValue}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
              {t.home.categoriesKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52]">
              {t.home.categoriesTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/categories')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B2D52] hover:text-[#C43D36] transition-colors"
          >
            <span>{t.home.viewAllCategories}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate('/shop', { categoryFilter: cat.id })}
                className="group text-left bg-white border border-[#C5C8CC]/55 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#0B2D52]/35 hover:shadow-[0_14px_30px_rgba(11,45,82,0.08)] flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9DC]">
                  <ProductVisual
                    visualKey={cat.visualKey}
                    photoUrl={cat.photoUrl}
                    alt={cat.name[lang]}
                    className="h-full w-full"
                  />
                </div>
                <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
                    <h3 className="font-display text-lg sm:text-2xl font-semibold text-[#0B2D52] group-hover:text-[#C43D36] transition-colors leading-snug">
                      {cat.name[lang]}
                    </h3>
                    <span className="text-[11px] sm:text-xs text-[#20242B]/70 tabular-nums shrink-0">
                      {lang === 'en' && count === 1
                        ? '1 piece'
                        : t.categories.piecesAvailable.replace('{count}', String(count))}
                    </span>
                  </div>
                  <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs text-[#20242B]/75 line-clamp-2">
                    {cat.subtitle[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="bg-white border-y border-[#C5C8CC]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
                {t.home.featuredKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52]">
                {t.home.featuredTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/shop', { categoryFilter: 'all' })}
              className="inline-flex items-center gap-2 bg-[#0B2D52] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
            >
              <span>{t.home.viewFullCatalog}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SPECIAL COLLECTION BANNER & CUSTOM DESIGN */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Special Collection Banner */}
          <div className="lg:col-span-7 bg-[#0B2D52] text-white p-8 sm:p-12 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5C8CC]">
                <Layers className="h-4 w-4 text-[#C43D36]" />
                <span>{t.home.bannerKicker}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-white">
                {t.home.bannerTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#F6F2EA]/85 leading-relaxed max-w-xl">
                {t.home.bannerBody}
              </p>
            </div>
            <div className="pt-8">
              <button
                type="button"
                onClick={() => navigate('/shop', { categoryFilter: 'dining-room' })}
                className="inline-flex items-center gap-2 bg-[#C43D36] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors"
              >
                <span>{t.home.bannerCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Custom Furniture Consultation */}
          <div className="lg:col-span-5 bg-white border border-[#C5C8CC]/60 p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
                <Compass className="h-4 w-4" />
                <span>{t.home.customKicker}</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#0B2D52] leading-tight">
                {t.home.customTitle}
              </h2>
              <p className="text-sm text-[#20242B]/80 leading-relaxed">
                {t.home.customBody}
              </p>
            </div>
            <div className="pt-8">
              <button
                type="button"
                onClick={() => navigate('/custom-design')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#0B2D52] bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B2D52] hover:bg-[#0B2D52] hover:text-white transition-colors"
              >
                <span>{t.home.customCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DESIGN CONCEPT GALLERY + BEFORE/AFTER PREVIEW */}
      <section className="bg-white border-y border-[#C5C8CC]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
                {t.home.conceptsKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52]">
                {t.home.conceptsTitle}
              </h2>
              <p className="mt-1.5 text-xs text-[#20242B]/75">{t.home.conceptsNote}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B2D52] hover:text-[#C43D36]"
            >
              <span>{t.home.exploreProjects}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECT_CONCEPTS.slice(0, 3).map((concept) => (
              <div
                key={concept.id}
                className="border border-[#C5C8CC]/50 bg-[#F6F2EA]/50 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9DC]">
                  <ResilientImage
                    src={concept.photoUrl}
                    alt={concept.title[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <p className="text-xs text-[#20242B]/75">{concept.locationNote[lang]}</p>
                  <h3 className="font-display text-xl font-semibold text-[#0B2D52]">
                    {concept.title[lang]}
                  </h3>
                  <p className="text-xs text-[#20242B]/80 leading-relaxed">
                    {concept.conceptNote[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <h3 className="font-display text-2xl font-semibold text-[#0B2D52] mb-4">
              {t.projects.sliderTitle}
            </h3>
            <BeforeAfterSlider
              beforeLabel={t.projects.beforeLabel}
              afterLabel={t.projects.afterLabel}
              hintText={t.projects.sliderHint}
            />
          </div>
        </div>
      </section>

      {/* 7. SAMPLE FEEDBACK PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
            {t.home.reviewsKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52]">
            {t.home.reviewsTitle}
          </h2>
          <p className="mt-1.5 text-xs text-[#20242B]/75">{t.home.reviewsDisclaimer}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="bg-white border border-[#C5C8CC]/55 p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <p className="text-sm text-[#20242B]/85 leading-relaxed">
                “{review.quote[lang]}”
              </p>
              <footer className="border-t border-[#C5C8CC]/40 pt-4 text-xs">
                <p className="font-semibold text-[#0B2D52]">{review.author}</p>
                <p className="text-[#20242B]/75 mt-0.5">{review.context[lang]}</p>
                <p className="text-[#C43D36] font-medium mt-1">{review.piece[lang]}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 8. DESIGN JOURNAL */}
      <section className="bg-white border-y border-[#C5C8CC]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
              {t.home.journalKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52]">
              {t.home.journalTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex flex-col border border-[#C5C8CC]/55 bg-[#F6F2EA]/40 overflow-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9DC]">
                  <ResilientImage
                    src={article.photoUrl}
                    alt={article.title[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#20242B]/75 mb-2">
                      <span>{article.category[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime[lang]}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B2D52] leading-snug">
                      {article.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#20242B]/75 leading-relaxed">
                      {article.excerpt[lang]}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#C5C8CC]/40">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B2D52] hover:text-[#C43D36] transition-colors"
                    >
                      <span>{t.home.readArticle}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER FORM */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-[#0B2D52] text-white p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C5C8CC]">
              <Sparkles className="h-3.5 w-3.5 text-[#C43D36]" />
              <span>{t.brand.location}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              {t.home.newsletterTitle}
            </h2>
            <p className="text-sm text-[#F6F2EA]/80 leading-relaxed">
              {t.home.newsletterBody}
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  {t.home.newsletterPlaceholder}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterState !== 'idle') setNewsletterState('idle');
                  }}
                  placeholder={t.home.newsletterPlaceholder}
                  className="flex-1 bg-white px-4 py-3.5 text-sm text-[#20242B] placeholder:text-[#20242B]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#C43D36] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors whitespace-nowrap"
                >
                  {t.home.newsletterButton}
                </button>
              </div>
              {newsletterState === 'error' && (
                <p className="text-xs text-[#F6B8B5]">{t.home.newsletterInvalid}</p>
              )}
              {newsletterState === 'success' && (
                <p className="inline-flex items-center gap-2 text-xs text-[#F6F2EA]">
                  <CheckCircle2 className="h-4 w-4 text-[#C43D36]" />
                  <span>{t.home.newsletterSuccess}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
