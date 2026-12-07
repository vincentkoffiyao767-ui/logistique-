import {useState} from 'react';
import {COMPANY_INFO} from '../config/company';
import {LANGUAGE_OPTIONS, useLanguage} from '../i18n/LanguageContext';
import type {LegalModalType} from '../types/logistics';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectServiceForQuote: (serviceTitle: string) => void;
  onOpenLegal: (type: LegalModalType) => void;
}

const SOCIAL_NETWORKS = ['LinkedIn', 'Facebook', 'Instagram', 'X'];

export function Footer({
  onNavigateSection,
  onSelectServiceForQuote,
  onOpenLegal,
}: FooterProps) {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const {lang, setLang, t} = useLanguage();

  const quickLinks = [
    {id: 'accueil', label: t.footer.quickLinks.accueil},
    {id: 'apropos', label: t.footer.quickLinks.apropos},
    {id: 'services', label: t.footer.quickLinks.services},
    {id: 'galerie', label: t.footer.quickLinks.galerie},
    {id: 'carrousel-transport', label: t.footer.quickLinks.carrousel},
    {id: 'destinations', label: t.footer.quickLinks.destinations},
    {id: 'suivi', label: t.footer.quickLinks.suivi},
    {id: 'devis', label: t.footer.quickLinks.devis},
    {id: 'contact', label: t.footer.quickLinks.contact},
  ];

  return (
    <footer className="border-t border-slate-800 bg-[#061326] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & presentation */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 text-base font-extrabold tracking-tight text-white">
              <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none">
                <rect width="32" height="32" rx="6" fill="#132D52" />
                <path
                  d="M7 22V10H11.5V15.2L16.8 10H22L15.4 16L22.5 22H17.1L11.5 16.8V22H7Z"
                  fill="#FFFFFF"
                />
                <rect x="21" y="10" width="4" height="4" rx="1" fill="#EA580C" />
              </svg>
              <span>{COMPANY_INFO.name}</span>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {t.footer.presentation}
            </p>

            <p className="mt-5 text-sm font-semibold text-orange-400">
              « {COMPANY_INFO.name} – {t.meta.slogan} »
            </p>

            {/* Social links */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t.footer.socialHeading}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SOCIAL_NETWORKS.map((network) => (
                  <button
                    key={network}
                    type="button"
                    onClick={() =>
                      setSocialNotice(
                        t.footer.socialNoticeTemplate.replace('{network}', network)
                      )
                    }
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-orange-500 hover:text-white"
                  >
                    {network}
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p className="mt-2.5 text-xs text-slate-400">{socialNotice}</p>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">{t.footer.quickLinksHeading}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.id);
                    }}
                    className="text-slate-300 transition-colors hover:text-orange-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">{t.footer.servicesHeading}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {t.services.items.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(svc.valueKey)}
                    className="text-start text-slate-300 transition-colors hover:text-orange-400"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordinates + Language switcher */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">{t.footer.coordinatesHeading}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>{t.meta.companyLocation}</li>
              <li>{t.meta.addressPlaceholder}</li>
              <li>{t.footer.phonePrefix} {t.meta.phonePlaceholder}</li>
              <li>{t.footer.whatsappPrefix} {t.meta.whatsappPlaceholder}</li>
              <li>{t.footer.emailPrefix} {t.meta.emailPlaceholder}</li>
            </ul>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t.nav.languageLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = opt.code === lang;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-orange-500 bg-[#D94E0B] text-white'
                          : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. {t.footer.copyrightRights}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('mentions')}
              className="text-slate-300 transition-colors hover:text-white"
            >
              {t.footer.legalMentions}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('confidentialite')}
              className="text-slate-300 transition-colors hover:text-white"
            >
              {t.footer.privacyPolicy}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
