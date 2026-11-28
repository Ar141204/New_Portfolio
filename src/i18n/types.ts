import type { ProjectCategory, SkillGroupId } from '../data/portfolioData';
import type { CredentialDeckCategory } from '../utils/portfolioLogic';

export type LanguageCode =
  | 'en'
  | 'ta'
  | 'hi'
  | 'es'
  | 'fr'
  | 'de'
  | 'ar'
  | 'zh'
  | 'ja';

export interface LanguageMeta {
  code: LanguageCode;
  shortCode: string;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}

export const DEFAULT_LANGUAGE: LanguageCode = 'en';
export const LANGUAGE_STORAGE_KEY = 'ar_portfolio_lang';

export const SUPPORTED_LANGUAGES: readonly LanguageMeta[] = [
  {
    code: 'en',
    shortCode: 'EN',
    nativeName: 'English',
    englishName: 'English',
    dir: 'ltr',
  },
  {
    code: 'ta',
    shortCode: 'TA',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    dir: 'ltr',
  },
  {
    code: 'hi',
    shortCode: 'HI',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    dir: 'ltr',
  },
  {
    code: 'es',
    shortCode: 'ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    dir: 'ltr',
  },
  {
    code: 'fr',
    shortCode: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    dir: 'ltr',
  },
  {
    code: 'de',
    shortCode: 'DE',
    nativeName: 'Deutsch',
    englishName: 'German',
    dir: 'ltr',
  },
  {
    code: 'ar',
    shortCode: 'AR',
    nativeName: 'العربية',
    englishName: 'Arabic',
    dir: 'rtl',
  },
  {
    code: 'zh',
    shortCode: 'ZH',
    nativeName: '中文',
    englishName: 'Chinese',
    dir: 'ltr',
  },
  {
    code: 'ja',
    shortCode: 'JA',
    nativeName: '日本語',
    englishName: 'Japanese',
    dir: 'ltr',
  },
] as const;

export type ProjectId =
  | 'verivault'
  | 'skyray-holidays'
  | 'water-quality-forecast'
  | 'traffic-density-analyzer';

export type ExperienceId =
  | 'vyntrix-technologies'
  | 'kuttypixel'
  | 'blue-screen-club'
  | 'tnpl';

export type EducationId = 'hits' | 'raj-matric';

export type CredentialId =
  | 'indian-patent-202641046843'
  | 'intellithon-2025'
  | 'azure-ai'
  | 'cybersecurity-aicte'
  | 'sql-advanced'
  | 'guvi-python'
  | 'guvi-html-css';

export interface LocalizedProjectCopy {
  subtitle: string;
  summary: string;
  architecture: string;
  highlights: [string, string, string];
  pipelineSteps?: [
    { title: string; detail: string },
    { title: string; detail: string },
    { title: string; detail: string },
  ];
}

export interface LocalizedExperienceCopy {
  role: string;
  mode: string;
  period: string;
  summary: string;
  deliverables: [string, string, string];
}

