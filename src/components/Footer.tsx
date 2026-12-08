import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import type { Audience } from '../types/landing';
import {
  BRAND_NAME,
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  DISCLAIMER_TEXT,
  FIXED_DESCRIPTOR,
  LOCATION_TEXT,
  WHATSAPP_DISPLAY,
} from '../utils/links';
import { BrandLogo } from './BrandLogo';
import { PrivacyModal } from './PrivacyModal';

interface FooterProps {
  audience?: Audience | 'geral';
}

export function Footer({ audience = 'geral' }: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const { search } = useLocation();
  const whatsappUrl = buildWhatsAppUrl(audience, search);

  return (
    <footer className="border-t border-white/10 bg-[#14294B] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" onDark />
              <div>
                <p className="text-xl font-extrabold tracking-tight text-white">
                  {BRAND_NAME}
                </p>
                <p className="mt-0.5 text-sm leading-snug text-slate-200">
                  {FIXED_DESCRIPTOR}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-300">{LOCATION_TEXT}</p>
          </div>

          <div className="flex flex-col gap-2.5 text-sm text-slate-200 md:items-end md:text-right">
            <p>
              E-mail:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              WhatsApp:{' '}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Privacidade
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-6 text-xs leading-relaxed text-slate-300 sm:flex sm:items-center sm:justify-between">
          <p>{DISCLAIMER_TEXT}</p>
          <p className="mt-2 sm:mt-0">
            © {new Date().getFullYear()} {BRAND_NAME}
          </p>
        </div>
      </div>

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </footer>
  );
}
