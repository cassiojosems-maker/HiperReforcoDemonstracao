import { useEffect, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { PRIVACY_MODAL_TEXT } from '../utils/links';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D37]/65 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-modal-title"
        className="animate-modal-panel w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-[#1F2937] shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#14294B]/10 text-[#14294B]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2
              id="privacy-modal-title"
              className="text-xl font-bold text-[#14294B]"
            >
              Privacidade
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de privacidade"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-[#14294B] transition-colors hover:bg-slate-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-base leading-relaxed text-[#1F2937]">
          {PRIVACY_MODAL_TEXT}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#14294B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3A68]"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
