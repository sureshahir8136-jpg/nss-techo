import { useState } from 'react';
import { LOGO_CONFIG } from '../data/siteData';

interface LogoSlotProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function NssTechoLogoSlot({
  variant = 'light',
  size = 'md',
  className = '',
}: LogoSlotProps) {
  const [imgError, setImgError] = useState(false);

  const heightClass =
    size === 'sm' ? 'h-11' : size === 'lg' ? 'h-20' : 'h-16';
  const placeholderBoxClass =
    size === 'sm'
      ? 'h-11 min-w-[84px] px-2.5 text-[10px]'
      : size === 'lg'
        ? 'h-20 min-w-[120px] px-3.5 text-xs'
        : 'h-16 min-w-[96px] px-3 text-[11px]';

  if (LOGO_CONFIG.nssTechoLogoUrl && !imgError) {
    return (
      <div
        className={`inline-flex items-center justify-center shrink-0 ${heightClass} ${
          variant === 'dark'
            ? 'rounded-xl bg-white p-1.5 shadow-sm'
            : 'rounded-lg bg-white/90 p-0.5'
        } ${className}`}
      >
        <img
          src={LOGO_CONFIG.nssTechoLogoUrl}
          alt={LOGO_CONFIG.nssTechoAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-auto max-w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex flex-col items-center justify-center rounded-xl border border-dashed shrink-0 leading-tight font-medium tracking-wide select-none ${placeholderBoxClass} ${
        variant === 'dark'
          ? 'border-white/40 bg-white/10 text-sky-100'
          : 'border-[#1769D2]/40 bg-[#EAF4FF]/80 text-[#0B1F46]'
      } ${className}`}
      title="Replace with official NSS Techo logo image in src/data/siteData.ts"
      aria-label="NSS Techo Official Logo Placeholder"
    >
      <span className="font-semibold uppercase whitespace-nowrap">NSS Techo</span>
      <span className="text-[9px] opacity-75 whitespace-nowrap">Logo Slot</span>
    </div>
  );
}

export function MsuBarodaLogoSlot({
  variant = 'light',
  size = 'md',
  className = '',
}: LogoSlotProps) {
  const [imgError, setImgError] = useState(false);

  const heightClass =
    size === 'sm' ? 'h-11' : size === 'lg' ? 'h-20' : 'h-16';
  const placeholderBoxClass =
    size === 'sm'
      ? 'h-11 min-w-[88px] px-2.5 text-[10px]'
      : size === 'lg'
        ? 'h-20 min-w-[132px] px-3.5 text-xs'
        : 'h-16 min-w-[104px] px-3 text-[11px]';

  if (LOGO_CONFIG.msuBarodaLogoUrl && !imgError) {
    return (
      <div
        className={`inline-flex items-center justify-center shrink-0 ${heightClass} ${
          variant === 'dark'
            ? 'rounded-xl bg-white p-1.5 shadow-sm'
            : 'rounded-lg bg-white/95 p-0.5'
        } ${className}`}
      >
        <img
          src={LOGO_CONFIG.msuBarodaLogoUrl}
          alt={LOGO_CONFIG.msuBarodaAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-auto max-w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex flex-col items-center justify-center rounded-xl border border-dashed shrink-0 leading-tight font-medium tracking-wide select-none ${placeholderBoxClass} ${
        variant === 'dark'
          ? 'border-white/40 bg-white/10 text-sky-100'
          : 'border-[#0B1F46]/30 bg-white/80 text-[#0B1F46]'
      } ${className}`}
      title="Replace with official MSU Baroda university logo image in src/data/siteData.ts"
      aria-label="MSU Baroda Official Logo Placeholder"
    >
      <span className="font-semibold uppercase whitespace-nowrap">MSU Baroda</span>
      <span className="text-[9px] opacity-75 whitespace-nowrap">University Logo</span>
    </div>
  );
}
