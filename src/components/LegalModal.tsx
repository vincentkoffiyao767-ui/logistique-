import {useEffect} from 'react';
import {X} from 'lucide-react';
import {COMPANY_INFO} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import type {LegalModalType} from '../types/logistics';

interface LegalModalProps {
  activeModal: LegalModalType;
  onClose: () => void;
}

export function LegalModal({activeModal, onClose}: LegalModalProps) {
  const {t} = useLanguage();

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const isMentions = activeModal === 'mentions';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 id="legal-modal-title" className="text-xl font-extrabold text-[#0B1F3A]">
            {isMentions ? t.legal.mentionsTitle : t.legal.privacyTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.legal.closeAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#0B1F3A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
          {isMentions ? (
            <>
              <p>
                <strong>{t.legal.mentionsParagraphs.editorLabel}</strong> {COMPANY_INFO.name} —{' '}
                {t.legal.mentionsParagraphs.editorBody} {t.meta.companyLocation}.
              </p>
              <p>
                <strong>{t.legal.mentionsParagraphs.addressLabel}</strong> {t.meta.addressPlaceholder}
              </p>
              <p>
                <strong>{t.legal.mentionsParagraphs.contactLabel}</strong>{' '}
                {t.legal.mentionsParagraphs.phonePrefix} {t.meta.phonePlaceholder} ·{' '}
                {t.legal.mentionsParagraphs.emailPrefix} {t.meta.emailPlaceholder}
              </p>
              <p>
                <strong>{t.legal.mentionsParagraphs.idsLabel}</strong>{' '}
                {t.legal.mentionsParagraphs.idsBody}
              </p>
              <p>
                <strong>{t.legal.mentionsParagraphs.ipLabel}</strong>{' '}
                {t.legal.mentionsParagraphs.ipBody} {COMPANY_INFO.name}.
              </p>
            </>
          ) : (
            <>
              <p>
                {COMPANY_INFO.name} {t.legal.privacyParagraphs.intro}
              </p>
              <p>
                <strong>{t.legal.privacyParagraphs.dataLabel}</strong>{' '}
                {t.legal.privacyParagraphs.dataBody}
              </p>
              <p>
                <strong>{t.legal.privacyParagraphs.mapsLabel}</strong>{' '}
                {t.legal.privacyParagraphs.mapsBodyBefore}{' '}
                <a
                  href="https://maps.google.com/help/terms_maps/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C2410C] underline"
                >
                  {t.legal.privacyParagraphs.mapsTermsText}
                </a>{' '}
                {t.legal.privacyParagraphs.mapsBodyMiddle}{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C2410C] underline"
                >
                  {t.legal.privacyParagraphs.mapsPrivacyText}
                </a>
                .
              </p>
              <p>
                <strong>{t.legal.privacyParagraphs.rightsLabel}</strong>{' '}
                {t.legal.privacyParagraphs.rightsBody}
              </p>
            </>
          )}
        </div>

        <div className="mt-7 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#132D52]"
          >
            {t.legal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
