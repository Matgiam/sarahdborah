import type { Locale } from "./i18n";
import type { SiteContent } from "./cms-types";
import { absolute, pagePaths, type PageKey } from "./seo";
import { splitShows } from "./content";

/** Stable node id so every page can point at the same artist entity. */
export const artistId = absolute("/#artist");
const siteId = absolute("/#website");

type Json = Record<string, unknown>;

const imageFor = (content: SiteContent) => content.images.hero.src;

export function artistSchema(lang: Locale, content: SiteContent): Json {
  const dict = content.dict[lang];
  const { artist, releases } = content;

  return {
    "@type": "MusicGroup",
    "@id": artistId,
    name: artist.name,
    alternateName: "Sarah Dborah",
    url: absolute(`/${lang}`),
    image: absolute(imageFor(content)),
    description: dict.meta.home.description,
    genre: ["Gospel", "Worship", "Christian"],
    email: `mailto:${artist.emails.booking}`,
    sameAs: artist.social.map((s) => s.href),
    album: releases.map((release) => ({
      "@type": "MusicAlbum",
      name: release.title,
      datePublished: release.year,
      image: absolute(release.cover),
      albumProductionType:
        release.kind.en === "Single"
          ? "https://schema.org/SingleRelease"
          : "https://schema.org/StudioAlbum",
      byArtist: { "@id": artistId },
      ...(release.link ? { sameAs: release.link } : {}),
      ...(release.tracks
        ? {
            track: release.tracks.map((name) => ({
              "@type": "MusicRecording",
              name,
              byArtist: { "@id": artistId },
            })),
          }
        : {}),
    })),
  };
}

export function websiteSchema(lang: Locale, content: SiteContent): Json {
  return {
    "@type": "WebSite",
    "@id": siteId,
    url: absolute(`/${lang}`),
    name: `${content.artist.name} — ${content.dict[lang].footer.tagline}`,
    inLanguage: lang,
    publisher: { "@id": artistId },
  };
}

export function breadcrumbSchema(
  lang: Locale,
  page: PageKey,
  label: string,
  content: SiteContent,
): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: content.dict[lang].nav.home,
        item: absolute(`/${lang}`),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: absolute(`/${lang}${pagePaths[page]}`),
      },
    ],
  };
}

export function videoSchemas(lang: Locale, content: SiteContent): Json[] {
  return content.videos.map((video) => ({
    "@type": "VideoObject",
    name: `${content.artist.name} — ${video.title}`,
    description: video.description[lang],
    thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
    uploadDate: video.uploadDate,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
    publisher: { "@id": artistId },
  }));
}

export function gallerySchema(lang: Locale, content: SiteContent): Json {
  return {
    "@type": "ImageGallery",
    name: content.dict[lang].meta.gallery.title,
    inLanguage: lang,
    about: { "@id": artistId },
    image: content.photos.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: absolute(photo.src),
      width: photo.width,
      height: photo.height,
      caption: photo.alt[lang],
      ...(photo.credit ? { creditText: photo.credit } : {}),
    })),
  };
}

/**
 * Only upcoming dates are marked up. Emitting Event data for shows that
 * happened years ago adds nothing and fills Search Console with
 * "event has already taken place" notices.
 */
export function eventSchemas(lang: Locale, content: SiteContent): Json[] {
  const { upcoming } = splitShows(content.shows);

  return upcoming.map((show) => ({
    "@type": "MusicEvent",
    name: `${content.artist.name} — ${show.venue}`,
    startDate: show.time ? `${show.date}T${show.time}` : show.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    performer: { "@id": artistId },
    organizer: { "@id": artistId },
    inLanguage: lang,
    location: {
      "@type": "Place",
      name: show.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: show.city,
        addressCountry: "BE",
      },
    },
  }));
}

export function contactSchema(lang: Locale, content: SiteContent): Json {
  const dict = content.dict[lang];
  return {
    "@type": "ContactPage",
    name: dict.meta.contact.title,
    inLanguage: lang,
    about: { "@id": artistId },
    mainEntity: {
      "@id": artistId,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "booking",
          email: content.artist.emails.booking,
          availableLanguage: ["fr", "en"],
        },
        {
          "@type": "ContactPoint",
          contactType: "press",
          email: content.artist.emails.press,
          availableLanguage: ["fr", "en"],
        },
      ],
    },
  };
}

/** Wraps nodes into a single @graph document — one script tag per page. */
export function graph(nodes: Json[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  });
}
