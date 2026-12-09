import { useState } from 'react';
import { BRAND_NAME, LOGO_PATH } from '../utils/links';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'home' | 'lg' | 'xl';
  onDark?: boolean;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'home' | 'lg' | 'xl', string> = {
  sm: 'h-10 w-10',
  md: 'h-14 w-14',
  home: 'h-14 w-14 sm:h-[72px] sm:w-[72px]',
  lg: 'h-20 w-20',
  xl: 'h-28 w-28 sm:h-32 sm:w-32',
};

export function BrandLogo({ size = 'sm', onDark = false }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-xl font-bold ${
          SIZE_CLASSES[size]
        } ${
          onDark
            ? 'bg-white text-[#14294B]'
            : 'bg-[#14294B] text-white'
        }`}
      >
        HR
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl ${
        onDark
          ? 'bg-white p-0.5 shadow-sm'
          : 'bg-white border border-slate-200/80 shadow-2xs'
      } ${SIZE_CLASSES[size]}`}
    >
      <img
        src={LOGO_PATH}
        alt={`Logotipo do ${BRAND_NAME}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full scale-105 object-contain"
      />
    </span>
  );
}
