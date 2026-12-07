import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  eager = false,
  fallbackTitle,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DC] to-[#E2D9C8] text-[#0B2D52] p-6 text-center ${className}`}
      >
        <ImageOff className="h-7 w-7 text-[#0B2D52]/60 mb-2" />
        <span className="font-display text-lg font-semibold text-[#0B2D52]">
          {fallbackTitle || alt}
        </span>
        <span className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#20242B]/70">
          CREATIVE FUTURE FURNITURE
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`transition-opacity duration-300 ${
        loaded
          ? 'opacity-100'
          : 'opacity-90 bg-gradient-to-r from-[#EFE9DC] via-[#F9F6F0] to-[#EFE9DC] bg-[length:200%_100%] animate-[shimmerSweep_1.4s_ease-in-out_infinite]'
      } ${className}`}
    />
  );
};
