import type { I18nText } from "./i18n";

/* ------------------------------------------------------------------ */
/*  Artist facts                                                       */
/* ------------------------------------------------------------------ */

export type SocialLink = {
  label: string;
  href: string;
};

export type Artist = {
  name: string;
  origin: string;
  emails: {
    booking: string;
    management: string;
    press: string;
  };
  social: SocialLink[];
  spotifyArtistId: string;
  spotifyEmbed: string;
  donationUrl: string;
};

export const artist: Artist = {
  name: "Sarah Dborah",
  origin: "Belgium",
  emails: {
    booking: "contact@sarahdborah.com",
    management: "contact@sarahdborah.com",
    press: "contact@sarahdborah.com",
  },
  social: [
    {
      label: "Linktree",
      href: "https://linktr.ee/sarahdborah",
    },
    {
      label: "Spotify",
      href: "https://open.spotify.com/intl-fr/artist/6cW8w9vJFQhSMLzQAagd8J",
    },
    {
      label: "Apple Music",
      href: "https://music.apple.com/be/artist/sarah-dborah/6828262269?l=fr-FR",
    },
    { label: "YouTube", href: "https://www.youtube.com/@SarahDborah" },
    { label: "Instagram", href: "https://www.instagram.com/sarah_dborah" },
    { label: "Facebook", href: "https://www.facebook.com/sarah.dborah" },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@sarah.dborah2?_r=1&_t=ZG-9Bw5ZESAc6h",
    },
  ],
  spotifyArtistId: "6cW8w9vJFQhSMLzQAagd8J",
  spotifyEmbed:
    "https://open.spotify.com/embed/artist/6cW8w9vJFQhSMLzQAagd8J?utm_source=generator&theme=0",
  donationUrl: "https://ko-fi.com/",
};

/* ------------------------------------------------------------------ */
/*  Discography                                                        */
/* ------------------------------------------------------------------ */

export type Release = {
  slug: string;
  title: string;
  year: string;
  kind: I18nText;
  blurb: I18nText;
  tracks?: string[];
  link?: string;
  spotifyLink?: string;
  appleLink?: string;
  itunesLink?: string;
  /** Optional audio file (MP3, WAV…) uploaded from the admin. */
  audio?: string;
  cover: string;
  coverSize: number;
  /** Used to de-duplicate covers on the home page when releases share art. */
  artwork: string;
};

export const releases: Release[] = [
  {
    slug: "prends-toute-la-place-alleluia",
    title: "Prends toute la place (Alléluia)",
    year: "2025",
    kind: { fr: "Single", en: "Single" },
    blurb: {
      fr: "Un chant de louange vibrant, porté par la voix de Sarah Dborah. Une invitation à laisser toute la place à Dieu.",
      en: "A vibrant worship song carried by Sarah Dborah's voice. An invitation to give God all the space.",
    },
    link: "https://open.spotify.com/intl-fr/artist/6cW8w9vJFQhSMLzQAagd8J",
    cover: "/images/prends-toute-la-place.jpg",
    coverSize: 1200,
    artwork: "prends-toute-la-place",
  },
  {
    slug: "take-all-the-place-halleluyah",
    title: "Take all the place (Halleluyah)",
    year: "2025",
    kind: { fr: "Single", en: "Single" },
    blurb: {
      fr: "La version anglaise du même cri du cœur : une adoration sincère, lumineuse et puissante.",
      en: "The English version of the same heartfelt cry: sincere, bright and powerful worship.",
    },
    link: "https://open.spotify.com/intl-fr/artist/6cW8w9vJFQhSMLzQAagd8J",
    cover: "/images/take-all-the-place.jpg",
    coverSize: 1200,
    artwork: "take-all-the-place",
  },
];

/** Splits the artist's name into the two lines used by the logo. */
export function splitArtistName(name: string): { first: string; last: string } {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "Sarah", last: "Dborah" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  return { first: parts[0], last: parts.slice(1).join(" ") };
}

