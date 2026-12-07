import React, { useEffect, useState } from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import type { ConsultationFormData } from '../types/furniture';
import { validateEmail, validatePhone } from '../utils/cartLogic';

export const CustomDesignPage: React.FC = () => {
  const { t } = useApp();

  const [form, setForm] = useState<ConsultationFormData>({
    fullName: '',
    email: '',
    phone: '',
    furnitureType: t.customDesign.optionsType[0],
    preferredDesign: t.customDesign.optionsStyle[0],
    description: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      furnitureType: (t.customDesign.optionsType as readonly string[]).includes(prev.furnitureType)
        ? prev.furnitureType
        : t.customDesign.optionsType[0],
      preferredDesign: (t.customDesign.optionsStyle as readonly string[]).includes(prev.preferredDesign)
        ? prev.preferredDesign
        : t.customDesign.optionsStyle[0],
    }));
  }, [t]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ConsultationFormData, string>> = {};

    if (!form.fullName.trim()) nextErrors.fullName = t.validation.required;
    if (!validateEmail(form.email)) nextErrors.email = t.validation.invalidEmail;
    if (!validatePhone(form.phone)) nextErrors.phone = t.validation.invalidPhone;
    if (!form.description.trim()) nextErrors.description = t.validation.required;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F6F2EA] min-h-[80vh]">
      <section className="bg-[#0B2D52] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C5C8CC]">
            <Compass className="h-4 w-4 text-[#C43D36]" />
            <span>{t.customDesign.kicker}</span>
          </div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-white">
            {t.customDesign.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F6F2EA]/80 max-w-2xl">
            {t.customDesign.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Consultation Form */}
          <div className="lg:col-span-8 bg-white border border-[#C5C8CC]/60 p-6 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto h-14 w-14 rounded-full bg-[#0B2D52] text-white flex items-center justify-center">
                  <CheckCircle2 className="h-7 w-7 text-[#C43D36]" />
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
                  {t.customDesign.successTitle}
                </h2>
                <p className="text-sm text-[#20242B]/80 max-w-md mx-auto leading-relaxed">
                  {t.customDesign.successBody}
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        furnitureType: t.customDesign.optionsType[0],
                        preferredDesign: t.customDesign.optionsStyle[0],
                        description: '',
                      });
                    }}
                    className="bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
                  >
                    {t.customDesign.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
                  {t.customDesign.formTitle}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="cd-name" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.fullName}
                    </label>
                    <input
                      id="cd-name"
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
                    <label htmlFor="cd-phone" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.phone}
                    </label>
                    <input
                      id="cd-phone"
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
                  <label htmlFor="cd-email" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                    {t.customDesign.email}
                  </label>
                  <input
                    id="cd-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#C43D36]">{errors.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="cd-type" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.furnitureType}
                    </label>
                    <select
                      id="cd-type"
                      value={form.furnitureType}
                      onChange={(e) => setForm({ ...form, furnitureType: e.target.value })}
                      className="w-full border border-[#C5C8CC] bg-white px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                    >
                      {t.customDesign.optionsType.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cd-style" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.preferredDesign}
                    </label>
                    <select
                      id="cd-style"
                      value={form.preferredDesign}
                      onChange={(e) => setForm({ ...form, preferredDesign: e.target.value })}
                      className="w-full border border-[#C5C8CC] bg-white px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                    >
                      {t.customDesign.optionsStyle.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="cd-desc" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                    {t.customDesign.description}
                  </label>
                  <textarea
                    id="cd-desc"
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs text-[#C43D36]">{errors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#C43D36] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors"
                >
                  {t.customDesign.submit}
                </button>
              </form>
            )}
          </div>

          {/* Studio Summary Card */}
          <aside className="lg:col-span-4 bg-[#0B2D52] text-white p-7 space-y-5">
            <ResilientImage
              src="/images/kitchen-cabinetry.jpg"
              alt="Custom cabinetry studio concept"
              className="w-full aspect-[4/3] object-cover"
            />
            <h3 className="font-display text-2xl font-semibold text-white">
              {t.brand.name}
            </h3>
            <p className="text-xs text-[#F6F2EA]/80 leading-relaxed">
              {t.brand.location} · {t.brand.established}
            </p>
            <p className="text-xs text-[#C5C8CC] leading-relaxed border-t border-white/15 pt-4">
              {t.brand.demoNote}
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
};
