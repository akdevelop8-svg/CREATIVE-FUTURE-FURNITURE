import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProductVisual } from '../components/ProductVisual';
import { useApp } from '../context/AppContext';

export const CategoriesPage: React.FC = () => {
  const { lang, t, categories, products, navigate } = useApp();

  return (
    <div className="bg-[#F6F2EA] min-h-[80vh]">
      <section className="bg-[#0B2D52] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C5C8CC]">
            {t.home.categoriesKicker}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-white">
            {t.categories.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F6F2EA]/80 max-w-2xl">
            {t.categories.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate('/shop', { categoryFilter: cat.id })}
                className="group text-left bg-white border border-[#C5C8CC]/60 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#0B2D52]/35 hover:shadow-[0_14px_30px_rgba(11,45,82,0.08)] flex flex-col"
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
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
                      <h2 className="font-display text-lg sm:text-2xl font-semibold text-[#0B2D52] group-hover:text-[#C43D36] transition-colors leading-snug">
                        {cat.name[lang]}
                      </h2>
                      <span className="text-[11px] sm:text-xs font-medium text-[#20242B]/70 tabular-nums shrink-0">
                        {lang === 'en' && count === 1
                          ? '1 piece'
                          : t.categories.piecesAvailable.replace('{count}', String(count))}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] sm:text-xs text-[#20242B]/75 leading-relaxed line-clamp-2">
                      {cat.subtitle[lang]}
                    </p>
                  </div>

                  <div className="mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-[#C5C8CC]/40 flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0B2D52] group-hover:text-[#C43D36]">
                    <span>{t.categories.browsePieces}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
