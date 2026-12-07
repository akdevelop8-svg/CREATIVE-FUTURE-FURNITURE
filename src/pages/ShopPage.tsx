import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import {
  filterAndSortProducts,
  getAvailableColorFilters,
  type PriceBucket,
  type SortOption,
} from '../utils/catalogLogic';

export const ShopPage: React.FC = () => {
  const {
    lang,
    t,
    products,
    categories,
    shopCategoryFilter,
    setShopCategoryFilter,
    shopSearchQuery,
    setShopSearchQuery,
  } = useApp();

  const [priceBucket, setPriceBucket] = useState<PriceBucket>('all');
  const [colorId, setColorId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popularity');

  const colorOptions = useMemo(() => getAvailableColorFilters(products), [products]);

  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(products, {
      searchQuery: shopSearchQuery,
      category: shopCategoryFilter,
      priceBucket,
      colorId,
      sortBy,
    });
  }, [products, shopSearchQuery, shopCategoryFilter, priceBucket, colorId, sortBy]);

  const resetAllFilters = () => {
    setShopSearchQuery('');
    setShopCategoryFilter('all');
    setPriceBucket('all');
    setColorId('all');
    setSortBy('popularity');
  };

  return (
    <div className="bg-[#F6F2EA] min-h-[80vh]">
      {/* Page Header */}
      <section className="bg-[#0B2D52] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C5C8CC]">
            {t.brand.location} · {t.brand.established}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-white">
            {t.shop.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F6F2EA]/85 max-w-2xl">
            {t.shop.subtitle}
          </p>
        </div>
      </section>

      {/* Filter & Sort Controls */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="bg-white border border-[#C5C8CC]/60 p-5 sm:p-6 space-y-5">
          {/* Category Segmented Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShopCategoryFilter('all')}
              className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                shopCategoryFilter === 'all'
                  ? 'bg-[#0B2D52] text-white'
                  : 'bg-[#F6F2EA] text-[#20242B] hover:bg-[#ECE5D8]'
              }`}
            >
              {t.shop.allCategories}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setShopCategoryFilter(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  shopCategoryFilter === cat.id
                    ? 'bg-[#0B2D52] text-white'
                    : 'bg-[#F6F2EA] text-[#20242B] hover:bg-[#ECE5D8]'
                }`}
              >
                {cat.name[lang]}
              </button>
            ))}
          </div>

          {/* Search, Price, Color, Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[#C5C8CC]/40">
            <div>
              <label htmlFor="shop-search" className="block text-xs font-medium text-[#20242B]/80 mb-1.5">
                {t.nav.search}
              </label>
              <div className="relative">
                <Search className="h-4 w-4 text-[#20242B]/55 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="shop-search"
                  type="search"
                  value={shopSearchQuery}
                  onChange={(e) => setShopSearchQuery(e.target.value)}
                  placeholder={t.shop.searchPlaceholder}
                  className="w-full border border-[#C5C8CC] bg-[#F6F2EA]/40 pl-9 pr-3 py-2.5 text-sm text-[#20242B] focus:border-[#0B2D52] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="shop-price" className="block text-xs font-medium text-[#20242B]/80 mb-1.5">
                {t.shop.priceLabel}
              </label>
              <select
                id="shop-price"
                value={priceBucket}
                onChange={(e) => setPriceBucket(e.target.value as PriceBucket)}
                className="w-full border border-[#C5C8CC] bg-white px-3 py-2.5 text-sm text-[#20242B] focus:border-[#0B2D52] focus:outline-none"
              >
                <option value="all">{t.shop.allPrices}</option>
                <option value="under-35k">{t.shop.under35k}</option>
                <option value="35k-to-75k">{t.shop.from35kTo75k}</option>
                <option value="above-75k">{t.shop.above75k}</option>
              </select>
            </div>

            <div>
              <label htmlFor="shop-color" className="block text-xs font-medium text-[#20242B]/80 mb-1.5">
                {t.shop.colorLabel}
              </label>
              <select
                id="shop-color"
                value={colorId}
                onChange={(e) => setColorId(e.target.value)}
                className="w-full border border-[#C5C8CC] bg-white px-3 py-2.5 text-sm text-[#20242B] focus:border-[#0B2D52] focus:outline-none"
              >
                <option value="all">{t.shop.allColors}</option>
                {colorOptions.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === 'am' ? c.am : c.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="shop-sort" className="block text-xs font-medium text-[#20242B]/80 mb-1.5">
                {t.shop.sortLabel}
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full border border-[#C5C8CC] bg-white px-3 py-2.5 text-sm text-[#20242B] focus:border-[#0B2D52] focus:outline-none"
              >
                <option value="popularity">{t.shop.sortPopularity}</option>
                <option value="newest">{t.shop.sortNewest}</option>
                <option value="price-asc">{t.shop.sortPriceAsc}</option>
                <option value="price-desc">{t.shop.sortPriceDesc}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-[#20242B]/75">
            <span className="font-medium tabular-nums">
              {t.shop.showingCount.replace('{count}', String(filteredProducts.length))} ·{' '}
              {t.shop.illustrativePrice}
            </span>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0B2D52] hover:text-[#C43D36]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.shop.resetFilters}</span>
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 bg-white border border-[#C5C8CC]/60 p-12 text-center">
            <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
              {t.shop.emptyTitle}
            </h2>
            <p className="mt-2 text-sm text-[#20242B]/75 max-w-md mx-auto">
              {t.shop.emptyBody}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
            >
              {t.shop.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
