import type { Metadata } from "next";

import { locales, defaultLocale, type Locale } from "./i18n";
import { siteUrl } from "./site";
import { getDictionary, type Dictionary } from "./dictionaries";

export type PageKey =
  | "home"
  | "bio"
  | "music"
  | "gallery"
  | "video"
  | "shows"
  | "contact";

export const pagePaths: Record<PageKey, string> = {
  home: "",
  bio: "/bio",
  music: "/music",
  gallery: "/gallery",
  video: "/video",
  shows: "/shows",
  contact: "/contact",
};

const ogLocale: Record<Locale, string> = { fr: "fr_BE", en: "en_GB" };

/**
 * Full metadata for one page in one language: canonical, hreflang for every
 * locale plus x-default, Open Graph and Twitter. Every page goes through
 * here so no route is left with only half a set of tags.
 *
 * `dict` is passed by pages so the metadata follows the text saved in the CMS.
 */
export function pageMetadata(
  lang: Locale,
  page: PageKey,
  dict: Dictionary = getDictionary(lang),
): Metadata {
  const meta = dict.meta[page];
  const path = pagePaths[page];
  const url = `/${lang}${path}`;

  return {
    // The home title is already complete; the layout template would
    // otherwise append the artist's name to it twice.
    title: page === "home" ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/${defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Sarah Dborah",
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      title: meta.title,
      description: meta.description,
      url,
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: "Sarah Dborah — Louange & adoration",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og.jpg"],
    },
  };
}

/** Absolute URL for structured data, which may not use relative paths. */
export function absolute(path: string): string {
  return new URL(path, siteUrl).toString();
}
