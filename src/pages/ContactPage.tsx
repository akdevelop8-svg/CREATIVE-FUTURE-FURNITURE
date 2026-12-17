import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ContactFormData } from '../types/furniture';
import { validateEmail, validatePhone } from '../utils/cartLogic';

export const ContactPage: React.FC = () => {
  const { t } = useApp();

  const [form, setForm] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!form.fullName.trim()) nextErrors.fullName = t.validation.required;
    if (!validateEmail(form.email)) nextErrors.email = t.validation.invalidEmail;
    if (!validatePhone(form.phone)) nextErrors.phone = t.validation.invalidPhone;
    if (!form.subject.trim()) nextErrors.subject = t.validation.required;
    if (!form.message.trim()) nextErrors.message = t.validation.required;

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
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C5C8CC]">
            {t.contact.kicker}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-white">
            {t.contact.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F6F2EA]/80 max-w-2xl">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info & Channel Placeholders */}
          <div className="lg:col-span-5 bg-white border border-[#C5C8CC]/60 p-7 sm:p-9 space-y-6">
            <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
              {t.contact.infoTitle}
            </h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#C43D36] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#20242B]/75">{t.contact.addressLabel}</p>
                  <p className="font-semibold text-[#0B2D52]">{t.contact.addressValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-[#0B2D52] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#20242B]/75">{t.contact.foundedLabel}</p>
                  <p className="font-semibold text-[#0B2D52]">{t.contact.foundedValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#0B2D52] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#20242B]/75">{t.contact.hoursLabel}</p>
                  <p className="font-semibold text-[#0B2D52]">{t.contact.hoursValue}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#C5C8CC]/50 pt-5 space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B2D52]">
                {t.contact.channelsLabel}
              </h3>
              <p className="text-xs text-[#20242B]/75 leading-relaxed">
                {t.contact.channelsNote}
              </p>
              <a
                href="tel:+251909701780"
                className="mt-3 inline-flex items-center gap-2 bg-[#F6F2EA] px-4 py-3 text-sm font-semibold text-[#704400] border border-[#E6C66B] hover:bg-[#FFF1BD] transition-colors"
              >
                <Phone className="h-4 w-4" />
                {t.contact.placeholderPhone}
              </a>
            </div>
          </div>

          {/* Local Demo Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#C5C8CC]/60 p-7 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto h-14 w-14 rounded-full bg-[#0B2D52] text-white flex items-center justify-center">
                  <CheckCircle2 className="h-7 w-7 text-[#C43D36]" />
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
                  {t.contact.successTitle}
                </h2>
                <p className="text-sm text-[#20242B]/80 max-w-md mx-auto leading-relaxed">
                  {t.contact.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      fullName: '',
                      email: '',
                      phone: '',
                      subject: '',
                      message: '',
                    });
                  }}
                  className="bg-[#0B2D52] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36] transition-colors"
                >
                  {t.customDesign.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-display text-3xl font-semibold text-[#0B2D52]">
                  {t.contact.formTitle}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ct-name" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.fullName}
                    </label>
                    <input
                      id="ct-name"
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
                    <label htmlFor="ct-phone" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.phone}
                    </label>
                    <input
                      id="ct-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#C43D36]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ct-email" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.customDesign.email}
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#C43D36]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="ct-subject" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                      {t.contact.subject}
                    </label>
                    <input
                      id="ct-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-[#C43D36]">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="ct-message" className="block text-xs font-semibold text-[#20242B] mb-1.5">
                    {t.contact.message}
                  </label>
                  <textarea
                    id="ct-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-[#C5C8CC] px-3.5 py-2.5 text-sm focus:border-[#0B2D52] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#C43D36]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="bg-[#C43D36] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors"
                >
                  {t.contact.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
