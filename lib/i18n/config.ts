export const locales = ["en", "fr", "de", "es", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export interface LocaleInfo {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  ogLocale: string;
}

export const localeMeta: Record<Locale, LocaleInfo> = {
  en: { code: "en", shortLabel: "EN", nativeName: "English", ogLocale: "en_US" },
  fr: { code: "fr", shortLabel: "FR", nativeName: "Français", ogLocale: "fr_FR" },
  de: { code: "de", shortLabel: "DE", nativeName: "Deutsch", ogLocale: "de_DE" },
  es: { code: "es", shortLabel: "ES", nativeName: "Español", ogLocale: "es_ES" },
  zh: { code: "zh", shortLabel: "中文", nativeName: "简体中文", ogLocale: "zh_CN" },
};

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.zakitours.com"
  ).replace(/\/$/, "");
}

export function buildSeoAlternates(locale: Locale, subPath = "") {
  const base = getSiteUrl();
  const normalized = subPath
    ? subPath.startsWith("/")
      ? subPath
      : `/${subPath}`
    : "";
  const languages: Record<string, string> = {};

  for (const loc of locales) {
    languages[loc] = `${base}/${loc}${normalized}`;
  }
  languages["x-default"] = `${base}/${defaultLocale}${normalized}`;

  return {
    canonical: `${base}/${locale}${normalized}`,
    languages,
  };
}
