import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { VisualKey } from '../types/furniture';

interface ProductVisualProps {
  visualKey?: VisualKey;
  photoUrl: string;
  alt: string;
  className?: string;
  accentHex?: string;
  mode?: 'studio' | 'spec';
  dimensions?: string;
  material?: string;
  eager?: boolean;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  photoUrl,
  alt,
  className = '',
  mode = 'studio',
  dimensions,
  material,
  eager = false,
}) => {
  const { t } = useApp();
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  if (mode === 'spec') {
    return (
      <div
        className={`relative flex flex-col justify-between bg-[#F6F2EA] border border-[#C5C8CC]/55 p-6 sm:p-8 text-[#20242B] ${className}`}
      >
        <div className="flex items-center justify-between border-b border-[#0B2D52]/15 pb-3">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B2D52]">
            {t.product.specSheetTitle}
          </span>
          <span className="text-xs font-medium text-[#20242B]/80 tabular-nums">
            {dimensions || t.product.specCustom}
          </span>
        </div>

        <div className="my-auto py-4 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-7 aspect-[4/3] overflow-hidden border border-[#C5C8CC]/50 bg-[#EFE9DC]">
            {!imgFailed ? (
              <img
                src={photoUrl}
                alt={alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[#0B2D52]/50">
                <ImageOff className="h-7 w-7" />
              </div>
            )}
          </div>
          <div className="sm:col-span-5 space-y-3 text-xs">
            <div className="border-b border-[#C5C8CC]/50 pb-2">
              <span className="block text-[10px] uppercase tracking-wider text-[#20242B]/65">
                {t.product.dimensionsLabel}
              </span>
              <strong className="mt-0.5 block text-sm font-semibold text-[#0B2D52] tabular-nums">
                {dimensions || t.product.specCustom}
              </strong>
            </div>
            <div className="border-b border-[#C5C8CC]/50 pb-2">
              <span className="block text-[10px] uppercase tracking-wider text-[#20242B]/65">
                {t.product.materialLabel}
              </span>
              <strong className="mt-0.5 block text-xs font-medium text-[#20242B]">
                {material || t.product.specDefaultMaterial}
              </strong>
            </div>
            <div>
              <span className="inline-block bg-[#0B2D52] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                {t.product.specStandard}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#0B2D52]/15 pt-3 flex items-center justify-between text-xs text-[#20242B]/80">
          <span className="truncate pr-4 font-medium">{alt}</span>
          <span className="shrink-0 font-semibold text-[#0B2D52]">{t.brand.location}</span>
        </div>
      </div>
    );
  }

  if (imgFailed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFE9DC] text-[#0B2D52] p-4 text-center ${className}`}
      >
        <ImageOff className="h-6 w-6 text-[#0B2D52]/55 mb-1.5" />
        <span className="font-display text-sm font-semibold text-[#0B2D52] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE9DC] ${className}`}>
      <img
        src={photoUrl}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setImgLoaded(true)}
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] ${
          imgLoaded ? 'opacity-100' : 'opacity-90'
        }`}
      />
    </div>
  );
};
