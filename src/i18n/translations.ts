import { en } from './locales/en';
import { hi, ta } from './locales/indic';
import { de, es, fr } from './locales/european';
import { ar, ja, zh } from './locales/global';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  getLanguageMeta,
  isSupportedLanguage,
  resolveInitialLanguage,
  type CredentialId,
  type EducationId,
  type ExperienceId,
  type LanguageCode,
  type LanguageMeta,
  type PortfolioTranslations,
  type ProjectId,
} from './types';

export {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  getLanguageMeta,
  isSupportedLanguage,
  resolveInitialLanguage,
  type CredentialId,
  type EducationId,
  type ExperienceId,
  type LanguageCode,
  type LanguageMeta,
  type PortfolioTranslations,
  type ProjectId,
};

export const TRANSLATIONS: Record<LanguageCode, PortfolioTranslations> = {
  en,
  ta,
  hi,
  es,
  fr,
  de,
  ar,
  zh,
  ja,
};

export function getTranslations(language: LanguageCode): PortfolioTranslations {
  return TRANSLATIONS[language] ?? TRANSLATIONS[DEFAULT_LANGUAGE];
}
