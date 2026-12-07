import React from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatETB } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

export const WishlistDrawer: React.FC = () => {
  const {
    lang,
    t,
    products,
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    moveWishlistToCart,
    navigate,
  } = useApp();

  if (!isWishlistOpen) return null;

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label={t.wishlist.title}
    >
      <div className="fixed inset-0" onClick={() => setIsWishlistOpen(false)} />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#C5C8CC]/60 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-[#C43D36]" />
            <h2 className="font-display text-2xl font-semibold text-[#0B2D52]">
              {t.wishlist.title}
            </h2>
            <span className="text-xs font-semibold text-[#20242B]/75 tabular-nums">
              ({savedProducts.length})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            aria-label={t.nav.closeMenu}
            className="h-9 w-9 inline-flex items-center justify-center text-[#20242B]/70 hover:text-[#0B2D52]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="h-14 w-14 rounded-full bg-[#F6F2EA] flex items-center justify-center text-[#C43D36] mb-4">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0B2D52]">
                {t.wishlist.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-[#20242B]/75 max-w-xs">
                {t.wishlist.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsWishlistOpen(false);
                  navigate('/shop', { categoryFilter: 'all' });
                }}
                className="mt-6 bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
              >
                {t.cart.browseButton}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#C5C8CC]/40">
              {savedProducts.map((product) => (
                <li key={product.id} className="py-4 flex gap-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden bg-[#EFE9DC] border border-[#C5C8CC]/40">
                    <ProductVisual
                      visualKey={product.visualKey}
                      photoUrl={product.photoUrl}
                      alt={product.name[lang]}
                      accentHex={product.colors[0]?.hex}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsWishlistOpen(false);
                          navigate(`/product/${product.slug}`);
                        }}
                        className="text-left text-sm font-semibold text-[#0B2D52] hover:text-[#C43D36] truncate"
                      >
                        {product.name[lang]}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`${t.wishlist.remove} ${product.name[lang]}`}
                        className="text-[#20242B]/45 hover:text-[#C43D36] p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#20242B] tabular-nums">
                      {formatETB(product.priceETB, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() => moveWishlistToCart(product.id)}
                      className="mt-3 inline-flex items-center gap-1.5 bg-[#0B2D52] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#C43D36] transition-colors"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{t.wishlist.moveToCart}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
