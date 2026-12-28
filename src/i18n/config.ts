export const locales = [
  'en', 'de', 'fr', 'es', 'it', 'nl', 'pl', 'pt', 'pt-BR', 'tr', 'ru', 'ja', 'ko', 'zh', 'uk',
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: '🇺🇸 English',
  de: '🇩🇪 Deutsch',
  fr: '🇫🇷 Français',
  es: '🇪🇸 Español',
  it: '🇮🇹 Italiano',
  nl: '🇳🇱 Nederlands',
  pl: '🇵🇱 Polski',
  pt: '🇵🇹 Português',
  'pt-BR': '🇧🇷 Português (Brasil)',
  tr: '🇹🇷 Türkçe',
  ru: '🇷🇺 Русский',
  ja: '🇯🇵 日本語',
  ko: '🇰🇷 한국어',
  zh: '🇨🇳 中文',
  uk: '🇺🇦 Українська',
};

// Open Graph expects language_TERRITORY (e.g. en_US); hreflang uses the bare language code.
export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
  fr: 'fr_FR',
  es: 'es_ES',
  it: 'it_IT',
  nl: 'nl_NL',
  pl: 'pl_PL',
  pt: 'pt_PT',
  'pt-BR': 'pt_BR',
  tr: 'tr_TR',
  ru: 'ru_RU',
  ja: 'ja_JP',
  ko: 'ko_KR',
  zh: 'zh_CN',
  uk: 'uk_UA',
};

// Astro builds every page as a directory with index.html, so the served URL (and the one in
// sitemap.xml, RSS and llms.txt) ends in a slash. Canonical and hreflang must use the same form.
export function withTrailingSlash(path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}

export const localeLangCodes: Record<Locale, string> = {
  en: 'en',
  de: 'de',
  fr: 'fr',
  es: 'es',
  it: 'it',
  nl: 'nl',
  pl: 'pl',
  pt: 'pt',
  'pt-BR': 'pt-BR',
  tr: 'tr',
  ru: 'ru',
  ja: 'ja',
  ko: 'ko',
  zh: 'zh',
  uk: 'uk',
};

export function getLocalePath(locale: Locale, path: string = ''): string {
  // Normalize the input path to strip leading/trailing slashes for route matching
  const cleanPath = path.replace(/^\/+/, '').replace(/\/+$/, '');

  // Identify if the page is a legal/special page
  const isPrivacy = cleanPath === 'privacy' || cleanPath === 'de/datenschutz' || cleanPath === 'datenschutz';
  const isLegal = cleanPath === 'legal' || cleanPath === 'imprint' || cleanPath === 'de/impressum' || cleanPath === 'impressum';

  if (isPrivacy) {
    if (locale === 'de') {
      return '/de/datenschutz/';
    } else {
      return '/privacy/'; // No localized prefix for other languages (e.g. /fr/privacy doesn't exist)
    }
  }

  if (isLegal) {
    return '/legal/';
  }

  // Default routing for normal pages
  const base = locale === defaultLocale ? '' : `/${locale}`;
  return `${base}/${path}`.replace(/\/+/g, '/').replace(/\/$/, '') || '/';
}
