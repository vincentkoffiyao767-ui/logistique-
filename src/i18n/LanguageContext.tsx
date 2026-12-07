import {createContext, useContext, useEffect, useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import {fr} from './fr';
import {en} from './en';
import {ar} from './ar';
import {zh} from './zh';
import type {LanguageCode, LanguageOption, TranslationDictionary} from './types';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {code: 'fr', shortLabel: 'FR', nativeName: 'Français', dir: 'ltr'},
  {code: 'en', shortLabel: 'EN', nativeName: 'English', dir: 'ltr'},
  {code: 'ar', shortLabel: 'AR', nativeName: 'العربية', dir: 'rtl'},
  {code: 'zh', shortLabel: '中文', nativeName: '中文 (普通话)', dir: 'ltr'},
];

const DICTIONARIES: Record<LanguageCode, TranslationDictionary> = {
  fr,
  en,
  ar,
  zh,
};

const STORAGE_KEY = 'klt_language_v1';

function detectInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en' || saved === 'ar' || saved === 'zh') {
      return saved;
    }
  } catch {
    // Storage unavailable
  }
  return 'fr';
}

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: TranslationDictionary;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [lang, setLangState] = useState<LanguageCode>(detectInitialLanguage);

  const setLang = (next: LanguageCode) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    const option = LANGUAGE_OPTIONS.find((item) => item.code === lang) ?? LANGUAGE_OPTIONS[0];
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    document.documentElement.dir = option.dir;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: DICTIONARIES[lang],
      isRtl: lang === 'ar',
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
