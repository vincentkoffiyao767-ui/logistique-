import {useEffect} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, PackageSearch, Truck, X} from 'lucide-react';
import {COMPANY_INFO} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function WelcomeModal({open, onClose, onNavigateSection}: WelcomeModalProps) {
  const {t} = useLanguage();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleAction = (sectionId: string) => {
    onClose();
    setTimeout(() => {
      onNavigateSection(sectionId);
    }, 120);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-popup-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061326]/75 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.97, y: 8}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Navy Top Header Band */}
            <div className="bg-[#0B1F3A] px-6 py-6 text-white sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 36"
                    className="h-9 w-9 shrink-0"
                    fill="none"
                  >
                    <rect width="36" height="36" rx="7" fill="#132D52" />
                    <path
                      d="M8 25V11H13V16.8L19 11H24.8L17.4 17.8L25.4 25H19.4L13 18.7V25H8Z"
                      fill="#FFFFFF"
                    />
                    <rect x="23.5" y="11" width="4.5" height="4.5" rx="1" fill="#EA580C" />
                  </svg>
                  <div>
                    <p className="text-xs font-medium text-orange-400">
                      {t.meta.companyLocation} · {t.meta.sector}
                    </p>
                    <h2 id="welcome-popup-title" className="text-lg font-extrabold tracking-tight sm:text-xl">
                      {t.welcome.title}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.welcome.closeAria}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-6 sm:px-8 sm:py-7">
              <p className="text-base font-semibold text-[#0B1F3A]">
                « {t.meta.slogan} »
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {t.welcome.description}
              </p>

              {/* Quick actions */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleAction('devis')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D94E0B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
                >
                  {t.welcome.ctaQuote}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handleAction('suivi')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0B1F3A] hover:bg-slate-50"
                >
                  <PackageSearch className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
                  {t.welcome.ctaTracking}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => handleAction('services')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#C2410C]"
                >
                  <Truck className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
                  {t.welcome.ctaServices}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-medium text-slate-500 underline-offset-4 hover:text-[#0B1F3A] hover:underline"
                >
                  {t.welcome.ctaContinue}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
