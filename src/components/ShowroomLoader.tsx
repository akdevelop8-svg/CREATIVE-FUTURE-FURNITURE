import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

interface ShowroomLoaderProps {
  variant?: 'intro' | 'page';
  onDone?: () => void;
}

export const ShowroomLoader: React.FC<ShowroomLoaderProps> = ({
  variant = 'page',
  onDone,
}) => {
  const { t } = useApp();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (variant !== 'intro') return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdMs = prefersReduced ? 120 : 880;
    const fadeMs = prefersReduced ? 100 : 380;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      onDone?.();
    }, holdMs + fadeMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [variant, onDone]);

  if (variant === 'intro') {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={t.nav.loadingShowcase}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B2D52] px-6 text-white transition-all duration-400 ease-out ${
          exiting ? 'opacity-0 -translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Subtle architectural blueprint hairline grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #C5C8CC 1px, transparent 1px), linear-gradient(to bottom, #C5C8CC 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative flex flex-col items-center text-center">
          {/* Dual concentric architectural rings framing the preserved emblem */}
          <div className="relative h-28 w-28 flex items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#C5C8CC]/20 border-t-[#C43D36] border-r-[#C43D36]/75 animate-[loaderOrbitSlow_1.8s_cubic-bezier(0.45,0.05,0.55,0.95)_infinite]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-2.5 rounded-full border border-white/15 border-b-[#F6F2EA]/70 animate-[loaderOrbitReverse_2.6s_linear_infinite]"
            />
            <span className="relative h-14 w-14 overflow-hidden rounded-sm bg-[#071F3A] ring-1 ring-white/25 shadow-lg flex items-center justify-center">
              <img
                src="/assets/aistudio/IMG_20261206_120300_387_52be3dc8.jpg"
                alt="CREATIVE FUTURE FURNITURE official emblem"
                className="h-full w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </span>
          </div>

          <div className="mt-6 space-y-1.5">
            <p className="font-sans text-xs sm:text-sm font-semibold tracking-[0.28em] text-white uppercase">
              {t.brand.name}
            </p>
            <p className="font-display text-xl sm:text-2xl italic text-[#F6F2EA]/90">
              {t.brand.tagline}
            </p>
            <p className="text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#C5C8CC]/80 pt-0.5 whitespace-nowrap">
              {t.brand.location} · {t.brand.established}
            </p>
          </div>

          {/* Precision hairline sweep bar */}
          <div
            aria-hidden="true"
            className="mt-7 h-[2px] w-44 overflow-hidden bg-white/15"
          >
            <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C43D36] to-[#F6F2EA] animate-[loaderLineSweep_1.15s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t.nav.loadingShowcase}
      className="min-h-[60vh] bg-[#F6F2EA] flex flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="relative h-22 w-22 flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-[#0B2D52]/15 border-t-[#0B2D52] border-r-[#C43D36] animate-[loaderOrbitSlow_1.4s_cubic-bezier(0.45,0.05,0.55,0.95)_infinite]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-2 rounded-full border border-[#C5C8CC]/45 border-b-[#C43D36]/80 animate-[loaderOrbitReverse_2.2s_linear_infinite]"
        />
        <span className="relative h-11 w-11 overflow-hidden rounded-sm bg-[#0B2D52] ring-1 ring-[#0B2D52]/20 shadow-sm flex items-center justify-center">
          <img
            src="/assets/aistudio/IMG_20261206_120300_387_52be3dc8.jpg"
            alt="CREATIVE FUTURE FURNITURE"
            className="h-full w-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      </div>

      <p className="mt-5 font-display text-xl font-semibold text-[#0B2D52]">
        {t.nav.loadingShowcase}
      </p>
      <div
        aria-hidden="true"
        className="mt-3 h-[2px] w-32 overflow-hidden bg-[#0B2D52]/12"
      >
        <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C43D36] to-[#0B2D52] animate-[loaderLineSweep_1.1s_ease-in-out_infinite]" />
      </div>
    </div>
  );
};
