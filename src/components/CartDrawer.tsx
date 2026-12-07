import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatETB } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

export const CartDrawer: React.FC = () => {
  const {
    lang,
    t,
    products,
    cart,
    cartTotals,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    navigate,
  } = useApp();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45" role="dialog" aria-modal="true" aria-label={t.cart.title}>
      <div className="fixed inset-0" onClick={() => setIsCartOpen(false)} />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C5C8CC]/60 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0B2D52]" />
            <h2 className="font-display text-2xl font-semibold text-[#0B2D52]">
              {t.cart.title}
            </h2>
            <span className="text-xs font-semibold text-[#20242B]/75 tabular-nums">
              ({cartTotals.itemCount})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label={t.nav.closeMenu}
            className="h-9 w-9 inline-flex items-center justify-center text-[#20242B]/70 hover:text-[#0B2D52]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="h-14 w-14 rounded-full bg-[#F6F2EA] flex items-center justify-center text-[#0B2D52] mb-4">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0B2D52]">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-[#20242B]/75 max-w-xs">
                {t.cart.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/shop', { categoryFilter: 'all' });
                }}
                className="mt-6 bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
              >
                {t.cart.browseButton}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#C5C8CC]/40">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                const colorObj =
                  product.colors.find((c) => c.id === item.colorId) || product.colors[0];

                return (
                  <li key={`${item.productId}-${item.colorId}`} className="py-4 flex gap-4">
                    <div className="h-20 w-24 shrink-0 overflow-hidden bg-[#EFE9DC] border border-[#C5C8CC]/40">
                      <ProductVisual
                        visualKey={product.visualKey}
                        photoUrl={product.photoUrl}
                        alt={product.name[lang]}
                        accentHex={colorObj?.hex}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#0B2D52] truncate">
                          {product.name[lang]}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.colorId)}
                          aria-label={`${t.cart.remove} ${product.name[lang]}`}
                          className="text-[#20242B]/45 hover:text-[#C43D36] p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {colorObj && (
                        <p className="text-xs text-[#20242B]/75 mt-0.5">
                          {colorObj.name[lang]}
                        </p>
                      )}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#C5C8CC]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(item.productId, item.colorId, item.quantity - 1)
                            }
                            aria-label={`${t.cart.qtyDecrease} ${product.name[lang]}`}
                            className="h-8 w-8 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(item.productId, item.colorId, item.quantity + 1)
                            }
                            aria-label={`${t.cart.qtyIncrease} ${product.name[lang]}`}
                            className="h-8 w-8 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#20242B] tabular-nums">
                          {formatETB(product.priceETB * item.quantity, lang)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="border-t border-[#C5C8CC]/60 bg-[#F6F2EA] px-6 py-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#20242B]/75">{t.cart.subtotal}</span>
              <span className="font-semibold text-[#20242B] tabular-nums">
                {formatETB(cartTotals.subtotalETB, lang)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#20242B]/75">{t.cart.deliveryLabel}</span>
              <span className="font-medium text-[#0B2D52] tabular-nums">
                {cartTotals.qualifiesForFreeDelivery
                  ? t.cart.freeDelivery
                  : formatETB(cartTotals.deliveryFeeETB, lang)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-[#C5C8CC] pt-3 text-base font-bold text-[#0B2D52]">
              <span>{t.cart.total}</span>
              <span className="tabular-nums">{formatETB(cartTotals.totalETB, lang)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
              className="w-full bg-[#C43D36] py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors"
            >
              {t.cart.checkoutCta}
            </button>
            <p className="text-[11px] text-center text-[#20242B]/75">
              {t.cart.demoDisclaimer}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
