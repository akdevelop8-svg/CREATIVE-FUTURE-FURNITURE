import type { CategoryId, Product } from '../types/furniture';

export type PriceBucket = 'all' | 'under-35k' | '35k-to-75k' | 'above-75k';
export type SortOption = 'popularity' | 'newest' | 'price-asc' | 'price-desc';

export interface CatalogFilters {
  searchQuery: string;
  category: CategoryId | 'all';
  priceBucket: PriceBucket;
  colorId: string | 'all';
  sortBy: SortOption;
}

export function matchesPriceBucket(priceETB: number, bucket: PriceBucket): boolean {
  switch (bucket) {
    case 'under-35k':
      return priceETB < 35000;
    case '35k-to-75k':
      return priceETB >= 35000 && priceETB <= 75000;
    case 'above-75k':
      return priceETB > 75000;
    case 'all':
    default:
      return true;
  }
}

export function filterAndSortProducts(products: Product[], filters: CatalogFilters): Product[] {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }

    if (!matchesPriceBucket(product.priceETB, filters.priceBucket)) {
      return false;
    }

    if (filters.colorId !== 'all') {
      const hasColor = product.colors.some((c) => c.id === filters.colorId);
      if (!hasColor) return false;
    }

    if (normalizedQuery.length > 0) {
      const haystack = [
        product.name.en,
        product.name.am,
        product.description.en,
        product.description.am,
        product.material.en,
        product.material.am,
        product.category,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case 'price-asc':
        return a.priceETB - b.priceETB;
      case 'price-desc':
        return b.priceETB - a.priceETB;
      case 'newest':
        return b.createdAtOrder - a.createdAtOrder;
      case 'popularity':
      default:
        return b.popularityScore - a.popularityScore;
    }
  });
}

export function getRelatedProducts(products: Product[], current: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== current.id && p.category === current.category,
  );
  const others = products.filter(
    (p) => p.id !== current.id && p.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAvailableColorFilters(products: Product[]) {
  const map = new Map<string, { id: string; en: string; am: string; hex: string }>();
  for (const product of products) {
    for (const color of product.colors) {
      if (!map.has(color.id)) {
        map.set(color.id, {
          id: color.id,
          en: color.name.en,
          am: color.name.am,
          hex: color.hex,
        });
      }
    }
  }
  return Array.from(map.values());
}
