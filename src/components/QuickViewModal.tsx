import React, { useEffect, useState } from 'react';
import { Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatETB } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

export const QuickViewModal: React.FC = () => {
  const {
    lang,
    t,
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    wishlist,
    toggleWishlist,
    navigate,
  } = useApp();

  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColorId(quickViewProduct.colors[0]?.id || 'default');
      setQuantity(1);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const isSaved = wishlist.includes(quickViewProduct.id);
  const selectedColor =
    quickViewProduct.colors.find((c) => c.id === selectedColorId) ||
    quickViewProduct.colors[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={quickViewProduct.name[lang]}
    >
      <div className="fixed inset-0" onClick={() => setQuickViewProduct(null)} />
      <div className="relative z-10 w-full max-w-3xl bg-white shadow-2xl border border-[#C5C8CC]/60 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label={t.nav.closeMenu}
          className="absolute top-4 right-4 z-20 h-9 w-9 inline-flex items-center justify-center bg-white/95 text-[#0B2D52] hover:bg-[#0B2D52] hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-[#EFE9DC]">
            <ProductVisual
              visualKey={quickViewProduct.visualKey}
              photoUrl={quickViewProduct.photoUrl}
              alt={quickViewProduct.name[lang]}
              accentHex={selectedColor?.hex}
              className="h-full w-full"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2D52] pr-8">
                {quickViewProduct.name[lang]}
              </h2>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-lg font-bold text-[#20242B] tabular-nums">
                  {formatETB(quickViewProduct.priceETB, lang)}
                </span>
                {quickViewProduct.compareAtPriceETB &&
                  quickViewProduct.compareAtPriceETB > quickViewProduct.priceETB && (
                    <span className="text-sm text-[#20242B]/65 line-through tabular-nums">
                      {formatETB(quickViewProduct.compareAtPriceETB, lang)}
                    </span>
                  )}
              </div>

              <p className="mt-4 text-sm text-[#20242B]/80 leading-relaxed">
                {quickViewProduct.description[lang]}
              </p>

              <dl className="mt-5 space-y-2 border-y border-[#C5C8CC]/45 py-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#20242B]/75">{t.product.materialLabel}</dt>
                  <dd className="font-medium text-[#20242B] text-right">
                    {quickViewProduct.material[lang]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#20242B]/75">{t.product.dimensionsLabel}</dt>
                  <dd className="font-medium text-[#20242B] tabular-nums text-right">
                    {quickViewProduct.dimensions}
                  </dd>
                </div>
              </dl>

              {/* Color Swatches */}
              <div className="mt-4">
                <span className="block text-xs font-medium text-[#20242B]/75 mb-2">
                  {t.product.colorOptionLabel}:{' '}
                  <strong className="text-[#0B2D52]">{selectedColor?.name[lang]}</strong>
                </span>
                <div className="flex items-center gap-2">
                  {quickViewProduct.colors.map((color) => (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColorId(color.id)}
                      aria-label={color.name[lang]}
                      className={`h-7 w-7 rounded-full border-2 transition-transform ${
                        selectedColorId === color.id
                          ? 'border-[#C43D36] scale-110'
                          : 'border-[#C5C8CC]'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#C5C8CC]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label={t.cart.qtyDecrease}
                    className="h-10 w-10 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label={t.cart.qtyIncrease}
                    className="h-10 w-10 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct.id, selectedColorId, quantity, true);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 h-10 inline-flex items-center justify-center gap-2 bg-[#0B2D52] px-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t.product.addToCart}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label={t.product.addToWishlist}
                  className={`h-10 w-10 inline-flex items-center justify-center border transition-colors ${
                    isSaved
                      ? 'border-[#C43D36] bg-[#C43D36] text-white'
                      : 'border-[#C5C8CC] text-[#0B2D52] hover:border-[#0B2D52]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const slug = quickViewProduct.slug;
                  setQuickViewProduct(null);
                  navigate(`/product/${slug}`);
                }}
                className="w-full py-2.5 text-xs font-semibold text-[#0B2D52] border border-[#C5C8CC] hover:border-[#0B2D52] transition-colors"
              >
                {t.product.viewDetails}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