export interface PortfolioTranslations {
  nav: {
    subtitle: string;
    links: {
      projects: string;
      about: string;
      experience: string;
      skills: string;
      credentials: string;
    };
    ctaPrefix: string;
    ctaVerbs: [string, string, string];
    ctaSuffix: string;
    mobileCta: string;
    languageButtonLabel: string;
    languageMenuLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    degreeTag: string;
    patentTag: string;
    location: string;
    availability: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    intro: string;
    checklist: [string, string, string];
    exploreCta: string;
    resumeCta: string;
    role: string;
    metrics: [string, string, string, string];
    marqueeItems: [string, string, string, string, string, string, string];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    noteTop: string;
    noteBottom: string;
    filterAriaLabel: string;
    categories: Record<ProjectCategory, string>;
    minReadSuffix: string;
    inspectCta: string;
    openLiveCta: string;
    viewSourceCta: string;
    inDevelopment: string;
    statusBadges: {
      'IN DEVELOPMENT': string;
      'LIVE CLIENT DEPLOYMENT': string;
      'LIVE DEPLOYMENT': string;
    };
    modal: {
      caseStudy: string;
      systemArchitecture: string;
      stage: string;
      keyOutcomes: string;
      techStack: string;
      openLiveDemo: string;
      sourceOnGithub: string;
      requestPrivateDemo: string;
      closeDossier: string;
    };
    items: Record<ProjectId, LocalizedProjectCopy>;
  };
  about: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    bio: string;
    pillarBadge: string;
    pillars: [
      { title: string; detail: string },
      { title: string; detail: string },
      { title: string; detail: string },
      { title: string; detail: string },
    ];
  };
  experience: {
    eyebrow: string;
    heading: string;
    educationEyebrow: string;
    educationHeading: string;
    roles: Record<ExperienceId, LocalizedExperienceCopy>;
    education: Record<
      EducationId,
      {
        degree: string;
        metricLabel: string;
        metricValue: string;
      }
    >;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    marqueeCountLabel: string;
    marqueeHint: string;
    marqueePausedHint: string;
    pause: string;
    resume: string;
    filterAriaLabel: string;
    tabs: Record<SkillGroupId, string>;
    sheetLabel: string;
    toolsUnit: string;
    groups: Record<
      Exclude<SkillGroupId, 'All'>,
      { title: string; description: string }
    >;
  };
  github: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    last12m: string;
    contributionsLast12m: string;
    contributionsYear: string;
    less: string;
    more: string;
    errorMessage: string;
  };
  credentials: {
    eyebrow: string;
    heading: string;
    noteTop: string;
    noteBottom: string;
    filterAriaLabel: string;
    categories: Record<CredentialDeckCategory, string>;
    backTop: string;
    backBottom: string;
    nextTop: string;
    nextBottom: string;
    prevShort: string;
    nextShort: string;
    pauseDeck: string;
    resumeDeck: string;
    patentArchitecture: string;
    ipIndiaSearch: string;
    verifyCredential: string;
    dossier: {
      filingAuthority: string;
      copyAppNo: string;
      copied: string;
      technicalAbstract: string;
      hybridArchitecture: string;
      step: string;
      verifyHintPrefix: string;
      verifyHintSuffix: string;
      verifyPortalLabel: string;
      closeDossier: string;
    };
    items: Record<
      CredentialId,
      { category: string; title: string; description: string }
    >;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    topicLabel: string;
    topicPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    sendingButton: string;
    deliveredTitle: string;
    deliveredThanks: string;
    deliveredViaEmail: string;
    deliveredViaInbox: string;
    deliveredOutro: string;
    sendAnother: string;
    openMailCopy: string;
    chatTop: string;
    chatBottom: string;
    chatDesc: string;
    copy: string;
    copied: string;
    downloadResume: string;
    demoRequestSuffix: string;
  };
  footer: {
    focus: string;
    email: string;
    github: string;
    linkedin: string;
    copyrightSuffix: string;
    top: string;
    backToTopAria: string;
  };
}

export function isSupportedLanguage(
  value: string | null | undefined
): value is LanguageCode {
  if (!value) return false;
  return SUPPORTED_LANGUAGES.some((lang) => lang.code === value);
}

export function getLanguageMeta(code: LanguageCode): LanguageMeta {
  return (
    SUPPORTED_LANGUAGES.find((lang) => lang.code === code) ??
    SUPPORTED_LANGUAGES[0]
  );
}

export function resolveInitialLanguage(
  storedValue?: string | null,
  browserLocale?: string | null
): LanguageCode {
  if (isSupportedLanguage(storedValue)) {
    return storedValue;
  }

  if (browserLocale) {
    const normalized = browserLocale.trim().toLowerCase();
    if (isSupportedLanguage(normalized)) {
      return normalized;
    }
    const baseCode = normalized.split(/[-_]/)[0];
    if (isSupportedLanguage(baseCode)) {
      return baseCode;
    }
  }

  return DEFAULT_LANGUAGE;
}
