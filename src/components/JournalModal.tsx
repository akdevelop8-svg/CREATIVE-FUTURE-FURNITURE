import React from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResilientImage } from './ResilientImage';

export const JournalModal: React.FC = () => {
  const { lang, t, activeArticle, setActiveArticle, navigate } = useApp();

  if (!activeArticle) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={activeArticle.title[lang]}
    >
      <div className="fixed inset-0" onClick={() => setActiveArticle(null)} />
      <article className="relative z-10 w-full max-w-2xl bg-white shadow-2xl border border-[#C5C8CC] overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={() => setActiveArticle(null)}
          aria-label={t.nav.closeMenu}
          className="absolute top-4 right-4 z-20 h-9 w-9 inline-flex items-center justify-center bg-white/95 text-[#0B2D52] hover:bg-[#0B2D52] hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFE9DC]">
          <ResilientImage
            src={activeArticle.photoUrl}
            alt={activeArticle.title[lang]}
            eager
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10 space-y-5">
          <div className="flex items-center gap-2 text-xs text-[#20242B]/75">
            <span>{activeArticle.category[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime[lang]}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52] leading-tight">
            {activeArticle.title[lang]}
          </h2>

          <div className="space-y-4 text-base text-[#20242B]/85 leading-relaxed">
            {activeArticle.body[lang].map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-[#C5C8CC]/50 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#20242B]/75">{t.brand.name} · {t.brand.location}</span>
            <button
              type="button"
              onClick={() => {
                setActiveArticle(null);
                navigate('/shop', { categoryFilter: 'all' });
              }}
              className="bg-[#0B2D52] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
            >
              {t.home.viewFullCatalog}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};
