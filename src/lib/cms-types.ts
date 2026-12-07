import type { Dictionary } from "./dictionaries";
import type { Locale } from "./i18n";
import type {
  Artist,
  Milestone,
  Photo,
  Release,
  Show,
  SiteImages,
  Video,
} from "./content";

/**
 * Everything the artist can edit from /admin. It is stored as a single
 * JSON document in Supabase so new fields can be added without migrations.
 */
export type SiteContent = {
  dict: Record<Locale, Dictionary>;
  artist: Artist;
  releases: Release[];
  videos: Video[];
  photos: Photo[];
  shows: Show[];
  timeline: Milestone[];
  influences: string[];
  images: SiteImages;
};

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string };
