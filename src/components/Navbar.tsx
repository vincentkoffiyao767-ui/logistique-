import {useState} from 'react';
import {Globe, Menu, X} from 'lucide-react';
import {COMPANY_INFO} from '../config/company';
import {LANGUAGE_OPTIONS, useLanguage} from '../i18n/LanguageContext';
import type {LanguageCode} from '../i18n/types';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({onNavigateSection}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {lang, setLang, t} = useLanguage();

  const navLinks = [
    {id: 'accueil', label: t.nav.links.accueil},
    {id: 'apropos', label: t.nav.links.apropos},
    {id: 'services', label: t.nav.links.services},
    {id: 'destinations', label: t.nav.links.destinations},
    {id: 'suivi', label: t.nav.links.suivi},
    {id: 'contact', label: t.nav.links.contact},
  ];

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#accueil"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('accueil');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-sm font-extrabold tracking-tight text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 sm:text-base xl:text-lg"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="h-7 w-7 shrink-0"
            fill="none"
          >
            <rect width="32" height="32" rx="6" fill="#0B1F3A" />
            <path d="M7 22V10H11.5V15.2L16.8 10H22L15.4 16L22.5 22H17.1L11.5 16.8V22H7Z" fill="#FFFFFF" />
            <rect x="21" y="10" width="4" height="4" rx="1" fill="#EA580C" />
          </svg>
          <span>{COMPANY_INFO.name}</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label={t.nav.ariaLabel}
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-sm font-medium text-slate-700 transition-colors hover:border-orange-600 hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
          <label className="relative hidden items-center sm:inline-flex">
            <Globe
              aria-hidden="true"
              className="pointer-events-none absolute start-2.5 h-4 w-4 text-slate-500"
            />
            <select
              aria-label={t.nav.languageLabel}
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              className="h-10 cursor-pointer appearance-none rounded-lg border border-slate-200 bg-slate-50 py-1.5 ps-8 pe-6 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-slate-300 focus:border-[#0B1F3A] focus:outline-none"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.shortLabel} · {opt.nativeName}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => handleLinkClick('devis')}
            className="hidden whitespace-nowrap shrink-0 rounded-lg bg-[#D94E0B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] sm:inline-flex"
          >
            {t.nav.ctaQuote}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B1F3A] transition-colors hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label={t.nav.mobileAriaLabel} className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 transition-colors hover:bg-slate-50 hover:text-[#0B1F3A]"
              >
                {item.label}
              </a>
            ))}

            {/* Language selector in mobile drawer */}
            <div className="mt-3 border-t border-slate-100 pt-3">
              <p className="mb-2 flex items-center gap-1.5 px-1 text-xs font-semibold text-slate-500">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {t.nav.languageLabel}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = opt.code === lang;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{opt.shortLabel}</span>
                      <span className="opacity-80">· {opt.nativeName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('devis')}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#D94E0B] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#C2410C]"
            >
              {t.nav.ctaQuote}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
