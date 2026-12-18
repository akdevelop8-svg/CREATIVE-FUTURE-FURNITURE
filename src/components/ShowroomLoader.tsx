import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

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

    // Keep the branded intro brief, then fade it out.
    const holdMs = 1800;
    const fadeMs = 400;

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
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#482B00] px-6 text-white transition-all duration-400 ease-out ${
          exiting ? 'opacity-0 -translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Subtle architectural blueprint hairline grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFE6A0 1px, transparent 1px), linear-gradient(to bottom, #FFE6A0 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative flex flex-col items-center text-center">
          {/* Dual concentric architectural rings framing the preserved emblem */}
          <div className="relative h-28 w-28 flex items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#FFE6A0]/30 border-t-[#D99A00] border-r-[#D99A00]/75 animate-[loaderOrbitSlow_1.8s_cubic-bezier(0.45,0.05,0.55,0.95)_infinite]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-2.5 rounded-full border border-[#FFE6A0]/20 border-b-[#FFE6A0]/80 animate-[loaderOrbitReverse_2.6s_linear_infinite]"
            />
            <BrandLogo size="lg" showTextLockup={false} />
          </div>

          <div className="mt-6 space-y-1.5">
            <p className="font-sans text-xs sm:text-sm font-semibold tracking-[0.28em] text-white uppercase">
              {t.brand.name}
            </p>
            <p className="font-display text-xl sm:text-2xl italic text-[#FFE6A0]">
              {t.brand.tagline}
            </p>
            <p className="text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#FFE6A0]/85 pt-0.5 whitespace-nowrap">
              {t.brand.location} · {t.brand.established}
            </p>
          </div>

          {/* Precision hairline sweep bar */}
          <div
            aria-hidden="true"
            className="mt-7 h-[2px] w-44 overflow-hidden bg-white/15"
          >
            <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#D99A00] to-[#FFE6A0] animate-[loaderLineSweep_1.15s_ease-in-out_infinite]" />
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
      className="min-h-screen bg-[#FFF7E3] flex flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="relative h-22 w-22 flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-[#D99A00]/25 border-t-[#D99A00] border-r-[#704400] animate-[loaderOrbitSlow_1.4s_cubic-bezier(0.45,0.05,0.55,0.95)_infinite]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-2 rounded-full border border-[#E6C66B]/55 border-b-[#D99A00]/90 animate-[loaderOrbitReverse_2.2s_linear_infinite]"
        />
        <BrandLogo size="md" showTextLockup={false} />
      </div>

      <p className="mt-5 font-display text-xl font-semibold text-[#482B00]">
        {t.nav.loadingShowcase}
      </p>
      <div
        aria-hidden="true"
        className="mt-3 h-[2px] w-32 overflow-hidden bg-[#D99A00]/18"
      >
        <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#D99A00] to-[#704400] animate-[loaderLineSweep_1.1s_ease-in-out_infinite]" />
      </div>
    </div>
  );
};
