import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  getLanguageMeta,
  getTranslations,
  resolveInitialLanguage,
  type LanguageCode,
  type LanguageMeta,
  type PortfolioTranslations,
} from '../i18n/translations';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  languageMeta: LanguageMeta;
  isRtl: boolean;
  t: PortfolioTranslations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') {
    return DEFAULT_LANGUAGE;
  }

  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    stored = null;
  }

  return resolveInitialLanguage(stored, window.navigator?.language);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(readInitialLanguage);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch {
      // Ignore storage quota / private-mode restrictions
    }
  }, []);

  const languageMeta = useMemo(() => getLanguageMeta(language), [language]);
  const t = useMemo(() => getTranslations(language), [language]);
  const isRtl = languageMeta.dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = languageMeta.code;
    document.documentElement.dir = languageMeta.dir;
  }, [languageMeta]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      languageMeta,
      isRtl,
      t,
    }),
    [language, setLanguage, languageMeta, isRtl, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
