import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { filterAndSortProducts } from '../utils/catalogLogic';
import { formatETB } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

export const SearchModal: React.FC = () => {
  const { lang, t, products, categories, isSearchOpen, setIsSearchOpen, navigate } = useApp();
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    return filterAndSortProducts(products, {
      searchQuery: query,
      category: 'all',
      priceBucket: 'all',
      colorId: 'all',
      sortBy: 'popularity',
    }).slice(0, 6);
  }, [products, query]);

  if (!isSearchOpen) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate('/shop', { categoryFilter: 'all', searchQuery: query.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.search}
    >
      <div className="fixed inset-0" onClick={() => setIsSearchOpen(false)} />
      <div className="relative z-10 w-full max-w-2xl bg-white shadow-2xl border border-[#C5C8CC]/70 overflow-hidden">
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center gap-3 border-b border-[#C5C8CC]/60 px-5 py-4"
        >
          <Search className="h-5 w-5 text-[#0B2D52] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.shop.searchPlaceholder}
            aria-label={t.nav.search}
            className="w-full text-base text-[#20242B] placeholder:text-[#20242B]/55 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label={t.nav.closeMenu}
            className="h-9 w-9 inline-flex items-center justify-center text-[#20242B]/75 hover:text-[#0B2D52]"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-5">
          {/* Quick Category Shortcuts */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  navigate('/shop', { categoryFilter: cat.id, searchQuery: '' });
                }}
                className="px-3 py-1.5 text-xs font-medium bg-[#F6F2EA] text-[#0B2D52] border border-[#C5C8CC]/60 hover:bg-[#0B2D52] hover:text-white transition-colors"
              >
                {cat.name[lang]}
              </button>
            ))}
          </div>

          {matches.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-xl text-[#0B2D52]">{t.shop.emptyTitle}</p>
              <p className="mt-1 text-sm text-[#20242B]/75">{t.shop.emptyBody}</p>
            </div>
          ) : (
            <ul className="divide-y divide-[#C5C8CC]/40">
              {matches.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate(`/product/${product.slug}`);
                    }}
                    className="w-full py-3 flex items-center gap-4 text-left hover:bg-[#F6F2EA]/60 px-2 transition-colors"
                  >
                    <div className="h-14 w-18 shrink-0 bg-[#EFE9DC] overflow-hidden">
                      <ProductVisual
                        visualKey={product.visualKey}
                        photoUrl={product.photoUrl}
                        alt={product.name[lang]}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#0B2D52] truncate">
                        {product.name[lang]}
                      </p>
                      <p className="text-xs text-[#20242B]/75 truncate mt-0.5">
                        {product.material[lang]}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#20242B] tabular-nums shrink-0">
                      {formatETB(product.priceETB, lang)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#0B2D52] shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {query.trim().length > 0 && (
            <div className="pt-2 border-t border-[#C5C8CC]/45 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  navigate('/shop', { categoryFilter: 'all', searchQuery: query.trim() });
                }}
                className="inline-flex items-center gap-2 bg-[#0B2D52] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
              >
                <span>{t.product.searchViewAll}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
