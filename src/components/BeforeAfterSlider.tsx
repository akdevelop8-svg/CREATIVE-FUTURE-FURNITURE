import React, { useEffect, useRef, useState } from 'react';
import { BEFORE_AFTER_PAIRS } from '../data/products';

export const BEFORE_AFTER_ROTATION_MS = 30_000;

interface BeforeAfterSliderProps {
  beforeLabel: string;
  afterLabel: string;
  hintText: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeLabel,
  afterLabel,
  hintText,
}) => {
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentPair = BEFORE_AFTER_PAIRS[activeIndex] || BEFORE_AFTER_PAIRS[0];

  // Preload next before/after image pair to guarantee smooth flicker-free transitions
  useEffect(() => {
    if (typeof window === 'undefined' || BEFORE_AFTER_PAIRS.length <= 1) return;
    const nextIndex = (activeIndex + 1) % BEFORE_AFTER_PAIRS.length;
    const nextPair = BEFORE_AFTER_PAIRS[nextIndex];
    if (nextPair) {
      const preloadBefore = new window.Image();
      preloadBefore.src = nextPair.beforeUrl;
      const preloadAfter = new window.Image();
      preloadAfter.src = nextPair.afterUrl;
    }
  }, [activeIndex]);

  // Automatic 30-second image rotation across photorealistic interior transformations
  useEffect(() => {
    if (BEFORE_AFTER_PAIRS.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BEFORE_AFTER_PAIRS.length);
    }, BEFORE_AFTER_ROTATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.round(((clientX - rect.left) / rect.width) * 100);
    setPosition(Math.max(5, Math.min(95, pct)));
  };

  return (
    <div className="space-y-3" data-rotation-index={activeIndex}>
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          setIsDragging(true);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (isDragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setIsDragging(false)}
        onPointerCancel={() => setIsDragging(false)}
        onPointerLeave={() => setIsDragging(false)}
        className="relative w-full aspect-[16/9] overflow-hidden rounded-sm border border-[#C5C8CC]/60 bg-[#E6E0D4] select-none touch-pan-y"
      >
        {/* AFTER Layer: Photorealistic Furnished Interior Concepts */}
        <div className="absolute inset-0">
          {BEFORE_AFTER_PAIRS.map((pair, idx) => (
            <img
              key={`after-${pair.id}`}
              src={pair.afterUrl}
              alt={afterLabel}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}
          <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 bg-[#0B2D52]/90 px-3 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide text-white">
            {afterLabel}
          </span>
        </div>

        {/* BEFORE Layer: Photorealistic Unfurnished Architectural Room Shell */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={currentPair.beforeUrl}
            alt={beforeLabel}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-opacity duration-700 ease-out"
          />
          <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 bg-[#20242B]/85 px-3 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide text-white">
            {beforeLabel}
          </span>
        </div>

        {/* Vertical Divider Line & Handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-20 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#0B2D52] border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-semibold">
            ↔
          </div>
        </div>

        {/* Accessible Range Input for Keyboard & Screen Readers */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`${beforeLabel} / ${afterLabel}`}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#20242B]/75">
        <span>{hintText}</span>
        <span className="tabular-nums font-medium text-[#0B2D52]">{position}% / {100 - position}%</span>
      </div>
    </div>
  );
};
