import React, { useEffect, useState } from 'react';
import { ArrowRight, Globe, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HERO_IMAGE_URL } from '../data/products';
import { formatETB } from '../utils/formatters';
import { BrandLogo } from './BrandLogo';
import { ResilientImage } from './ResilientImage';

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    currentPath,
    navigate,
    cartTotals,
    wishlist,
    products,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const featuredHighlight =
    products.find((p) => p.featured && p.photoUrl !== HERO_IMAGE_URL) ??
    products.find((p) => p.featured) ??
    products[0];

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/shop', label: t.nav.shop },
    { path: '/categories', label: t.nav.categories },
    { path: '/our-story', label: t.nav.ourStory },
    { path: '/projects', label: t.nav.projects },
    { path: '/contact', label: t.nav.contact },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileMenuOpen]);

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path, path === '/shop' ? { categoryFilter: 'all', searchQuery: '' } : undefined);
  };

  return (
    <>
      {/* Non-sticky Announcement Bar */}
      <div className="bg-[#0B2D52] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-[#F6F2EA] tracking-wide truncate">{t.brand.announcement}</p>
          <span className="hidden sm:inline text-[#C5C8CC] whitespace-nowrap">
            {t.brand.tagline}
          </span>
        </div>
      </div>

      {/* Sticky Main Header (64px height) */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#C5C8CC]/60">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo Zone */}
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className="text-left focus-visible:outline-none shrink-0"
            aria-label={t.brand.name}
          >
            <BrandLogo size="sm" showTextLockup />
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navItems.map((item) => {
              const isActive =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNavClick(item.path)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#0B2D52]'
                      : 'text-[#20242B]/80 hover:text-[#0B2D52]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#C43D36]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Actions Zone */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center border border-[#C5C8CC] bg-[#F6F2EA] p-0.5"
            >
              <Globe className="h-3.5 w-3.5 text-[#0B2D52] ml-1.5 mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                  lang === 'en'
                    ? 'bg-[#0B2D52] text-white'
                    : 'text-[#20242B]/80 hover:text-[#0B2D52]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('am')}
                className={`px-2 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                  lang === 'am'
                    ? 'bg-[#0B2D52] text-white'
                    : 'text-[#20242B]/80 hover:text-[#0B2D52]'
                }`}
              >
                አማ
              </button>
            </div>

            {/* Search */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
              aria-label={t.nav.search}
              className="h-9 w-9 sm:h-10 sm:w-10 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA] transition-colors"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            {/* Wishlist */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsWishlistOpen(true);
              }}
              aria-label={`${t.nav.wishlist} (${wishlist.length})`}
              className="relative h-9 w-9 sm:h-10 sm:w-10 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA] transition-colors"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C43D36] text-[10px] font-semibold text-white flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              aria-label={`${t.nav.cart} (${cartTotals.itemCount})`}
              className="relative h-9 sm:h-10 px-2.5 inline-flex items-center gap-1.5 bg-[#0B2D52] text-white hover:bg-[#C43D36] transition-colors shrink-0"
            >
              <ShoppingBag className="h-[17px] w-[17px]" />
              <span className="text-xs font-semibold tabular-nums">{cartTotals.itemCount}</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.menu}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden h-9 w-9 inline-flex items-center justify-center text-[#0B2D52] hover:bg-[#F6F2EA]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer anchored flush below header */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full z-40">
            <div
              className="fixed inset-0 top-16 bg-black/35 -z-10"
              onClick={() => setMobileMenuOpen(false)}
            />
            <nav
              aria-label="Mobile navigation"
              className="bg-white border-b border-[#C5C8CC] px-5 sm:px-6 py-4 shadow-xl max-h-[calc(100vh-4.5rem)] overflow-y-auto"
            >
              <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start sm:items-center">
                <div className="sm:col-span-6 flex flex-col gap-0.5">
                  {navItems.map((item) => {
                    const isActive =
                      item.path === '/'
                        ? currentPath === '/'
                        : currentPath.startsWith(item.path);
                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleNavClick(item.path)}
                        className={`w-full text-left py-2.5 px-3 text-[15px] font-medium border-b border-[#F6F2EA] transition-colors ${
                          isActive
                            ? 'text-[#C43D36] bg-[#F6F2EA]/70'
                            : 'text-[#0B2D52] hover:bg-[#F6F2EA]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => handleNavClick('/custom-design')}
                    className="w-full text-left py-2.5 px-3 text-[15px] font-medium text-[#0B2D52] hover:bg-[#F6F2EA] border-b border-[#F6F2EA]"
                  >
                    {t.nav.customDesign}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/admin-preview')}
                    className="w-full text-left py-2.5 px-3 text-sm font-medium text-[#20242B]/75 hover:bg-[#F6F2EA]"
                  >
                    {t.nav.adminPreview}
                  </button>
                </div>

                {featuredHighlight && (
                  <div className="sm:col-span-6">
                    <button
                      type="button"
                      onClick={() => handleNavClick(`/product/${featuredHighlight.slug}`)}
                      className="group relative block w-full overflow-hidden border border-[#C5C8CC]/70 bg-[#0B2D52] text-left transition-all hover:border-[#0B2D52]"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#071F3A]">
                        <ResilientImage
                          src={featuredHighlight.photoUrl}
                          alt={featuredHighlight.name[lang]}
                          eager
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071F3A]/90 via-[#071F3A]/25 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-white">
                        <span className="inline-block bg-[#C43D36] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                          {t.nav.menuHighlightKicker}
                        </span>
                        <div className="mt-1.5 flex items-end justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-display text-base sm:text-lg font-semibold leading-snug text-white truncate">
                              {featuredHighlight.name[lang]}
                            </p>
                            <p className="text-xs text-[#F6F2EA]/85 tabular-nums">
                              {formatETB(featuredHighlight.priceETB, lang)}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-white group-hover:text-[#F6F2EA] shrink-0">
                            <span>{t.nav.menuHighlightCta}</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
