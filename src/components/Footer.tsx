import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { t, navigate } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2D52] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-left focus-visible:outline-none"
            >
              <BrandLogo size="lg" showTextLockup onDark />
            </button>
            <p className="text-sm text-[#F6F2EA]/85 max-w-md leading-relaxed">
              {t.footer.summary}
            </p>
            <p className="text-xs font-medium tracking-wider uppercase text-[#C5C8CC]">
              {t.brand.tagline}
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5C8CC]">
              {t.footer.explore}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { categoryFilter: 'all' })}
                  className="text-[#F6F2EA]/85 hover:text-white transition-colors"
                >
                  {t.nav.shop}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/categories')}
                  className="text-[#F6F2EA]/85 hover:text-white transition-colors"
                >
                  {t.nav.categories}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="text-[#F6F2EA]/85 hover:text-white transition-colors"
                >
                  {t.nav.projects}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/custom-design')}
                  className="text-[#F6F2EA]/85 hover:text-white transition-colors"
                >
                  {t.nav.customDesign}
                </button>
              </li>
            </ul>
          </div>

          {/* Studio & Info */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5C8CC]">
              {t.footer.services}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/our-story')}
                  className="text-[#F6F2EA]/85 hover:text-white transition-colors"
                >
                  {t.nav.ourStory}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="text-[#F6F2EA]/85 hover:text-white transition-colors"
                >
                  {t.nav.contact}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="text-[#F6F2EA]/85 hover:text-white transition-colors"
                >
                  {t.checkout.title}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/admin-preview')}
                  className="text-[#C5C8CC] hover:text-white transition-colors"
                >
                  {t.footer.adminLink}
                </button>
              </li>
            </ul>
          </div>

          {/* Showroom Location */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5C8CC]">
              {t.footer.showroom}
            </h3>
            <div className="space-y-3 text-sm text-[#F6F2EA]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C43D36] shrink-0 mt-0.5" />
                <span>{t.brand.location}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="h-4 w-4 text-[#C5C8CC] shrink-0 mt-0.5" />
                <span>{t.brand.established}</span>
              </div>
              <p className="text-xs text-[#C5C8CC]/80 leading-relaxed pt-1">
                {t.contact.channelsNote}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#C5C8CC]">
          <p>{t.footer.copyright.replace('{year}', String(year))}</p>
          <p className="text-[#F6F2EA]/75">{t.brand.demoNote}</p>
        </div>
      </div>
    </footer>
  );
};
