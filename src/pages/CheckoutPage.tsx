import React, { useState } from 'react';
import { CheckCircle2, Info, ShoppingBag } from 'lucide-react';
import { ProductVisual } from '../components/ProductVisual';
import { useApp } from '../context/AppContext';
import type { CheckoutFormData } from '../types/furniture';
import { validateEmail, validatePhone } from '../utils/cartLogic';
import { formatETB } from '../utils/formatters';

export const CheckoutPage: React.FC = () => {
  const { lang, t, products, cart, cartTotals, clearCart, navigate } = useApp();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: '',
    phone: '',
    email: '',
    subCity: 'Kolfe Keranio (Bethel)',
    deliveryAddress: '',
    deliveryNotes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    totalETB: number;
    itemCount: number;
    customerName: string;
    subCity: string;
  } | null>(null);

  const handlePlaceDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof CheckoutFormData, string>> = {};

    if (!form.fullName.trim()) nextErrors.fullName = t.validation.required;
    if (!validatePhone(form.phone)) nextErrors.phone = t.validation.invalidPhone;
    if (!validateEmail(form.email)) nextErrors.email = t.validation.invalidEmail;
    if (!form.deliveryAddress.trim()) nextErrors.deliveryAddress = t.validation.required;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const orderId = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderId,
      totalETB: cartTotals.totalETB,
      itemCount: cartTotals.itemCount,
      customerName: form.fullName.trim(),
      subCity: form.subCity,
    });
    clearCart();
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#F6F2EA] min-h-[75vh] py-16 px-4">
        <div className="mx-auto max-w-2xl bg-white border border-[#C5C8CC]/70 p-8 sm:p-12 text-center space-y-5">
          <div className="mx-auto h-16 w-16 rounded-full bg-[#0B2D52] text-white flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8 text-[#C43D36]" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36]">
            {t.checkout.confirmedBadge}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2D52]">
            {t.checkout.confirmedTitle}
          </h1>
          <p className="text-sm text-[#20242B]/80 leading-relaxed">
            {t.checkout.confirmedBody.replace('{orderId}', confirmedOrder.orderId)}
          </p>

          <div className="bg-[#F6F2EA] border border-[#C5C8CC]/60 p-5 text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#20242B]/75">{t.customDesign.fullName}</span>
              <span className="font-semibold text-[#0B2D52]">{confirmedOrder.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#20242B]/75">{t.checkout.subCity}</span>
              <span className="font-semibold text-[#0B2D52]">{confirmedOrder.subCity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#20242B]/75">{t.cart.total}</span>
              <span className="font-bold text-[#0B2D52] tabular-nums">
                {formatETB(confirmedOrder.totalETB, lang)}
              </span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
            >
              {t.checkout.backHome}
            </button>
            <button
              type="button"
              onClick={() => navigate('/shop', { categoryFilter: 'all' })}
              className="border border-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B2D52] hover:bg-[#0B2D52] hover:text-white transition-colors"
            >
              {t.checkout.continueShopping}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F6F2EA] min-h-[80vh]">
      <section className="bg-[#0B2D52] text-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            {t.checkout.title}
          </h1>
          <div className="mt-4 inline-flex items-start gap-2.5 bg-white/10 border border-white/20 px-4 py-3 text-xs sm:text-sm text-[#F6F2EA]">
            <Info className="h-4 w-4 text-[#C43D36] shrink-0 mt-0.5" />
            <span>{t.checkout.banner}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {cart.length === 0 ? (
          <div className="bg-white border border-[#C5C8CC]/60 p-12 text-center space-y-4">
            <ShoppingBag className="h-8 w-8 text-[#0B2D52] mx-auto" />
            <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
              {t.cart.emptyTitle}
            </h2>
            <p className="text-sm text-[#20242B]/75 max-w-md mx-auto">{t.cart.emptyBody}</p>
            <button
              type="button"
              onClick={() => navigate('/shop', { categoryFilter: 'all' })}
              className="bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
            >
              {t.cart.browseButton}
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceDemoOrder} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Customer & Delivery Info */}
            <div className="lg:col-span-7 bg-white border border-[#C5C8CC]/60 p-6 sm:p-9 space-y-7">
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#0B2D52] border-b border-[#C5C8CC]/45 pb-2">
                  {t.checkout.customerTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ck-name" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.fullName}
                    </label>
                    <input
                      id="ck-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#C43D36]">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="ck-phone" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.phone}
                    </label>
                    <input
                      id="ck-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+251 ..."
                      className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#C43D36]">{errors.phone}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="ck-email" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                    {t.customDesign.email}
                  </label>
                  <input
                    id="ck-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#C43D36]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#0B2D52] border-b border-[#C5C8CC]/45 pb-2">
                  {t.checkout.deliveryTitle}
                </h2>
                <div>
                  <label htmlFor="ck-subcity" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                    {t.checkout.subCity}
                  </label>
                  <select
                    id="ck-subcity"
                    value={form.subCity}
                    onChange={(e) => setForm({ ...form, subCity: e.target.value })}
                    className="w-full border border-[#C5C8CC] bg-white px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                  >
                    <option value="Kolfe Keranio (Bethel)">Kolfe Keranio (Bethel)</option>
                    <option value="Bole">Bole</option>
                    <option value="Yeka">Yeka</option>
                    <option value="Kirkos">Kirkos</option>
                    <option value="Nifas Silk-Lafto">Nifas Silk-Lafto</option>
                    <option value="Lideta">Lideta</option>
                    <option value="Gullele">Gullele</option>
                    <option value="Arada">Arada</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ck-address" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                    {t.checkout.deliveryAddress}
                  </label>
                  <input
                    id="ck-address"
                    type="text"
                    value={form.deliveryAddress}
                    onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
                    className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                  />
                  {errors.deliveryAddress && (
                    <p className="mt-1 text-xs text-[#C43D36]">{errors.deliveryAddress}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="ck-notes" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                    {t.checkout.deliveryNotes}
                  </label>
                  <textarea
                    id="ck-notes"
                    rows={3}
                    value={form.deliveryNotes}
                    onChange={(e) => setForm({ ...form, deliveryNotes: e.target.value })}
                    className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-5 bg-white border border-[#C5C8CC]/60 p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B2D52]">
                {t.checkout.summaryTitle}
              </h2>

              <ul className="divide-y divide-[#C5C8CC]/40">
                {cart.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  if (!product) return null;
                  const color = product.colors.find((c) => c.id === item.colorId);
                  return (
                    <li key={`${item.productId}-${item.colorId}`} className="py-3 flex gap-3 items-center">
                      <div className="h-14 w-16 shrink-0 bg-[#EFE9DC] overflow-hidden">
                        <ProductVisual
                          visualKey={product.visualKey}
                          photoUrl={product.photoUrl}
                          alt={product.name[lang]}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#0B2D52] truncate">
                          {product.name[lang]}
                        </p>
                        <p className="text-[11px] text-[#20242B]/75">
                          {color?.name[lang]} × {item.quantity}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#20242B] tabular-nums">
                        {formatETB(product.priceETB * item.quantity, lang)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-[#C5C8CC]/60 pt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#20242B]/75">{t.cart.subtotal}</span>
                  <span className="font-semibold tabular-nums">
                    {formatETB(cartTotals.subtotalETB, lang)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#20242B]/75">{t.cart.deliveryLabel}</span>
                  <span className="font-medium text-[#0B2D52] tabular-nums">
                    {cartTotals.qualifiesForFreeDelivery
                      ? t.cart.freeDelivery
                      : formatETB(cartTotals.deliveryFeeETB, lang)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#C5C8CC] pt-3 text-base font-bold text-[#0B2D52]">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">{formatETB(cartTotals.totalETB, lang)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#C43D36] py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors"
              >
                {t.checkout.placeOrder}
              </button>
              <p className="text-[11px] text-[#20242B]/75 leading-relaxed">
                {t.checkout.banner}
              </p>
            </aside>
          </form>
        )}
      </section>
    </div>
  );
};
