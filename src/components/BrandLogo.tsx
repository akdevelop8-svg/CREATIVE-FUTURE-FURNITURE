import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTextLockup?: boolean;
  onDark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTextLockup = true,
  onDark = false,
}) => {
  const frameDimensions =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-16 w-16' : 'h-11 w-11';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <span
        className={`${frameDimensions} relative overflow-hidden rounded-sm bg-[#0B2D52] ring-1 ring-[#C5C8CC]/30 shrink-0 flex items-center justify-center`}
      >
        <img
          src="/assets/aistudio/IMG_20261206_120300_387_52be3dc8.jpg"
          alt="CREATIVE FUTURE FURNITURE official emblem"
          className="h-full w-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>
      {showTextLockup && (
        <span className="hidden sm:flex flex-col leading-none text-left">
          <span
            className={`font-sans text-xs sm:text-sm font-semibold tracking-[0.14em] whitespace-nowrap ${
              onDark ? 'text-white' : 'text-[#0B2D52]'
            }`}
          >
            CREATIVE FUTURE
          </span>
          <span
            className={`font-sans text-[10px] font-medium tracking-[0.26em] mt-1 whitespace-nowrap ${
              onDark ? 'text-[#C5C8CC]' : 'text-[#20242B]/70'
            }`}
          >
            FURNITURE
          </span>
        </span>
      )}
    </span>
  );
};
