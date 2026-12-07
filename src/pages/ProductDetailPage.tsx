import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useApp } from '../context/AppContext';
import { getRelatedProducts } from '../utils/catalogLogic';
import { formatETB } from '../utils/formatters';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const {
    lang,
    t,
    products,
    categories,
    addToCart,
    wishlist,
    toggleWishlist,
    navigate,
  } = useApp();

  const product = useMemo(
    () => products.find((p) => p.slug === slug),
    [products, slug],
  );

  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [galleryTab, setGalleryTab] = useState<'studio' | 'spec'>('studio');

  useEffect(() => {
    if (product) {
      setSelectedColorId(product.colors[0]?.id || 'default');
      setQuantity(1);
      setGalleryTab('studio');
    }
  }, [product]);

  if (!product) {
    return (
      <div className="bg-[#F6F2EA] min-h-[75vh] py-16 px-4">
        <div className="mx-auto max-w-xl bg-white border border-[#C5C8CC]/60 p-10 text-center space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52]">
            {t.product.notFoundTitle}
          </h1>
          <p className="text-sm text-[#20242B]/75 leading-relaxed">
            {t.product.notFoundBody}
          </p>
          <button
            type="button"
            onClick={() => navigate('/shop', { categoryFilter: 'all' })}
            className="inline-flex items-center gap-2 bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.product.backToShop}</span>
          </button>
        </div>
      </div>
    );
  }

  const isSaved = wishlist.includes(product.id);
  const categoryObj = categories.find((c) => c.id === product.category);
  const selectedColor =
    product.colors.find((c) => c.id === selectedColorId) || product.colors[0];
  const related = getRelatedProducts(products, product, 4);

  return (
    <div className="bg-[#F6F2EA] min-h-[80vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B2D52] hover:text-[#C43D36] mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.product.backToShop}</span>
        </button>

        {/* Contiguous PDP Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-white border border-[#C5C8CC]/60 p-6 sm:p-10">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE9DC] border border-[#C5C8CC]/40">
              <ProductVisual
                visualKey={product.visualKey}
                photoUrl={product.photoUrl}
                alt={product.name[lang]}
                accentHex={selectedColor?.hex}
                mode={galleryTab}
                dimensions={product.dimensions}
                material={product.material[lang]}
                className="h-full w-full"
              />
            </div>

            {/* Gallery View Switcher Thumbnails */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setGalleryTab('studio')}
                className={`p-3 text-left border transition-colors ${
                  galleryTab === 'studio'
                    ? 'border-[#0B2D52] bg-[#F6F2EA]'
                    : 'border-[#C5C8CC]/60 bg-white hover:border-[#0B2D52]'
                }`}
              >
                <span className="block text-xs font-semibold text-[#0B2D52]">
                  {t.product.galleryMain}
                </span>
                <span className="block text-[11px] text-[#20242B]/75 mt-0.5">
                  {product.name[lang]}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setGalleryTab('spec')}
                className={`p-3 text-left border transition-colors ${
                  galleryTab === 'spec'
                    ? 'border-[#0B2D52] bg-[#F6F2EA]'
                    : 'border-[#C5C8CC]/60 bg-white hover:border-[#0B2D52]'
                }`}
              >
                <span className="block text-xs font-semibold text-[#0B2D52]">
                  {t.product.gallerySpec}
                </span>
                <span className="block text-[11px] text-[#20242B]/75 mt-0.5 tabular-nums">
                  {product.dimensions}
                </span>
              </button>
            </div>
          </div>

          {/* Right: Purchase & Spec Module */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C43D36]">
                {categoryObj ? categoryObj.name[lang] : product.category}
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52] leading-tight">
                {product.name[lang]}
              </h1>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#20242B] tabular-nums">
                  {formatETB(product.priceETB, lang)}
                </span>
                {product.compareAtPriceETB &&
                  product.compareAtPriceETB > product.priceETB && (
                    <span className="text-sm text-[#20242B]/65 line-through tabular-nums">
                      {formatETB(product.compareAtPriceETB, lang)}
                    </span>
                  )}
              </div>
              <p className="mt-1 text-xs text-[#20242B]/75">{t.product.demoNotice}</p>
            </div>

            <p className="text-sm sm:text-base text-[#20242B]/85 leading-relaxed">
              {product.description[lang]}
            </p>

            {/* Specifications */}
            <dl className="border-y border-[#C5C8CC]/50 py-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#20242B]/75">{t.product.materialLabel}</dt>
                <dd className="font-medium text-[#20242B] text-right">
                  {product.material[lang]}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#20242B]/75">{t.product.dimensionsLabel}</dt>
                <dd className="font-medium text-[#20242B] tabular-nums text-right">
                  {product.dimensions}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#20242B]/75">{t.product.availabilityLabel}</dt>
                <dd className="inline-flex items-center gap-1.5 font-medium text-[#0B2D52] text-right">
                  <Check className="h-4 w-4 text-[#C43D36]" />
                  <span>{t.product.inStock}</span>
                </dd>
              </div>
            </dl>

            {/* Color Selection */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#20242B]/75 mb-2.5">
                {t.product.colorOptionLabel}:{' '}
                <span className="text-[#0B2D52]">{selectedColor?.name[lang]}</span>
              </span>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColorId(color.id)}
                    aria-label={color.name[lang]}
                    className={`h-9 w-9 rounded-full border-2 transition-transform ${
                      selectedColorId === color.id
                        ? 'border-[#C43D36] scale-110'
                        : 'border-[#C5C8CC]'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div>
                  <span className="sr-only">{t.product.quantityLabel}</span>
                  <div className="inline-flex items-center border border-[#C5C8CC]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label={t.cart.qtyDecrease}
                      className="h-12 w-11 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      aria-label={t.cart.qtyIncrease}
                      className="h-12 w-11 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product.id, selectedColorId, quantity, true)}
                  className="flex-1 h-12 inline-flex items-center justify-center gap-2 bg-[#C43D36] px-6 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t.product.addToCart}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`w-full h-11 inline-flex items-center justify-center gap-2 border text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isSaved
                    ? 'border-[#C43D36] bg-[#C43D36]/10 text-[#C43D36]'
                    : 'border-[#0B2D52] text-[#0B2D52] hover:bg-[#0B2D52] hover:text-white'
                }`}
              >
                <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                <span>{isSaved ? t.product.savedInWishlist : t.product.addToWishlist}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="font-display text-3xl font-semibold text-[#0B2D52] mb-7">
            {t.product.relatedTitle}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
