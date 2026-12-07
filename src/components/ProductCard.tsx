import React from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../types/furniture';
import { formatETB } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    lang,
    t,
    categories,
    wishlist,
    toggleWishlist,
    addToCart,
    setQuickViewProduct,
    navigate,
  } = useApp();

  const isSaved = wishlist.includes(product.id);
  const categoryObj = categories.find((c) => c.id === product.category);
  const categoryLabel = categoryObj ? categoryObj.name[lang] : product.category;
  const primaryColor = product.colors[0];

  return (
    <article className="group flex flex-col bg-white border border-[#C5C8CC]/55 transition-all duration-300 hover:-translate-y-1 hover:border-[#0B2D52]/35 hover:shadow-[0_14px_32px_rgba(11,45,82,0.08)]">
      {/* Large, clean 4:3 photograph */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9DC]">
        <button
          type="button"
          onClick={() => navigate(`/product/${product.slug}`)}
          className="block h-full w-full text-left focus-visible:outline-none"
          aria-label={product.name[lang]}
        >
          <ProductVisual
            visualKey={product.visualKey}
            photoUrl={product.photoUrl}
            alt={product.name[lang]}
            accentHex={primaryColor?.hex}
            className="h-full w-full"
          />
        </button>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            isSaved
              ? `${t.shop.removeFromWishlist}: ${product.name[lang]}`
              : `${t.shop.addToWishlist}: ${product.name[lang]}`
          }
          className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center shadow-sm transition-colors ${
            isSaved
              ? 'bg-[#C43D36] text-white'
              : 'bg-white/95 text-[#0B2D52] hover:bg-[#0B2D52] hover:text-white'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Subtle Offer / Featured marker */}
        {(product.onSale || product.featured) && (
          <span
            className={`absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase ${
              product.onSale
                ? 'bg-[#C43D36] text-white'
                : 'bg-[#0B2D52] text-white'
            }`}
          >
            {product.onSale ? t.shop.saleLabel : t.shop.featuredLabel}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs text-[#20242B]/70 mb-1 sm:mb-1.5">
            <span className="truncate font-medium">{categoryLabel}</span>
            <span className="hidden sm:inline tabular-nums shrink-0 text-[#20242B]/65">
              {product.dimensions.split('(')[0].trim()}
            </span>
          </div>

          <h3 className="font-display text-base sm:text-xl font-semibold text-[#0B2D52] leading-snug line-clamp-2 min-h-[2.6em]">
            <button
              type="button"
              onClick={() => navigate(`/product/${product.slug}`)}
              className="text-left hover:text-[#C43D36] transition-colors"
            >
              {product.name[lang]}
            </button>
          </h3>

          <div className="mt-1.5 sm:mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-sm sm:text-base font-bold text-[#20242B] tabular-nums">
              {formatETB(product.priceETB, lang)}
            </span>
            {product.compareAtPriceETB && product.compareAtPriceETB > product.priceETB && (
              <span className="text-[11px] sm:text-xs text-[#20242B]/60 line-through tabular-nums">
                {formatETB(product.compareAtPriceETB, lang)}
              </span>
            )}
          </div>

          {/* Swatch indicators */}
          <div className="mt-2 sm:mt-3 flex items-center gap-1.5">
            {product.colors.map((color) => (
              <span
                key={color.id}
                title={color.name[lang]}
                className="h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full border border-[#20242B]/25"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-3 pt-3 sm:mt-4 sm:pt-4 border-t border-[#C5C8CC]/40 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => addToCart(product.id, primaryColor?.id, 1, true)}
            aria-label={`${t.shop.addToCart}: ${product.name[lang]}`}
            className="flex-1 h-9 sm:h-10 inline-flex items-center justify-center gap-1.5 bg-[#0B2D52] px-2 sm:px-3 text-[11px] sm:text-xs font-semibold text-white transition-colors hover:bg-[#C43D36] whitespace-nowrap"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">{lang === 'am' ? 'ጨምር' : 'Add'}</span>
            <span className="hidden sm:inline">{t.shop.addToCart}</span>
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`${t.shop.quickView}: ${product.name[lang]}`}
            className="h-9 w-9 sm:h-10 sm:w-auto sm:px-3 inline-flex items-center justify-center border border-[#C5C8CC] bg-[#F6F2EA] text-xs font-medium text-[#0B2D52] transition-colors hover:border-[#0B2D52] hover:bg-white shrink-0 whitespace-nowrap"
          >
            <Eye className="h-3.5 w-3.5 shrink-0" />
            <span className="sr-only md:not-sr-only md:ml-1.5">{t.shop.quickView}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