/**
 * Releases shown on the home page, one per sleeve.
 */
export function featuredReleases(list: Release[] = releases): Release[] {
  return list.filter(
    (release, i, all) =>
      all.findIndex((other) => other.artwork === release.artwork) === i,
  );
}

/* ------------------------------------------------------------------ */
/*  Video                                                              */
/* ------------------------------------------------------------------ */

export type Video = {
  id: string;
  title: string;
  kind: I18nText;
  /** ISO 8601, taken from YouTube — required for video rich results. */
  uploadDate: string;
  description: I18nText;
};

export const videos: Video[] = [
  {
    id: "RlpL8_go-8M",
    title: "Prends toute la place (Alléluia)",
    kind: { fr: "Clip officiel", en: "Official video" },
    uploadDate: "2025-01-01T12:00:00Z",
    description: {
      fr: "Le clip officiel de « Prends toute la place (Alléluia) » de Sarah Dborah.",
      en: "The official video for “Prends toute la place (Alléluia)” by Sarah Dborah.",
    },
  },
  {
    id: "mG0K8CagFWM",
    title: "Take all the place (Halleluyah)",
    kind: { fr: "Clip officiel", en: "Official video" },
    uploadDate: "2025-01-01T12:00:00Z",
    description: {
      fr: "Le clip officiel de « Take all the place (Halleluyah) » de Sarah Dborah.",
      en: "The official video for “Take all the place (Halleluyah)” by Sarah Dborah.",
    },
  },
  {
    id: "QLB7F1wfiuI",
    title: "Prends toute la place (Alléluia) — YouTube Topic",
    kind: { fr: "Audio officiel", en: "Official audio" },
    uploadDate: "2025-01-01T12:00:00Z",
    description: {
      fr: "« Prends toute la place (Alléluia) » de Sarah Dborah, disponible sur YouTube.",
      en: "“Prends toute la place (Alléluia)” by Sarah Dborah, available on YouTube.",
    },
  },
  {
    id: "kKBNtCuU5Po",
    title: "Take all the place (Halleluyah) — YouTube Topic",
    kind: { fr: "Audio officiel", en: "Official audio" },
    uploadDate: "2025-01-01T12:00:00Z",
    description: {
      fr: "« Take all the place (Halleluyah) » de Sarah Dborah, disponible sur YouTube.",
      en: "“Take all the place (Halleluyah)” by Sarah Dborah, available on YouTube.",
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Photography                                                        */
/* ------------------------------------------------------------------ */

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: I18nText;
  credit?: string;
};

export const photos: Photo[] = [
  {
    src: "/images/prends-toute-la-place.jpg",
    width: 1200,
    height: 1200,
    alt: {
      fr: "Visuel du single « Prends toute la place (Alléluia) » de Sarah Dborah",
      en: "Artwork for Sarah Dborah's single “Prends toute la place (Alléluia)”",
    },
  },
  {
    src: "/images/take-all-the-place.jpg",
    width: 1200,
    height: 1200,
    alt: {
      fr: "Visuel du single « Take all the place (Halleluyah) » de Sarah Dborah",
      en: "Artwork for Sarah Dborah's single “Take all the place (Halleluyah)”",
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Page images                                                        */
/* ------------------------------------------------------------------ */

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: I18nText;
};

export type SiteImages = {
  hero: SiteImage;
  about: SiteImage;
  liveBand: SiteImage;
  bio: SiteImage;
  shows: SiteImage;
  contact: SiteImage;
};

export const siteImageKeys: (keyof SiteImages)[] = [
  "hero",
  "about",
  "liveBand",
  "bio",
  "shows",
  "contact",
];

export const defaultImages: SiteImages = {
  hero: {
    src: "/images/prends-toute-la-place.jpg",
    width: 1200,
    height: 1200,
    alt: {
      fr: "Visuel du single Prends toute la place (Alléluia) de Sarah Dborah",
      en: "Artwork for Sarah Dborah's single Prends toute la place (Alléluia)",
    },
  },
  about: {
    src: "/images/take-all-the-place.jpg",
    width: 1200,
    height: 1200,
    alt: {
      fr: "Visuel du single Take all the place (Halleluyah) de Sarah Dborah",
      en: "Artwork for Sarah Dborah's single Take all the place (Halleluyah)",
    },
  },
  liveBand: {
    src: "/images/prends-toute-la-place.jpg",
    width: 1200,
    height: 1200,
    alt: {
      fr: "Visuel du single Prends toute la place (Alléluia) de Sarah Dborah",
      en: "Artwork for Sarah Dborah's single Prends toute la place (Alléluia)",
    },
  },
  bio: {
    src: "/images/prends-toute-la-place.jpg",
    width: 1200,
    height: 1200,
    alt: {
      fr: "Visuel du single Prends toute la place (Alléluia) de Sarah Dborah",
      en: "Artwork for Sarah Dborah's single Prends toute la place (Alléluia)",
    },
  },
  shows: {
    src: "/images/take-all-the-place.jpg",
    width: 1200,
    height: 1200,
    alt: {
      fr: "Visuel du single Take all the place (Halleluyah) de Sarah Dborah",
      en: "Artwork for Sarah Dborah's single Take all the place (Halleluyah)",
    },
  },
  contact: {
    src: "/images/take-all-the-place.jpg",
    width: 1200,
    height: 1200,
    alt: {
      fr: "Visuel du single Take all the place (Halleluyah) de Sarah Dborah",
      en: "Artwork for Sarah Dborah's single Take all the place (Halleluyah)",
    },
  },
};

/* ------------------------------------------------------------------ */
/*  Shows                                                              */
/* ------------------------------------------------------------------ */

export type Show = {
  /** ISO date, or null when the source listing gave no year. */
  date: string | null;
  dateLabel: I18nText;
  venue: string;
  city: string;
  time?: string;
};

/** No public dates announced yet. */
export const shows: Show[] = [];

/** Splits the archive into what is still ahead and what has already happened. */
export function splitShows(list: Show[] = shows, now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const upcoming = list
    .filter((s) => s.date !== null && s.date >= today)
    .sort((a, b) => (a.date! < b.date! ? -1 : 1));
  const past = list.filter((s) => s.date === null || s.date < today);
  return { upcoming, past };
}

/* ------------------------------------------------------------------ */
/*  Biography timeline                                                 */
/* ------------------------------------------------------------------ */

export type Milestone = {
  year: string;
  title: I18nText;
  body: I18nText;
};

export const timeline: Milestone[] = [
  {
    year: "♥",
    title: { fr: "Un cœur pour la louange", en: "A heart for worship" },
    body: {
      fr: "Sarah Dborah est une artiste chrétienne qui porte un message de foi et d'espérance à travers sa musique.",
      en: "Sarah Dborah is a Christian artist who carries a message of faith and hope through her music.",
    },
  },
  {
    year: "2025",
    title: {
      fr: "Prends toute la place (Alléluia)",
      en: "Prends toute la place (Alléluia)",
    },
    body: {
      fr: "Elle dévoile « Prends toute la place (Alléluia) », un chant de louange sincère qui invite chacun à faire de la place à Dieu.",
      en: "She released “Prends toute la place (Alléluia)”, a sincere worship song inviting everyone to make room for God.",
    },
  },
  {
    year: "2025",
    title: {
      fr: "Take all the place (Halleluyah)",
      en: "Take all the place (Halleluyah)",
    },
    body: {
      fr: "Le message traverse les langues avec « Take all the place (Halleluyah) », la version anglaise du même cri du cœur.",
      en: "The message crosses languages with “Take all the place (Halleluyah)”, the English version of the same heartfelt cry.",
    },
  },
];

export const influences: string[] = [];
