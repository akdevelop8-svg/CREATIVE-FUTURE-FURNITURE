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
    size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-20 w-20' : 'h-14 w-14';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <span className={`${frameDimensions} relative overflow-hidden rounded-full bg-[#FFF1BD] ring-2 ring-[#D99A00]/60 shadow-md shrink-0 flex items-center justify-center`}>
        <img src="/images/choora-art-of-glow.svg" alt="ጮራ — Art of Glow emblem" className="h-full w-full object-contain" />
      </span>
      {showTextLockup && (
        <span className="flex flex-col leading-none text-left">
          <span className={`font-display text-xl sm:text-2xl font-bold tracking-wide whitespace-nowrap ${onDark ? 'text-[#FFE6A0]' : 'text-[#704400]'}`}>ጮራ</span>
          <span className={`font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] mt-1 whitespace-nowrap ${onDark ? 'text-[#F8D978]' : 'text-[#9A6500]'}`}>ART OF GLOW</span>
        </span>
      )}
    </span>
  );
};
