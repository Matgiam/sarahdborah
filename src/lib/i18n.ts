export const locales = ["fr", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Bilingual string pair used throughout the structured content. */
export type I18nText = Record<Locale, string>;

export function t(text: I18nText, lang: Locale): string {
  return text[lang];
}

/** Builds an in-site path for a locale, e.g. href("en", "/music") -> "/en/music" */
export function href(lang: Locale, path = ""): string {
  return `/${lang}${path}`;
}

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};
